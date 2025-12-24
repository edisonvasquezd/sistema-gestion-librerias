import { sqliteTable, text, integer, real, index } from "drizzle-orm/sqlite-core";
import {
  editoriales,
  categorias,
  rangosEdad,
  formatos,
  tiposProducto,
  autores,
  ilustradores,
} from "./catalogos";

// --- PRODUCTOS ---
export const productos = sqliteTable(
  "productos",
  {
    id: text("id").primaryKey(),
    codigo: text("codigo"),
    titulo: text("titulo").notNull(),
    isbn: text("isbn").notNull(),
    codigoBarras: text("codigo_barras"),

    // Relaciones con catalogos (FKs)
    editorialId: text("editorial_id").references(() => editoriales.id),
    categoriaId: text("categoria_id").references(() => categorias.id),
    rangoEdadId: text("rango_edad_id").references(() => rangosEdad.id),
    formatoId: text("formato_id").references(() => formatos.id),
    tipoProductoId: text("tipo_producto_id").references(() => tiposProducto.id),

    // Campos legacy para compatibilidad (datos denormalizados)
    autorNombre: text("autor_nombre"),
    ilustradorNombre: text("ilustrador_nombre"),
    editorialNombre: text("editorial_nombre"),
    categoriaNombre: text("categoria_nombre"),
    edadRecomendada: text("edad_recomendada"),

    // Datos fisicos del libro
    anioPublicacion: integer("anio_publicacion"),
    dimensiones: text("dimensiones"),
    paginas: integer("paginas"),
    idioma: text("idioma").notNull().default("Espaniol"),

    // Contenido
    sinopsis: text("sinopsis"),
    imagenPortada: text("imagen_portada"),

    // Precios y stock
    precioCompra: real("precio_compra").notNull().default(0),
    precioVenta: real("precio_venta").notNull(),
    stockActual: integer("stock_actual").notNull().default(0),
    stockMinimo: integer("stock_minimo").notNull().default(2),
    stockInicial: integer("stock_inicial"),
    cantidadComprados: integer("cantidad_comprados").default(0),
    cantidadVendidos: integer("cantidad_vendidos").default(0),

    // Ubicacion y estado
    ubicacion: text("ubicacion"),
    activo: integer("activo", { mode: "boolean" }).notNull().default(true),
    destacado: integer("destacado", { mode: "boolean" }).notNull().default(false),
    esNovedad: integer("es_novedad", { mode: "boolean" }).notNull().default(false),
    color: text("color"),

    // Campos adicionales
    subcategoria: text("subcategoria"),
    genero: text("genero"),

    // Auditoria
    usuarioCreadorId: text("usuario_creador_id"),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("productos_isbn_idx").on(table.isbn),
    index("productos_codigo_idx").on(table.codigo),
    index("productos_editorial_idx").on(table.editorialId),
    index("productos_categoria_idx").on(table.categoriaId),
    index("productos_titulo_idx").on(table.titulo),
  ]
);

// --- TABLA INTERMEDIA: PRODUCTO-AUTOR (many-to-many) ---
export const productosAutores = sqliteTable(
  "productos_autores",
  {
    id: text("id").primaryKey(),
    productoId: text("producto_id")
      .notNull()
      .references(() => productos.id, { onDelete: "cascade" }),
    autorId: text("autor_id")
      .notNull()
      .references(() => autores.id, { onDelete: "cascade" }),
    rol: text("rol", { enum: ["principal", "coautor"] }).default("principal"),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("prod_autor_producto_idx").on(table.productoId),
    index("prod_autor_autor_idx").on(table.autorId),
  ]
);

// --- TABLA INTERMEDIA: PRODUCTO-ILUSTRADOR (many-to-many) ---
export const productosIlustradores = sqliteTable(
  "productos_ilustradores",
  {
    id: text("id").primaryKey(),
    productoId: text("producto_id")
      .notNull()
      .references(() => productos.id, { onDelete: "cascade" }),
    ilustradorId: text("ilustrador_id")
      .notNull()
      .references(() => ilustradores.id, { onDelete: "cascade" }),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("prod_ilus_producto_idx").on(table.productoId),
    index("prod_ilus_ilustrador_idx").on(table.ilustradorId),
  ]
);
