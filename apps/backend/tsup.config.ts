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
  platform: "node",
  target: "node20",
  minify: true,
  bundle: true,
  splitting: false,
  external: ["express", "postgres", "dotenv", "zod", "helmet", "cors", "compression", "pino", "pino-pretty", "swagger-jsdoc", "swagger-ui-express"],
  shims: false,
  outExtension() {
    return { js: ".js" };
  },
  esbuildOptions(options) {
    options.banner = {
      js: `
        import { createRequire } from 'module';
        import { fileURLToPath } from 'url';
        import { dirname } from 'path';
        const require = createRequire(import.meta.url);
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = dirname(__filename);
      `,
    };
  },
  ...options,
}));
