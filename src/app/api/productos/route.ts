import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { productos } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { withCache, CacheKeys, CacheTTL } from "@/lib/cache";

export async function GET() {
  try {
    const data = await withCache(
      CacheKeys.PRODUCTOS_ACTIVOS,
      async () => {
        const db = await getDb();
        return db
          .select({
            id: productos.id,
            codigo: productos.codigo,
            isbn: productos.isbn,
            nombre: productos.titulo,
            autor: productos.autorNombre,
            precio: productos.precioVenta,
            stock: productos.stockActual,
            stockMinimo: productos.stockMinimo,
            categoria: productos.categoriaNombre,
            editorial: productos.editorialNombre,
          })
          .from(productos)
          .where(eq(productos.activo, true));
      },
      { ttl: CacheTTL.MEDIUM }
    );

    return NextResponse.json({ productos: data });
  } catch (error) {
    console.error("Error fetching productos:", error);
    return NextResponse.json(
      { error: "Error al obtener productos" },
      { status: 500 }
    );
  }
}
