import { defineConfig } from "drizzle-kit";
import { getEnv } from "./src/core/config/env";

const env = getEnv();

export default defineConfig({
  schema: "./src/db/schema/**/*.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_URL,
  },
  verbose: true,
  strict: true,
});
