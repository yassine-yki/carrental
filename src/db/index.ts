import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema";

// Local dev: SQLite file on disk  →  "file:local.db"
// Production: set DATABASE_URL to your Turso or D1 HTTP endpoint
const client = createClient({
  url: process.env.DATABASE_URL ?? "file:local.db",
});

export const db = drizzle(client, { schema });
