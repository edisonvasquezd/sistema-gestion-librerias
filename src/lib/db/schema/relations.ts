import { relations } from "drizzle-orm";
import {
  editoriales,
  autores,
  ilustradores,
  categorias,
  rangosEdad,
  formatos,
  tiposProducto,
} from "./catalogos";
import { productos, productosAutores, productosIlustradores } from "./productos";
import {
  clientes,
  proveedores,
  ventas,
  detallesVenta,
  ordenesCompra,
  detallesOrdenCompra,
  movimientosInventario,
} from "./operaciones";

// --- RELACIONES DE PRODUCTOS ---
export const productosRelations = relations(productos, ({ one, many }) => ({
  editorial: one(editoriales, {
    fields: [productos.editorialId],
    references: [editoriales.id],
  }),
  categoria: one(categorias, {
    fields: [productos.categoriaId],
    references: [categorias.id],
  }),
  rangoEdad: one(rangosEdad, {
    fields: [productos.rangoEdadId],
    references: [rangosEdad.id],
  }),
  formato: one(formatos, {
    fields: [productos.formatoId],
    references: [formatos.id],
  }),
  tipoProducto: one(tiposProducto, {
    fields: [productos.tipoProductoId],
    references: [tiposProducto.id],
  }),
  autores: many(productosAutores),
  ilustradores: many(productosIlustradores),
  detallesVenta: many(detallesVenta),
  detallesOrdenCompra: many(detallesOrdenCompra),
  movimientosInventario: many(movimientosInventario),
}));

// --- RELACIONES MANY-TO-MANY ---
export const productosAutoresRelations = relations(productosAutores, ({ one }) => ({
  producto: one(productos, {
    fields: [productosAutores.productoId],
    references: [productos.id],
  }),
  autor: one(autores, {
    fields: [productosAutores.autorId],
    references: [autores.id],
  }),
}));

export const productosIlustradoresRelations = relations(
  productosIlustradores,
  ({ one }) => ({
    producto: one(productos, {
      fields: [productosIlustradores.productoId],
      references: [productos.id],
    }),
    ilustrador: one(ilustradores, {
      fields: [productosIlustradores.ilustradorId],
      references: [ilustradores.id],
    }),
  })
);

export const autoresRelations = relations(autores, ({ many }) => ({
  productos: many(productosAutores),
}));

export const ilustradoresRelations = relations(ilustradores, ({ many }) => ({
  productos: many(productosIlustradores),
}));

// --- RELACIONES DE CATALOGOS ---
export const editorialesRelations = relations(editoriales, ({ many }) => ({
  productos: many(productos),
}));

export const categoriasRelations = relations(categorias, ({ many }) => ({
  productos: many(productos),
}));

export const rangosEdadRelations = relations(rangosEdad, ({ many }) => ({
  productos: many(productos),
}));

export const formatosRelations = relations(formatos, ({ many }) => ({
  productos: many(productos),
}));

export const tiposProductoRelations = relations(tiposProducto, ({ many }) => ({
  productos: many(productos),
}));

// --- RELACIONES OPERACIONALES ---
export const clientesRelations = relations(clientes, ({ many }) => ({
  ventas: many(ventas),
}));

export const proveedoresRelations = relations(proveedores, ({ many }) => ({
  ordenesCompra: many(ordenesCompra),
}));

export const ventasRelations = relations(ventas, ({ one, many }) => ({
  cliente: one(clientes, {
    fields: [ventas.clienteId],
    references: [clientes.id],
  }),
  detalles: many(detallesVenta),
}));

export const detallesVentaRelations = relations(detallesVenta, ({ one }) => ({
  venta: one(ventas, {
    fields: [detallesVenta.ventaId],
    references: [ventas.id],
  }),
  producto: one(productos, {
    fields: [detallesVenta.productoId],
    references: [productos.id],
  }),
}));

export const ordenesCompraRelations = relations(ordenesCompra, ({ one, many }) => ({
  proveedor: one(proveedores, {
    fields: [ordenesCompra.proveedorId],
    references: [proveedores.id],
  }),
  detalles: many(detallesOrdenCompra),
}));

export const detallesOrdenCompraRelations = relations(
  detallesOrdenCompra,
  ({ one }) => ({
    orden: one(ordenesCompra, {
      fields: [detallesOrdenCompra.ordenId],
      references: [ordenesCompra.id],
    }),
    producto: one(productos, {
      fields: [detallesOrdenCompra.productoId],
      references: [productos.id],
    }),
  })
);

export const movimientosInventarioRelations = relations(
  movimientosInventario,
  ({ one }) => ({
    producto: one(productos, {
      fields: [movimientosInventario.productoId],
      references: [productos.id],
    }),
  })
);
