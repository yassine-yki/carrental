import { drizzle } from "drizzle-orm/sqlite-proxy";
import * as schema from "./schema";
import { cache } from "react";

// Turso HTTP API — raw fetch, no @libsql/client dependency
async function tursoFetch(sql: string, args: any[] = []) {
  const url = process.env.DATABASE_URL!;
  const authToken = process.env.DATABASE_AUTH_TOKEN!;

  // Convert libsql:// to https://
  const httpUrl = url.replace("libsql://", "https://") + "/v2/pipeline";

  const res = await fetch(httpUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${authToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      requests: [
        {
          type: "execute",
          stmt: {
            sql,
            args: args.map((a) => {
              if (a === null || a === undefined) return { type: "null", value: null };
              if (typeof a === "number") {
                if (Number.isInteger(a)) return { type: "integer", value: String(a) };
                return { type: "float", value: a };
              }
              if (typeof a === "boolean") return { type: "integer", value: a ? "1" : "0" };
              return { type: "text", value: String(a) };
            }),
          },
        },
        { type: "close" },
      ],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Turso HTTP error ${res.status}: ${text}`);
  }

  const data = await res.json();
  const result = data.results?.[0];

  if (result?.type === "error") {
    throw new Error(`Turso SQL error: ${result.error?.message}`);
  }

  const response = result?.response?.result;
  if (!response) return { rows: [], columns: [] };

  const columns = response.cols?.map((c: any) => c.name) ?? [];
  const rows = (response.rows ?? []).map((row: any[]) =>
    row.map((cell) => cell?.value ?? null)
  );

  return { rows, columns };
}

export const getDb = cache(() => {
  return drizzle(
    async (sql, params, method) => {
      const result = await tursoFetch(sql, params as any[]);

      if (method === "run") {
        return { rows: [] as any[] };
      }

      return {
        rows: result.rows.map((row: any[]) => {

          if (method === "get") {
            return result.columns.reduce((obj: any, col: string, i: number) => {
              obj[col] = row[i];
              return obj;
            }, {});
          }
          return row;
        }),
      };
    },
    { schema }
  );
});

// Proxy so all existing `import { db }` calls still work
export const db = new Proxy({} as ReturnType<typeof getDb>, {
  get(_, prop) {
    return (getDb() as any)[prop];
  },
});