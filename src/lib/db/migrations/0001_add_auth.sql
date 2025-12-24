-- Migración: Agregar autenticación
-- Fecha: 2025-12-24

-- Agregar campo password_hash a usuarios
ALTER TABLE usuarios ADD COLUMN password_hash TEXT;

-- Crear tabla de sesiones para refresh tokens
CREATE TABLE sesiones (
  id TEXT PRIMARY KEY,
  usuario_id TEXT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  refresh_token TEXT NOT NULL UNIQUE,
  expires_at INTEGER NOT NULL,
  created_at INTEGER DEFAULT (unixepoch()),
  user_agent TEXT,
  ip_address TEXT
);

-- Índices para sesiones
CREATE INDEX sesiones_usuario_idx ON sesiones(usuario_id);
CREATE INDEX sesiones_token_idx ON sesiones(refresh_token);
CREATE INDEX sesiones_expires_idx ON sesiones(expires_at);
