import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { getEnv } from "@config/env";

let dbInstance: ReturnType<typeof drizzle> | null = null;

export const getDb = () => {
  if (dbInstance) return dbInstance;

  const env = getEnv();
  const client = postgres(env.DATABASE_URL);

  dbInstance = drizzle(client, {});
  return dbInstance;
};
