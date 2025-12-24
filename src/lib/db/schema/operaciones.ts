import { sqliteTable, text, integer, real, index } from "drizzle-orm/sqlite-core";
import { productos } from "./productos";

// --- CLIENTES ---
export const clientes = sqliteTable(
  "clientes",
  {
    id: text("id").primaryKey(),
    nombre: text("nombre").notNull(),
    email: text("email"),
    telefono: text("telefono"),
    direccion: text("direccion"),
    rut: text("rut"),
    tipoCliente: text("tipo_cliente", { enum: ["persona", "empresa"] })
      .notNull()
      .default("persona"),
    totalCompras: real("total_compras").notNull().default(0),
    notas: text("notas"),
    activo: integer("activo", { mode: "boolean" }).notNull().default(true),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("clientes_email_idx").on(table.email),
    index("clientes_rut_idx").on(table.rut),
  ]
);

// --- PROVEEDORES ---
export const proveedores = sqliteTable("proveedores", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  contacto: text("contacto").notNull(),
  email: text("email").notNull(),
  telefono: text("telefono").notNull(),
  direccion: text("direccion").notNull(),
  condicionesPago: text("condiciones_pago").notNull(),
  diasCredito: integer("dias_credito").notNull().default(30),
  activo: integer("activo", { mode: "boolean" }).notNull().default(true),
  calificacion: real("calificacion").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// --- VENTAS ---
export const ventas = sqliteTable(
  "ventas",
  {
    id: text("id").primaryKey(),
    numeroVenta: text("numero_venta").notNull().unique(),
    fecha: integer("fecha", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    clienteId: text("cliente_id").references(() => clientes.id),
    subtotal: real("subtotal").notNull(),
    descuento: real("descuento").notNull().default(0),
    impuesto: real("impuesto").notNull().default(0),
    total: real("total").notNull(),
    metodoPago: text("metodo_pago", {
      enum: ["efectivo", "tarjeta", "transferencia", "mixto"],
    }).notNull(),
    estado: text("estado", {
      enum: ["pendiente", "completada", "anulada"],
    })
      .notNull()
      .default("pendiente"),
    tipoDocumento: text("tipo_documento", { enum: ["boleta", "factura"] })
      .notNull()
      .default("boleta"),
    numeroDocumento: text("numero_documento"),
    vendedorId: text("vendedor_id").notNull(),
    esOnline: integer("es_online", { mode: "boolean" }).notNull().default(false),
    notas: text("notas"),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("ventas_numero_idx").on(table.numeroVenta),
    index("ventas_fecha_idx").on(table.fecha),
    index("ventas_cliente_idx").on(table.clienteId),
  ]
);

// --- DETALLE DE VENTAS ---
export const detallesVenta = sqliteTable(
  "detalles_venta",
  {
    id: text("id").primaryKey(),
    ventaId: text("venta_id")
      .notNull()
      .references(() => ventas.id, { onDelete: "cascade" }),
    productoId: text("producto_id")
      .notNull()
      .references(() => productos.id),
    cantidad: integer("cantidad").notNull(),
    precioUnitario: real("precio_unitario").notNull(),
    descuento: real("descuento").notNull().default(0),
    subtotal: real("subtotal").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("detalle_venta_venta_idx").on(table.ventaId),
    index("detalle_venta_producto_idx").on(table.productoId),
  ]
);

// --- ORDENES DE COMPRA ---
export const ordenesCompra = sqliteTable(
  "ordenes_compra",
  {
    id: text("id").primaryKey(),
    numeroOrden: text("numero_orden").notNull().unique(),
    fecha: integer("fecha", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    proveedorId: text("proveedor_id")
      .notNull()
      .references(() => proveedores.id),
    subtotal: real("subtotal").notNull(),
    impuesto: real("impuesto").notNull().default(0),
    total: real("total").notNull(),
    estado: text("estado", {
      enum: ["borrador", "enviada", "recibida", "parcial", "cancelada"],
    })
      .notNull()
      .default("borrador"),
    fechaEntregaEstimada: integer("fecha_entrega_estimada", { mode: "timestamp" }),
    fechaRecepcion: integer("fecha_recepcion", { mode: "timestamp" }),
    notas: text("notas"),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("ordenes_numero_idx").on(table.numeroOrden),
    index("ordenes_proveedor_idx").on(table.proveedorId),
  ]
);

// --- DETALLE DE ORDENES DE COMPRA ---
export const detallesOrdenCompra = sqliteTable(
  "detalles_orden_compra",
  {
    id: text("id").primaryKey(),
    ordenId: text("orden_id")
      .notNull()
      .references(() => ordenesCompra.id, { onDelete: "cascade" }),
    productoId: text("producto_id")
      .notNull()
      .references(() => productos.id),
    cantidad: integer("cantidad").notNull(),
    cantidadRecibida: integer("cantidad_recibida").notNull().default(0),
    precioUnitario: real("precio_unitario").notNull(),
    subtotal: real("subtotal").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("detalle_orden_orden_idx").on(table.ordenId),
    index("detalle_orden_producto_idx").on(table.productoId),
  ]
);

// --- MOVIMIENTOS DE INVENTARIO ---
export const movimientosInventario = sqliteTable(
  "movimientos_inventario",
  {
    id: text("id").primaryKey(),
    fecha: integer("fecha", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    productoId: text("producto_id")
      .notNull()
      .references(() => productos.id),
    tipo: text("tipo", {
      enum: ["entrada", "salida", "ajuste", "transferencia"],
    }).notNull(),
    cantidad: integer("cantidad").notNull(),
    stockAnterior: integer("stock_anterior").notNull(),
    stockNuevo: integer("stock_nuevo").notNull(),
    motivo: text("motivo").notNull(),
    referenciaId: text("referencia_id"),
    referenciaTipo: text("referencia_tipo", {
      enum: ["venta", "compra", "ajuste", "devolucion"],
    }),
    usuarioId: text("usuario_id").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    index("mov_inv_producto_idx").on(table.productoId),
    index("mov_inv_fecha_idx").on(table.fecha),
    index("mov_inv_tipo_idx").on(table.tipo),
  ]
);

// --- USUARIOS ---
export const usuarios = sqliteTable("usuarios", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash"),
  rol: text("rol", { enum: ["admin", "vendedor", "bodeguero", "contador"] })
    .notNull()
    .default("vendedor"),
  activo: integer("activo", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// --- SESIONES (para refresh tokens) ---
export const sesiones = sqliteTable(
  "sesiones",
  {
    id: text("id").primaryKey(),
    usuarioId: text("usuario_id")
      .notNull()
      .references(() => usuarios.id, { onDelete: "cascade" }),
    refreshToken: text("refresh_token").notNull().unique(),
    expiresAt: integer("expires_at").notNull(),
    createdAt: integer("created_at")
      .notNull()
      .$defaultFn(() => Math.floor(Date.now() / 1000)),
    userAgent: text("user_agent"),
    ipAddress: text("ip_address"),
  },
  (table) => [
    index("sesiones_usuario_idx").on(table.usuarioId),
    index("sesiones_token_idx").on(table.refreshToken),
    index("sesiones_expires_idx").on(table.expiresAt),
  ]
);
