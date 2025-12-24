import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { usuarios, sesiones } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { verifyPassword } from "@/lib/auth/password";
import { generateTokenPair, getRefreshTokenExpiry } from "@/lib/auth/jwt";
import { setAuthCookies } from "@/lib/auth/cookies";

interface LoginBody {
  email: string;
  password: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as LoginBody;
    const { email, password } = body;

    // Validación básica
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email y contraseña son requeridos" },
        { status: 400 }
      );
    }

    // Obtener usuario de BD
    const db = await getDb();
    const [user] = await db
      .select()
      .from(usuarios)
      .where(eq(usuarios.email, email.toLowerCase()))
      .limit(1);

    if (!user) {
      return NextResponse.json(
        { error: "Credenciales inválidas" },
        { status: 401 }
      );
    }

    // Verificar que el usuario tenga contraseña configurada
    if (!user.passwordHash) {
      return NextResponse.json(
        { error: "Usuario no tiene contraseña configurada" },
        { status: 401 }
      );
    }

    // Verificar que el usuario esté activo
    if (!user.activo) {
      return NextResponse.json(
        { error: "Usuario desactivado" },
        { status: 401 }
      );
    }

    // Verificar contraseña
    const isValidPassword = await verifyPassword(password, user.passwordHash);

    if (!isValidPassword) {
      return NextResponse.json(
        { error: "Credenciales inválidas" },
        { status: 401 }
      );
    }

    // Generar tokens
    const userInfo = {
      userId: user.id,
      email: user.email,
      rol: user.rol,
    };

    const { accessToken, refreshToken } = await generateTokenPair(userInfo);

    // Guardar sesión en BD
    const sessionId = crypto.randomUUID();
    await db.insert(sesiones).values({
      id: sessionId,
      usuarioId: user.id,
      refreshToken: refreshToken,
      expiresAt: getRefreshTokenExpiry(),
      userAgent: request.headers.get("user-agent") || undefined,
      ipAddress: request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || undefined,
    });

    // Establecer cookies
    await setAuthCookies(accessToken, refreshToken);

    // Respuesta exitosa (sin incluir el refreshToken en el body)
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol,
      },
      accessToken, // El frontend puede usarlo para requests inmediatos
    });
  } catch (error) {
    console.error("Error en login:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
