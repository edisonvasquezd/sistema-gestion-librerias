/**
 * Utilidades de hash de contraseña usando Web Crypto API
 * Compatible con Cloudflare Workers y Edge Runtime
 */

const ITERATIONS = 100000;
const KEY_LENGTH = 32;
const SALT_LENGTH = 16;

/**
 * Genera un salt aleatorio
 */
function generateSalt(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
}

/**
 * Convierte Uint8Array o ArrayBuffer a string hexadecimal
 */
function toHex(data: Uint8Array | ArrayBuffer): string {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Convierte string hexadecimal a Uint8Array
 */
function hexToArrayBuffer(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16);
  }
  return bytes;
}

/**
 * Deriva una clave usando PBKDF2
 */
async function deriveKey(
  password: string,
  salt: Uint8Array
): Promise<ArrayBuffer> {
  const encoder = new TextEncoder();
  const passwordBuffer = encoder.encode(password);

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    passwordBuffer,
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  return crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt.buffer as ArrayBuffer,
      iterations: ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    KEY_LENGTH * 8
  );
}

/**
 * Genera un hash de contraseña
 * Retorna: salt:hash (formato hexadecimal)
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = generateSalt();
  const derivedKey = await deriveKey(password, salt);

  const saltHex = toHex(salt);
  const hashHex = toHex(derivedKey);

  return `${saltHex}:${hashHex}`;
}

/**
 * Verifica una contraseña contra un hash
 */
export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  const [saltHex, hashHex] = storedHash.split(":");

  if (!saltHex || !hashHex) {
    return false;
  }

  const salt = hexToArrayBuffer(saltHex);
  const derivedKey = await deriveKey(password, salt);
  const derivedHashHex = toHex(derivedKey);

  // Comparación segura de tiempo constante
  if (derivedHashHex.length !== hashHex.length) {
    return false;
  }

  let result = 0;
  for (let i = 0; i < derivedHashHex.length; i++) {
    result |= derivedHashHex.charCodeAt(i) ^ hashHex.charCodeAt(i);
  }

  return result === 0;
}
