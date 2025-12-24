import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { sesiones } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getRefreshToken, clearAuthCookies } from "@/lib/auth/cookies";

export async function POST() {
  try {
    // Obtener refresh token de cookies
    const refreshToken = await getRefreshToken();

    if (refreshToken) {
      // Eliminar sesión de BD
      const db = await getDb();
      await db
        .delete(sesiones)
        .where(eq(sesiones.refreshToken, refreshToken));
    }

    // Limpiar cookies
    await clearAuthCookies();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error en logout:", error);
    // Limpiar cookies de todos modos
    await clearAuthCookies();
    return NextResponse.json({ success: true });
  }
}
