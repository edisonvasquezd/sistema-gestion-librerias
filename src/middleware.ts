import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Rutas que no requieren autenticación
const publicRoutes = [
  "/login",
  "/api/auth/login",
  "/api/auth/refresh",
];

// Rutas que comienzan con estos prefijos son públicas
const publicPrefixes = [
  "/_next",
  "/favicon",
  "/images",
  "/fonts",
];

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET || "desarrollo-secret-cambiar-en-produccion-32chars";
  return new TextEncoder().encode(secret);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Permitir rutas públicas
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // Permitir assets y archivos estáticos
  if (publicPrefixes.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }

  // Permitir rutas de API excepto las protegidas
  if (pathname.startsWith("/api/") && !pathname.startsWith("/api/auth/me")) {
    // Para simplificar, las rutas de API manejan su propia autenticación
    return NextResponse.next();
  }

  // Obtener token de cookies
  const accessToken = request.cookies.get("access_token")?.value;

  // Si no hay token, redirigir a login
  if (!accessToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    // Verificar token
    const secret = getJwtSecret();
    await jwtVerify(accessToken, secret, {
      issuer: "libreria-app",
      audience: "libreria-app",
    });

    // Token válido, continuar
    return NextResponse.next();
  } catch {
    // Token inválido o expirado
    // Intentar refresh automático
    const refreshToken = request.cookies.get("refresh_token")?.value;

    if (refreshToken) {
      // Redirigir a login para que el cliente intente refresh
      // El AuthProvider manejará el refresh automático
    }

    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public).*)",
  ],
};
