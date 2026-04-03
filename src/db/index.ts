import { drizzle } from "drizzle-orm/libsql/http";
import { cache } from "react";
import * as schema from "./schema";

export const getDb = cache(() => {
  return drizzle({
    connection: {
      url: process.env.DATABASE_URL!,
      authToken: process.env.DATABASE_AUTH_TOKEN!,
    },
    schema,
  });
});

// Keep this export so all existing code still works
export const db = new Proxy({} as ReturnType<typeof getDb>, {
  get(_, prop) {
    return (getDb() as any)[prop];
  },
});