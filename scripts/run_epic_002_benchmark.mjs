import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = resolve(rootDir, "reports/epic-002/benchmarks");
const tmpFile = resolve(rootDir, ".tmp/epic-002-benchmark.mjs");

await mkdir(dirname(tmpFile), { recursive: true });
await mkdir(outputDir, { recursive: true });

await build({
  entryPoints: [resolve(rootDir, "packages/ai/src/benchmark.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: tmpFile
});

const { runEpic002Benchmark, benchmarkToMarkdown } = await import(pathToFileURL(tmpFile).href);
const result = runEpic002Benchmark({ gameCount: 5000 });
const jsonPath = resolve(outputDir, `${result.runId}.json`);
const markdownPath = resolve(outputDir, `${result.runId}.md`);

await writeFile(jsonPath, `${JSON.stringify(result, null, 2)}\n`);
await writeFile(markdownPath, benchmarkToMarkdown(result, jsonPath));
await rm(tmpFile, { force: true });

console.log(`EPIC-002 benchmark ${result.status}`);
console.log(`JSON: ${jsonPath}`);
console.log(`Markdown: ${markdownPath}`);

if (result.status !== "passed") {
  process.exitCode = 1;
}
