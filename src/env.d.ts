// Tipos para Cloudflare bindings con @opennextjs/cloudflare
// Augmenta el módulo para incluir nuestros bindings

import "@opennextjs/cloudflare";

declare module "@opennextjs/cloudflare" {
  interface CloudflareEnv {
    DB: D1Database;
  }
}

export {};
