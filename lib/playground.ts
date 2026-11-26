import type { CompilerHost, CompilerOptions } from "typescript";

/**
 * Keep this in sync with the typescript devDependency.
 * The compiler is downloaded on demand, so it never enters the app bundle.
 */
const TS_VERSION = "5.9.3";
const CDN_BASE = `https://cdn.jsdelivr.net/npm/typescript@${TS_VERSION}/lib`;

const LIB_ROOTS = ["lib.es2020.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"];

type TsModule = typeof import("typescript");

export type ConsoleEntry = {
  level: "log" | "warn" | "error";
  text: string;
};

export type RunResult = {
  diagnostics: string[];
  logs: ConsoleEntry[];
  runtimeError?: string;
  timedOut?: boolean;
};

declare global {
  interface Window {
    ts?: TsModule;
  }
}

let tsPromise: Promise<TsModule> | null = null;
let libPromise: Promise<Map<string, string>> | null = null;

function loadTypeScript(): Promise<TsModule> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("The playground only runs in the browser."),
    );
  }

  if (window.ts) {
    return Promise.resolve(window.ts);
  }

  if (!tsPromise) {
    tsPromise = new Promise<TsModule>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${CDN_BASE}/typescript.js`;
      script.async = true;
      script.onload = () => {
        if (window.ts) {
          resolve(window.ts);
        } else {
          reject(new Error("TypeScript loaded without exposing the compiler."));
        }
      };
      script.onerror = () => {
        reject(
          new Error(
            "Could not download the TypeScript compiler. Check your connection and try again.",
          ),
        );
      };
      document.head.appendChild(script);
    }).catch((error: unknown) => {
      tsPromise = null;
      throw error;
    });
  }

  return tsPromise;
}

async function loadLib(name: string, libs: Map<string, string>): Promise<void> {
  if (libs.has(name)) return;

  const response = await fetch(`${CDN_BASE}/${name}`);
  if (!response.ok) {
    throw new Error(`Could not load ${name} (${response.status}).`);
  }

  const text = await response.text();
  libs.set(name, text);

  const references = [
    ...text.matchAll(/\/\/\/\s*<reference\s+(?:lib|path)="([^"]+)"/g),
  ].map((match) => match[1]);

  await Promise.all(
    references.map((reference) =>
      loadLib(
        reference.endsWith(".d.ts") ? reference : `lib.${reference}.d.ts`,
        libs,
      ),
    ),
  );
}

function loadLibs(): Promise<Map<string, string>> {
  if (!libPromise) {
    libPromise = (async () => {
      const libs = new Map<string, string>();
      await Promise.all(LIB_ROOTS.map((name) => loadLib(name, libs)));
      return libs;
    })().catch((error: unknown) => {
      libPromise = null;
      throw error;
    });
  }

  return libPromise;
}

function typeCheck(
  ts: TsModule,
  code: string,
  libs: Map<string, string>,
): string[] {
  const fileName = "main.ts";
  const options: CompilerOptions = {
    strict: true,
    noEmit: true,
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.ESNext,
    lib: [...LIB_ROOTS],
    types: [],
    skipLibCheck: true,
  };

  const host: CompilerHost = {
    getSourceFile(name, languageVersion) {
      const text = name === fileName ? code : libs.get(name);
      return text === undefined
        ? undefined
        : ts.createSourceFile(name, text, languageVersion, true);
    },
    getDefaultLibFileName: () => "lib.es2020.d.ts",
    writeFile: () => {},
    getCurrentDirectory: () => "/",
    getDirectories: () => [],
    fileExists: (name) => name === fileName || libs.has(name),
    readFile: (name) => (name === fileName ? code : libs.get(name)),
    getCanonicalFileName: (name) => name,
    useCaseSensitiveFileNames: () => true,
    getNewLine: () => "\n",
  };

  const program = ts.createProgram([fileName], options, host);

  return ts
    .getPreEmitDiagnostics(program)
    .slice(0, 8)
    .map((diagnostic) => {
      const message = ts.flattenDiagnosticMessageText(
        diagnostic.messageText,
        "\n",
      );

      if (diagnostic.file && diagnostic.start !== undefined) {
        const { line, character } =
          diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
        return `${line + 1}:${character + 1}  ${message}`;
      }

      return message;
    });
}

const WORKER_SOURCE = `
self.onmessage = (event) => {
  const logs = [];
  const format = (value) => {
    if (typeof value === "string") return value;
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  };
  const capture = (level) => (...args) => {
    if (logs.length < 50) logs.push({ level, text: args.map(format).join(" ") });
  };
  console.log = capture("log");
  console.warn = capture("warn");
  console.error = capture("error");

  try {
    new Function(event.data.code)();
    setTimeout(() => self.postMessage({ logs }), 50);
  } catch (error) {
    self.postMessage({
      logs,
      runtimeError: error instanceof Error ? error.message : String(error),
    });
  }
};
`;

function execute(code: string): Promise<Omit<RunResult, "diagnostics">> {
  return new Promise((resolve) => {
    const blob = new Blob([WORKER_SOURCE], { type: "text/javascript" });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);

    let settled = false;
    let timeout = 0;

    const finish = (result: Omit<RunResult, "diagnostics">) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(result);
    };

    timeout = window.setTimeout(
      () => finish({ logs: [], timedOut: true }),
      2000,
    );

    worker.onmessage = (event: MessageEvent<Omit<RunResult, "diagnostics">>) =>
      finish(event.data);
    worker.onerror = (event) =>
      finish({ logs: [], runtimeError: event.message || "The code could not run." });

    worker.postMessage({ code });
  });
}

export async function runTypeScript(code: string): Promise<RunResult> {
  const ts = await loadTypeScript();

  let libs: Map<string, string> | undefined;
  let libWarning: string | undefined;

  try {
    libs = await loadLibs();
  } catch (error) {
    libWarning = `Type checking is unavailable: ${
      error instanceof Error ? error.message : "unknown error"
    }`;
  }

  const diagnostics = libs ? typeCheck(ts, code, libs) : [];
  if (libWarning) diagnostics.unshift(libWarning);

  const output = ts.transpileModule(code, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.None,
    },
  }).outputText;

  return { diagnostics, ...(await execute(output)) };
}
