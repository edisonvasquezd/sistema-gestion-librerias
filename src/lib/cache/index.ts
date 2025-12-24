/**
 * Utilidades de caché con Cloudflare KV
 * Proporciona caching para optimizar consultas frecuentes
 */

import { getKVBinding } from "@/lib/db/client";

// Prefijos para organizar las claves
export const CacheKeys = {
  PRODUCTOS: "productos",
  PRODUCTOS_ACTIVOS: "productos:activos",
  CLIENTES: "clientes",
  CLIENTES_ACTIVOS: "clientes:activos",
  DASHBOARD_STATS: "dashboard:stats",
  CATEGORIAS: "categorias",
  EDITORIALES: "editoriales",
} as const;

// TTL por defecto (en segundos)
export const CacheTTL = {
  SHORT: 60, // 1 minuto
  MEDIUM: 300, // 5 minutos
  LONG: 900, // 15 minutos
  HOUR: 3600, // 1 hora
} as const;

interface CacheOptions {
  ttl?: number; // TTL en segundos
}

/**
 * Obtiene un valor del caché
 */
export async function cacheGet<T>(key: string): Promise<T | null> {
  try {
    const kv = await getKVBinding();
    const value = await kv.get(key, "json");
    return value as T | null;
  } catch (error) {
    console.error(`Error getting cache key ${key}:`, error);
    return null;
  }
}

/**
 * Guarda un valor en el caché
 */
export async function cacheSet<T>(
  key: string,
  value: T,
  options: CacheOptions = {}
): Promise<boolean> {
  try {
    const kv = await getKVBinding();
    const ttl = options.ttl || CacheTTL.MEDIUM;

    await kv.put(key, JSON.stringify(value), {
      expirationTtl: ttl,
    });

    return true;
  } catch (error) {
    console.error(`Error setting cache key ${key}:`, error);
    return false;
  }
}

/**
 * Elimina un valor del caché
 */
export async function cacheDelete(key: string): Promise<boolean> {
  try {
    const kv = await getKVBinding();
    await kv.delete(key);
    return true;
  } catch (error) {
    console.error(`Error deleting cache key ${key}:`, error);
    return false;
  }
}

/**
 * Elimina múltiples claves que coinciden con un prefijo
 */
export async function cacheDeleteByPrefix(prefix: string): Promise<boolean> {
  try {
    const kv = await getKVBinding();
    const list = await kv.list({ prefix });

    await Promise.all(list.keys.map((key) => kv.delete(key.name)));

    return true;
  } catch (error) {
    console.error(`Error deleting cache by prefix ${prefix}:`, error);
    return false;
  }
}

/**
 * Wrapper para obtener datos con caché (cache-aside pattern)
 * Si el dato está en caché, lo retorna
 * Si no, ejecuta la función, guarda en caché y retorna
 */
export async function withCache<T>(
  key: string,
  fetchFn: () => Promise<T>,
  options: CacheOptions = {}
): Promise<T> {
  // Intentar obtener del caché
  const cached = await cacheGet<T>(key);
  if (cached !== null) {
    return cached;
  }

  // Si no está en caché, obtener datos frescos
  const data = await fetchFn();

  // Guardar en caché (no bloqueamos la respuesta)
  cacheSet(key, data, options).catch(() => {
    // Silently fail - caching is best-effort
  });

  return data;
}

/**
 * Invalida el caché de productos
 */
export async function invalidateProductosCache(): Promise<void> {
  await Promise.all([
    cacheDelete(CacheKeys.PRODUCTOS),
    cacheDelete(CacheKeys.PRODUCTOS_ACTIVOS),
    cacheDeleteByPrefix("productos:"),
  ]);
}

/**
 * Invalida el caché de clientes
 */
export async function invalidateClientesCache(): Promise<void> {
  await Promise.all([
    cacheDelete(CacheKeys.CLIENTES),
    cacheDelete(CacheKeys.CLIENTES_ACTIVOS),
    cacheDeleteByPrefix("clientes:"),
  ]);
}

/**
 * Invalida el caché del dashboard
 */
export async function invalidateDashboardCache(): Promise<void> {
  await cacheDeleteByPrefix("dashboard:");
}
