import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// --- EDITORIALES ---
export const editoriales = sqliteTable("editoriales", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  pais: text("pais"),
  sitioWeb: text("sitio_web"),
  activo: integer("activo", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// --- AUTORES ---
export const autores = sqliteTable("autores", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  nacionalidad: text("nacionalidad"),
  biografia: text("biografia"),
  activo: integer("activo", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// --- ILUSTRADORES ---
export const ilustradores = sqliteTable("ilustradores", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  nacionalidad: text("nacionalidad"),
  activo: integer("activo", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// --- CATEGORIAS ---
export const categorias = sqliteTable("categorias", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  descripcion: text("descripcion"),
  color: text("color"),
  icono: text("icono"),
  activo: integer("activo", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// --- RANGOS DE EDAD ---
export const rangosEdad = sqliteTable("rangos_edad", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  edadMinima: integer("edad_minima").notNull(),
  edadMaxima: integer("edad_maxima"),
  activo: integer("activo", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// --- FORMATOS ---
export const formatos = sqliteTable("formatos", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  activo: integer("activo", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// --- TIPOS DE PRODUCTO ---
export const tiposProducto = sqliteTable("tipos_producto", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  activo: integer("activo", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
