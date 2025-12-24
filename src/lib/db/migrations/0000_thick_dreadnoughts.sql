CREATE TABLE `autores` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`nacionalidad` text,
	`biografia` text,
	`activo` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `categorias` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`descripcion` text,
	`color` text,
	`icono` text,
	`activo` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `editoriales` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`pais` text,
	`sitio_web` text,
	`activo` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `formatos` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`activo` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ilustradores` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`nacionalidad` text,
	`activo` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `rangos_edad` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`edad_minima` integer NOT NULL,
	`edad_maxima` integer,
	`activo` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `tipos_producto` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`activo` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `productos` (
	`id` text PRIMARY KEY NOT NULL,
	`codigo` text,
	`titulo` text NOT NULL,
	`isbn` text NOT NULL,
	`codigo_barras` text,
	`editorial_id` text,
	`categoria_id` text,
	`rango_edad_id` text,
	`formato_id` text,
	`tipo_producto_id` text,
	`autor_nombre` text,
	`ilustrador_nombre` text,
	`editorial_nombre` text,
	`categoria_nombre` text,
	`edad_recomendada` text,
	`anio_publicacion` integer,
	`dimensiones` text,
	`paginas` integer,
	`idioma` text DEFAULT 'Espaniol' NOT NULL,
	`sinopsis` text,
	`imagen_portada` text,
	`precio_compra` real DEFAULT 0 NOT NULL,
	`precio_venta` real NOT NULL,
	`stock_actual` integer DEFAULT 0 NOT NULL,
	`stock_minimo` integer DEFAULT 2 NOT NULL,
	`stock_inicial` integer,
	`cantidad_comprados` integer DEFAULT 0,
	`cantidad_vendidos` integer DEFAULT 0,
	`ubicacion` text,
	`activo` integer DEFAULT true NOT NULL,
	`destacado` integer DEFAULT false NOT NULL,
	`es_novedad` integer DEFAULT false NOT NULL,
	`color` text,
	`subcategoria` text,
	`genero` text,
	`usuario_creador_id` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`editorial_id`) REFERENCES `editoriales`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`categoria_id`) REFERENCES `categorias`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`rango_edad_id`) REFERENCES `rangos_edad`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`formato_id`) REFERENCES `formatos`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`tipo_producto_id`) REFERENCES `tipos_producto`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `productos_isbn_idx` ON `productos` (`isbn`);--> statement-breakpoint
CREATE INDEX `productos_codigo_idx` ON `productos` (`codigo`);--> statement-breakpoint
CREATE INDEX `productos_editorial_idx` ON `productos` (`editorial_id`);--> statement-breakpoint
CREATE INDEX `productos_categoria_idx` ON `productos` (`categoria_id`);--> statement-breakpoint
CREATE INDEX `productos_titulo_idx` ON `productos` (`titulo`);--> statement-breakpoint
CREATE TABLE `productos_autores` (
	`id` text PRIMARY KEY NOT NULL,
	`producto_id` text NOT NULL,
	`autor_id` text NOT NULL,
	`rol` text DEFAULT 'principal',
	`created_at` integer NOT NULL,
	FOREIGN KEY (`producto_id`) REFERENCES `productos`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`autor_id`) REFERENCES `autores`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `prod_autor_producto_idx` ON `productos_autores` (`producto_id`);--> statement-breakpoint
CREATE INDEX `prod_autor_autor_idx` ON `productos_autores` (`autor_id`);--> statement-breakpoint
CREATE TABLE `productos_ilustradores` (
	`id` text PRIMARY KEY NOT NULL,
	`producto_id` text NOT NULL,
	`ilustrador_id` text NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`producto_id`) REFERENCES `productos`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`ilustrador_id`) REFERENCES `ilustradores`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `prod_ilus_producto_idx` ON `productos_ilustradores` (`producto_id`);--> statement-breakpoint
CREATE INDEX `prod_ilus_ilustrador_idx` ON `productos_ilustradores` (`ilustrador_id`);--> statement-breakpoint
CREATE TABLE `clientes` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`email` text,
	`telefono` text,
	`direccion` text,
	`rut` text,
	`tipo_cliente` text DEFAULT 'persona' NOT NULL,
	`total_compras` real DEFAULT 0 NOT NULL,
	`notas` text,
	`activo` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `clientes_email_idx` ON `clientes` (`email`);--> statement-breakpoint
CREATE INDEX `clientes_rut_idx` ON `clientes` (`rut`);--> statement-breakpoint
CREATE TABLE `detalles_orden_compra` (
	`id` text PRIMARY KEY NOT NULL,
	`orden_id` text NOT NULL,
	`producto_id` text NOT NULL,
	`cantidad` integer NOT NULL,
	`cantidad_recibida` integer DEFAULT 0 NOT NULL,
	`precio_unitario` real NOT NULL,
	`subtotal` real NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`orden_id`) REFERENCES `ordenes_compra`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`producto_id`) REFERENCES `productos`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `detalle_orden_orden_idx` ON `detalles_orden_compra` (`orden_id`);--> statement-breakpoint
CREATE INDEX `detalle_orden_producto_idx` ON `detalles_orden_compra` (`producto_id`);--> statement-breakpoint
CREATE TABLE `detalles_venta` (
	`id` text PRIMARY KEY NOT NULL,
	`venta_id` text NOT NULL,
	`producto_id` text NOT NULL,
	`cantidad` integer NOT NULL,
	`precio_unitario` real NOT NULL,
	`descuento` real DEFAULT 0 NOT NULL,
	`subtotal` real NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`venta_id`) REFERENCES `ventas`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`producto_id`) REFERENCES `productos`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `detalle_venta_venta_idx` ON `detalles_venta` (`venta_id`);--> statement-breakpoint
CREATE INDEX `detalle_venta_producto_idx` ON `detalles_venta` (`producto_id`);--> statement-breakpoint
CREATE TABLE `movimientos_inventario` (
	`id` text PRIMARY KEY NOT NULL,
	`fecha` integer NOT NULL,
	`producto_id` text NOT NULL,
	`tipo` text NOT NULL,
	`cantidad` integer NOT NULL,
	`stock_anterior` integer NOT NULL,
	`stock_nuevo` integer NOT NULL,
	`motivo` text NOT NULL,
	`referencia_id` text,
	`referencia_tipo` text,
	`usuario_id` text NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`producto_id`) REFERENCES `productos`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `mov_inv_producto_idx` ON `movimientos_inventario` (`producto_id`);--> statement-breakpoint
CREATE INDEX `mov_inv_fecha_idx` ON `movimientos_inventario` (`fecha`);--> statement-breakpoint
CREATE INDEX `mov_inv_tipo_idx` ON `movimientos_inventario` (`tipo`);--> statement-breakpoint
CREATE TABLE `ordenes_compra` (
	`id` text PRIMARY KEY NOT NULL,
	`numero_orden` text NOT NULL,
	`fecha` integer NOT NULL,
	`proveedor_id` text NOT NULL,
	`subtotal` real NOT NULL,
	`impuesto` real DEFAULT 0 NOT NULL,
	`total` real NOT NULL,
	`estado` text DEFAULT 'borrador' NOT NULL,
	`fecha_entrega_estimada` integer,
	`fecha_recepcion` integer,
	`notas` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`proveedor_id`) REFERENCES `proveedores`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `ordenes_compra_numero_orden_unique` ON `ordenes_compra` (`numero_orden`);--> statement-breakpoint
CREATE INDEX `ordenes_numero_idx` ON `ordenes_compra` (`numero_orden`);--> statement-breakpoint
CREATE INDEX `ordenes_proveedor_idx` ON `ordenes_compra` (`proveedor_id`);--> statement-breakpoint
CREATE TABLE `proveedores` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`contacto` text NOT NULL,
	`email` text NOT NULL,
	`telefono` text NOT NULL,
	`direccion` text NOT NULL,
	`condiciones_pago` text NOT NULL,
	`dias_credito` integer DEFAULT 30 NOT NULL,
	`activo` integer DEFAULT true NOT NULL,
	`calificacion` real DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `usuarios` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`email` text NOT NULL,
	`rol` text DEFAULT 'vendedor' NOT NULL,
	`activo` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `usuarios_email_unique` ON `usuarios` (`email`);--> statement-breakpoint
CREATE TABLE `ventas` (
	`id` text PRIMARY KEY NOT NULL,
	`numero_venta` text NOT NULL,
	`fecha` integer NOT NULL,
	`cliente_id` text,
	`subtotal` real NOT NULL,
	`descuento` real DEFAULT 0 NOT NULL,
	`impuesto` real DEFAULT 0 NOT NULL,
	`total` real NOT NULL,
	`metodo_pago` text NOT NULL,
	`estado` text DEFAULT 'pendiente' NOT NULL,
	`tipo_documento` text DEFAULT 'boleta' NOT NULL,
	`numero_documento` text,
	`vendedor_id` text NOT NULL,
	`es_online` integer DEFAULT false NOT NULL,
	`notas` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `ventas_numero_venta_unique` ON `ventas` (`numero_venta`);--> statement-breakpoint
CREATE INDEX `ventas_numero_idx` ON `ventas` (`numero_venta`);--> statement-breakpoint
CREATE INDEX `ventas_fecha_idx` ON `ventas` (`fecha`);--> statement-breakpoint
CREATE INDEX `ventas_cliente_idx` ON `ventas` (`cliente_id`);