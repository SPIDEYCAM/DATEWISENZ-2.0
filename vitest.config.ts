import fs from "fs";
import path from "path";
import { defineConfig } from "vitest/config";

const ORIGINAL_ROOT = path.resolve("C:/Users/Vedant/DATEWISENZ");
const NEW_SRC = path.resolve(__dirname, "./src");

function resolveWithExtensions(basePath: string): string | null {
  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    path.join(basePath, "index.ts"),
    path.join(basePath, "index.tsx"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

export default defineConfig({
  plugins: [
    {
      name: "resolve-dual-alias",
      resolveId(source, importer) {
        if (!source.startsWith("@/")) return null;
        const normalizedImporter = importer?.replace(/\\/g, "/") ?? "";
        const root = normalizedImporter.includes("/DATEWISENZ/")
          ? ORIGINAL_ROOT
          : NEW_SRC;
        return resolveWithExtensions(path.resolve(root, source.slice(2)));
      },
    },
  ],
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
