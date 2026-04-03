declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    ASSETS: Fetcher;
  }
}
interface CloudflareEnv extends Cloudflare.Env {}