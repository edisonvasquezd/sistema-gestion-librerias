/**
 * Utilidades JWT usando jose
 * Compatible con Edge Runtime y Cloudflare Workers
 */

import { SignJWT, jwtVerify, type JWTPayload } from "jose";

// Tiempos de expiración
const ACCESS_TOKEN_EXPIRY = "15m"; // 15 minutos
const REFRESH_TOKEN_EXPIRY = "7d"; // 7 días

// Tipos
export interface TokenPayload extends JWTPayload {
  userId: string;
  email: string;
  rol: string;
  type: "access" | "refresh";
}

export interface UserInfo {
  userId: string;
  email: string;
  rol: string;
}

/**
 * Obtiene el secret para firmar JWT
 * En producción, usar variable de entorno JWT_SECRET
 */
function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET || "desarrollo-secret-cambiar-en-produccion-32chars";
  return new TextEncoder().encode(secret);
}

/**
 * Genera un access token (corta duración)
 */
export async function generateAccessToken(user: UserInfo): Promise<string> {
  const secret = getJwtSecret();

  return new SignJWT({
    userId: user.userId,
    email: user.email,
    rol: user.rol,
    type: "access",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(ACCESS_TOKEN_EXPIRY)
    .setIssuer("libreria-app")
    .setAudience("libreria-app")
    .sign(secret);
}

/**
 * Genera un refresh token (larga duración)
 */
export async function generateRefreshToken(user: UserInfo): Promise<string> {
  const secret = getJwtSecret();

  return new SignJWT({
    userId: user.userId,
    email: user.email,
    rol: user.rol,
    type: "refresh",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(REFRESH_TOKEN_EXPIRY)
    .setIssuer("libreria-app")
    .setAudience("libreria-app")
    .sign(secret);
}

/**
 * Verifica un token y retorna el payload
 */
export async function verifyToken(token: string): Promise<TokenPayload | null> {
  try {
    const secret = getJwtSecret();
    const { payload } = await jwtVerify(token, secret, {
      issuer: "libreria-app",
      audience: "libreria-app",
    });

    return payload as TokenPayload;
  } catch {
    return null;
  }
}

/**
 * Verifica que sea un access token válido
 */
export async function verifyAccessToken(token: string): Promise<TokenPayload | null> {
  const payload = await verifyToken(token);

  if (!payload || payload.type !== "access") {
    return null;
  }

  return payload;
}

/**
 * Verifica que sea un refresh token válido
 */
export async function verifyRefreshToken(token: string): Promise<TokenPayload | null> {
  const payload = await verifyToken(token);

  if (!payload || payload.type !== "refresh") {
    return null;
  }

  return payload;
}

/**
 * Genera ambos tokens (access + refresh)
 */
export async function generateTokenPair(user: UserInfo): Promise<{
  accessToken: string;
  refreshToken: string;
}> {
  const [accessToken, refreshToken] = await Promise.all([
    generateAccessToken(user),
    generateRefreshToken(user),
  ]);

  return { accessToken, refreshToken };
}

/**
 * Calcula la fecha de expiración para el refresh token (para guardar en BD)
 */
export function getRefreshTokenExpiry(): number {
  // 7 días en segundos desde epoch
  return Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60;
}
