import { defineConfig, type Options } from "tsup";

export default defineConfig((options: Options) => ({
  entry: [
    "src/**/*.ts",
    "!src/**/__tests__/**",
    "!src/**/*.test.ts",
    "!src/**/*.spec.ts",
  ],
  clean: true,
  format: ["esm"],
  minify: true,
  bundle: true,
  shims: true,
  external: ["postgres", "dotenv", "zod"],
  outExtension() {
    return { js: ".js" };
  },
  ...options,
}));
