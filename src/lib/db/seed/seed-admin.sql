-- Seed: Usuario administrador de prueba
-- Email: admin@libreria.com
-- Password: admin123

INSERT OR REPLACE INTO usuarios (id, nombre, email, password_hash, rol, activo, created_at, updated_at)
VALUES (
  'usr_admin_001',
  'Administrador',
  'admin@libreria.com',
  'a58a52f299bf172f4aeba117abf8257d:e1ca68a356945c04da582e13bbf69f03baca71ab7e5ab7a5df7087b7e085d074',
  'admin',
  1,
  unixepoch(),
  unixepoch()
);

-- Usuario vendedor de prueba
INSERT OR REPLACE INTO usuarios (id, nombre, email, password_hash, rol, activo, created_at, updated_at)
VALUES (
  'usr_vendedor_001',
  'María García',
  'maria@libreria.com',
  'a58a52f299bf172f4aeba117abf8257d:e1ca68a356945c04da582e13bbf69f03baca71ab7e5ab7a5df7087b7e085d074',
  'vendedor',
  1,
  unixepoch(),
  unixepoch()
);
