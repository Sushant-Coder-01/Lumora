import { existsSync } from "node:fs";
import { envSchema } from "./src/config/env.schema";
import { defineConfig } from "drizzle-kit";

if (existsSync("../../.env")) {
  process.loadEnvFile("../../.env");
}

const { DATABASE_URL } = envSchema
  .pick({ DATABASE_URL: true })
  .parse(process.env);

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/database/schema",
  out: "./src/database/migrations",
  dbCredentials: { url: DATABASE_URL },
  casing: "snake_case",
  verbose: true,
  strict: true,
});
