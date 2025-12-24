import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { usuarios, sesiones } from "@/lib/db/schema";
import { eq, and, gt } from "drizzle-orm";
import { getRefreshToken, updateAccessToken } from "@/lib/auth/cookies";
import { verifyRefreshToken, generateAccessToken } from "@/lib/auth/jwt";

export async function POST() {
  try {
    // Obtener refresh token de cookies
    const refreshToken = await getRefreshToken();

    if (!refreshToken) {
      return NextResponse.json(
        { error: "No hay refresh token" },
        { status: 401 }
      );
    }

    // Verificar que el token sea válido (firma)
    const payload = await verifyRefreshToken(refreshToken);

    if (!payload) {
      return NextResponse.json(
        { error: "Refresh token inválido" },
        { status: 401 }
      );
    }

    // Verificar que la sesión exista en BD y no haya expirado
    const db = await getDb();
    const now = Math.floor(Date.now() / 1000);

    const [session] = await db
      .select()
      .from(sesiones)
      .where(
        and(
          eq(sesiones.refreshToken, refreshToken),
          gt(sesiones.expiresAt, now)
        )
      )
      .limit(1);

    if (!session) {
      return NextResponse.json(
        { error: "Sesión expirada o inválida" },
        { status: 401 }
      );
    }

    // Obtener usuario actualizado
    const [user] = await db
      .select()
      .from(usuarios)
      .where(eq(usuarios.id, payload.userId))
      .limit(1);

    if (!user || !user.activo) {
      // Eliminar sesión si el usuario no existe o está inactivo
      await db.delete(sesiones).where(eq(sesiones.id, session.id));

      return NextResponse.json(
        { error: "Usuario inválido" },
        { status: 401 }
      );
    }

    // Generar nuevo access token
    const newAccessToken = await generateAccessToken({
      userId: user.id,
      email: user.email,
      rol: user.rol,
    });

    // Actualizar cookie de access token
    await updateAccessToken(newAccessToken);

    return NextResponse.json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    console.error("Error en refresh:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
