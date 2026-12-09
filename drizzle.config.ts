import { defineConfig } from "drizzle-kit";
import { resolveDatabaseUrl } from "./src/config/env.ts";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",
  dialect: "mysql",
  dbCredentials: {
    url: resolveDatabaseUrl(false),
  },
});
