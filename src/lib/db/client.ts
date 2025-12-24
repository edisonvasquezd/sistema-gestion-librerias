import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

// Tipo para el cliente Drizzle con D1
export type DrizzleD1Database = ReturnType<typeof createDb>;

// Tipo para el contexto de Cloudflare con nuestros bindings
interface AppEnv {
  DB: D1Database;
  CACHE: KVNamespace;
}

/**
 * Crea una instancia de Drizzle DB desde el binding D1
 * Usar en Server Components, API Routes y Server Actions
 */
export function createDb(d1: D1Database) {
  return drizzle(d1, { schema });
}

/**
 * Helper para obtener el binding D1 desde el contexto de Cloudflare
 * Compatible con @opennextjs/cloudflare
 */
export async function getD1Binding(): Promise<D1Database> {
  // En runtime de Cloudflare Workers
  const { getCloudflareContext } = await import("@opennextjs/cloudflare");
  const { env } = await getCloudflareContext({ async: true });
  return (env as AppEnv).DB;
}

/**
 * Obtiene instancia de DB de forma asincrona
 * Usar cuando no tienes acceso directo al binding
 */
export async function getDb(): Promise<DrizzleD1Database> {
  const d1 = await getD1Binding();
  return createDb(d1);
}

/**
 * Helper para obtener el binding KV desde el contexto de Cloudflare
 */
export async function getKVBinding(): Promise<KVNamespace> {
  const { getCloudflareContext } = await import("@opennextjs/cloudflare");
  const { env } = await getCloudflareContext({ async: true });
  return (env as AppEnv).CACHE;
}
