// ============================================
// TIPOS DEL SISTEMA DE GESTIÓN DE LIBRERÍAS
// Actualizado para integración con Catálogo Kurkuma
// ============================================

// --- ENTIDADES NORMALIZADAS (CATÁLOGOS) ---

export interface Editorial {
  id: string;
  nombre: string;
  pais?: string;
  sitioWeb?: string;
  activo: boolean;
}

export interface Autor {
  id: string;
  nombre: string;
  nacionalidad?: string;
  biografia?: string;
  activo: boolean;
}

export interface Ilustrador {
  id: string;
  nombre: string;
  nacionalidad?: string;
  activo: boolean;
}

export interface Categoria {
  id: string;
  nombre: string;
  descripcion?: string;
  color?: string;
  icono?: string;
  activo: boolean;
}

export interface RangoEdad {
  id: string;
  nombre: string;
  edadMinima: number;
  edadMaxima?: number;
  activo: boolean;
}

export interface Formato {
  id: string;
  nombre: string;
  activo: boolean;
}

export interface TipoProducto {
  id: string;
  nombre: string;
  activo: boolean;
}

// --- TABLAS INTERMEDIAS (RELACIONES MUCHOS A MUCHOS) ---

export interface ProductoAutor {
  productoId: string;
  autorId: string;
  autor?: Autor;
  rol?: "principal" | "coautor";
}

export interface ProductoIlustrador {
  productoId: string;
  ilustradorId: string;
  ilustrador?: Ilustrador;
}

// --- PRODUCTOS ---
export interface Producto {
  id: string;
  codigo?: string;
  titulo: string;
  isbn: string;
  codigoBarras?: string;

  // Relaciones normalizadas
  editorialId?: string;
  editorial?: Editorial;
  categoriaId?: string;
  categoria?: Categoria;
  rangoEdadId?: string;
  rangoEdad?: RangoEdad;
  formatoId?: string;
  formato?: Formato;
  tipoProductoId?: string;
  tipoProducto?: TipoProducto;

  // Relaciones muchos a muchos
  autores?: ProductoAutor[];
  ilustradores?: ProductoIlustrador[];

  // Campos legacy para compatibilidad
  autor?: string;
  ilustrador?: string;
  editorialNombre?: string;
  categoriaNombre?: string;

  // Datos físicos del libro
  anioPublicacion?: number;
  dimensiones?: string;
  paginas?: number;
  idioma: string;

  // Contenido
  sinopsis?: string;
  imagenPortada?: string;

  // Precios y stock
  precioCompra: number;
  precioVenta: number;
  stockActual: number;
  stockMinimo: number;
  stockInicial?: number;
  cantidadComprados?: number;
  cantidadVendidos?: number;

  // Ubicación y estado
  ubicacion?: string;
  activo: boolean;
  destacado: boolean;
  esNovedad: boolean;
  color?: string;

  // Campos adicionales
  subcategoria?: string;
  genero?: string;
  edadRecomendada?: string;

  // Auditoría
  fechaCreacion: Date;
  fechaActualizacion: Date;
  usuarioCreadorId?: string;
  usuarioCreador?: Usuario;
}

// --- CLIENTES ---
export interface Cliente {
  id: string;
  nombre: string;
  email?: string;
  telefono?: string;
  direccion?: string;
  rut?: string;
  tipoCliente: "persona" | "empresa";
  fechaRegistro: Date;
  totalCompras: number;
  listaDeseos: string[];
}

// --- PROVEEDORES ---
export interface Proveedor {
  id: string;
  nombre: string;
  contacto: string;
  email: string;
  telefono: string;
  direccion: string;
  condicionesPago: string;
  diasCredito: number;
  activo: boolean;
  calificacion: number;
  fechaRegistro: Date;
}

// --- VENTAS ---
export interface Venta {
  id: string;
  numeroVenta: string;
  fecha: Date;
  clienteId?: string;
  cliente?: Cliente;
  items: ItemVenta[];
  subtotal: number;
  descuento: number;
  impuesto: number;
  total: number;
  metodoPago: "efectivo" | "tarjeta" | "transferencia" | "mixto";
  estado: "pendiente" | "completada" | "anulada";
  tipoDocumento: "boleta" | "factura";
  numeroDocumento?: string;
  vendedorId: string;
  esOnline: boolean;
  notas?: string;
}

export interface ItemVenta {
  id: string;
  ventaId: string;
  productoId: string;
  producto?: Producto;
  cantidad: number;
  precioUnitario: number;
  descuento: number;
  subtotal: number;
}

// --- COMPRAS ---
export interface OrdenCompra {
  id: string;
  numeroOrden: string;
  fecha: Date;
  proveedorId: string;
  proveedor?: Proveedor;
  items: ItemCompra[];
  subtotal: number;
  impuesto: number;
  total: number;
  estado: "borrador" | "enviada" | "recibida" | "parcial" | "cancelada";
  fechaEntregaEstimada?: Date;
  fechaRecepcion?: Date;
  notas?: string;
}

export interface ItemCompra {
  id: string;
  ordenId: string;
  productoId: string;
  producto?: Producto;
  cantidad: number;
  cantidadRecibida: number;
  precioUnitario: number;
  subtotal: number;
}

// --- INVENTARIO ---
export interface MovimientoInventario {
  id: string;
  fecha: Date;
  productoId: string;
  producto?: Producto;
  tipo: "entrada" | "salida" | "ajuste" | "transferencia";
  cantidad: number;
  stockAnterior: number;
  stockNuevo: number;
  motivo: string;
  referenciaId?: string;
  referenciaTipo?: "venta" | "compra" | "ajuste" | "devolucion";
  usuarioId: string;
}

// --- DASHBOARD ---
export interface ResumenDashboard {
  ventasHoy: number;
  ventasSemana: number;
  ventasMes: number;
  productosVendidosHoy: number;
  ticketPromedio: number;
  productosBajoStock: number;
  productosSinStock: number;
  topProductos: { producto: Producto; cantidad: number }[];
  ventasOnline: number;
  ventasPresencial: number;
}

// --- USUARIOS ---
export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: "admin" | "vendedor" | "bodeguero" | "contador";
  activo: boolean;
  fechaCreacion: Date;
}

// --- RESERVAS ---
export interface Reserva {
  id: string;
  clienteId: string;
  cliente?: Cliente;
  productoId: string;
  producto?: Producto;
  cantidad: number;
  fechaReserva: Date;
  fechaExpiracion: Date;
  estado: "activa" | "completada" | "expirada" | "cancelada";
}

// --- WOOCOMMERCE SYNC ---
export interface SyncLog {
  id: string;
  fecha: Date;
  tipo: "producto" | "stock" | "pedido" | "cliente";
  direccion: "entrada" | "salida";
  estado: "exito" | "error" | "parcial";
  detalles: string;
  registrosAfectados: number;
}
