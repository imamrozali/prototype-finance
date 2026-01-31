import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z
    .string()
    .url({ message: "DATABASE_URL harus berupa URL yang valid" }),

  PORT: z
    .string()
    .default("4000")
    .transform((val) => parseInt(val, 10)),

  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:");
  console.error(JSON.stringify(parsed.error.format(), null, 2));
  process.exit(1);
}

export const env = parsed.data;
