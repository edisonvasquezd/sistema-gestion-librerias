import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { clientes } from "@/lib/db/schema";
import { eq, like, or } from "drizzle-orm";
import { withCache, CacheKeys, CacheTTL } from "@/lib/cache";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");

    // Si hay búsqueda, no usar caché (búsquedas dinámicas)
    if (search && search.length > 0) {
      const db = await getDb();
      const data = await db
        .select({
          id: clientes.id,
          nombre: clientes.nombre,
          email: clientes.email,
          telefono: clientes.telefono,
          rut: clientes.rut,
          tipoCliente: clientes.tipoCliente,
        })
        .from(clientes)
        .where(
          or(
            like(clientes.nombre, `%${search}%`),
            like(clientes.email, `%${search}%`),
            like(clientes.rut, `%${search}%`),
            like(clientes.telefono, `%${search}%`)
          )
        )
        .limit(20);

      return NextResponse.json({ clientes: data });
    }

    // Sin búsqueda, usar caché
    const data = await withCache(
      CacheKeys.CLIENTES_ACTIVOS,
      async () => {
        const db = await getDb();
        return db
          .select({
            id: clientes.id,
            nombre: clientes.nombre,
            email: clientes.email,
            telefono: clientes.telefono,
            rut: clientes.rut,
            tipoCliente: clientes.tipoCliente,
          })
          .from(clientes)
          .where(eq(clientes.activo, true))
          .limit(100);
      },
      { ttl: CacheTTL.MEDIUM }
    );

    return NextResponse.json({ clientes: data });
  } catch (error) {
    console.error("Error fetching clientes:", error);
    return NextResponse.json(
      { error: "Error al obtener clientes" },
      { status: 500 }
    );
  }
}
