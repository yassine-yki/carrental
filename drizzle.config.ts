import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: "libsql://carrental-yassine-yki.aws-eu-west-1.turso.io",
    authToken: "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3NzUxNjUyNDYsImlkIjoiMDE5ZDUwMTEtMGEwMS03Y2E0LWE3NzgtOTE5ZjdjZGM2OGY2IiwicmlkIjoiNjVlY2Y4MWMtZjRkYy00MGNmLThiNTQtZDRlNzRjODcwYTFjIn0.w7xrAtf56t7_Ocum_kNnj4w1wriFvstabJpY2d17WMV980JSQv5lAHT83guePHM69sx7adpuaIp5T0sxnJzgAQ",
  },
});