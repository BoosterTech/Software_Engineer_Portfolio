import fs from "node:fs";
import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { transformWithOxc } from "vite";
import { defineConfig } from "vitest/config";

const srcDir = fileURLToPath(new URL("./src", import.meta.url)).replace(
  /\\/g,
  "/"
);

// CRA convention kept: bare specifiers resolve from src/ (jsconfig baseUrl).
// Alias each top-level entry of src/ — dirs as prefix, .js files as exact —
// generated dynamically so new top-level entries are covered automatically.
const srcAliases = fs
  .readdirSync(srcDir, { withFileTypes: true })
  .flatMap((entry) =>
    entry.isDirectory()
      ? [
          {
            find: new RegExp(`^${entry.name}/`),
            replacement: `${srcDir}/${entry.name}/`,
          },
        ]
      : entry.name.endsWith(".js")
        ? [
            {
              find: new RegExp(`^${entry.name.replace(/\.js$/, "")}$`),
              replacement: `${srcDir}/${entry.name}`,
            },
          ]
        : []
  );

// Source uses JSX inside .js files — CRA allowed it, rolldown's parser does
// not. Pre-transform .js under src/ with oxc so the builtin transform sees
// plain JS (ids on Windows use backslashes — normalize before matching).
const jsxInJs = {
  name: "jsx-in-js",
  enforce: "pre",
  transform(code, id) {
    const file = id.split("?")[0].replace(/\\/g, "/");
    if (file.includes("/src/") && file.endsWith(".js")) {
      return transformWithOxc(code, file, { lang: "jsx" });
    }
    return null;
  },
};

// CSP via <meta> (GitHub Pages can't send headers). Injected build-only: the
// dev server needs ws:// HMR + /@vite/client, which a shipped policy would
// break — so index.html stays clean in dev and gets the policy in dist.
// No upgrade-insecure-requests: every asset is same-origin relative and
// WebKitGTK applies UIR even to http://localhost (bugs.webkit.org/250776),
// which 404'd all e2e subresources on CI. Pages is https-only anyway.
const cspMeta = {
  name: "csp-meta",
  apply: "build",
  transformIndexHtml(html) {
    const policy = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "media-src 'self'",
      "font-src 'self' data:",
      "connect-src 'self'",
      "manifest-src 'self'",
      "object-src 'none'",
      "frame-src 'none'",
      "base-uri 'self'",
      "form-action 'none'",
    ].join("; ");
    return html.replace(
      '<meta charset="utf-8" />',
      `<meta charset="utf-8" />\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`
    );
  },
};

export default defineConfig({
  base: "/Software_Engineer_Portfolio/",
  plugins: [jsxInJs, cspMeta, react()],
  resolve: { alias: srcAliases },
  server: {
    port: 3000,
    host: "localhost",
    allowedHosts: [".ngrok-free.dev"],
  },
  build: {
    outDir: "build",
    rolldownOptions: {
      output: {
        // Long-lived third-party code gets its own hash-stable chunk; app-code
        // changes then don't invalidate the vendor cache entry.
        codeSplitting: {
          groups: [{ name: "vendor", test: /node_modules/ }],
        },
      },
    },
  },
  optimizeDeps: {
    // index.html is the only real entry — lhci dumps localhost--*.report.html
    // at the root and public/cv.html exists; the default glob would scan them.
    entries: "index.html",
    rolldownOptions: {
      // The dep scanner doesn't run plugin transforms — parse .js as JSX.
      moduleTypes: { ".js": "jsx" },
    },
  },
  test: {
    environment: "jsdom",
    // jsdom spawn dominates the suite runtime (~60%); vmThreads creates it
    // once per worker while keeping per-file VM isolation.
    pool: "vmThreads",
    globals: true,
    include: ["src/**/*.test.js"],
    setupFiles: "./src/setupTests.js",
    // LazyMotion's async features() import resolves through the vite pipeline;
    // under v8 coverage instrumentation the App-mount smoke test ran ~16s.
    testTimeout: 30000,
    css: false,
    coverage: {
      provider: "v8",
      include: ["src/**/*.js"],
      exclude: ["src/test-utils.js", "**/*.test.js"],
      thresholds: {
        branches: 70,
        functions: 70,
        lines: 70,
        statements: 70,
      },
    },
  },
});
