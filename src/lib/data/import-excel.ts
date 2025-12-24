// ============================================
// SCRIPT PARA IMPORTAR DATOS DEL EXCEL
// Convierte los datos del Excel de Kurkuma a formato TypeScript
// ============================================

import type { Producto } from "@/types";

// Datos crudos del Excel - Se pueden pegar directamente desde el Excel
// Formato: cada fila es un array con los valores de las columnas
export const DATOS_EXCEL_RAW = `
1	DB Libros Kurkuma_Images/K-001.IMAGEN.044206.jpg	¿Cantamos o no cantamos?	Hueders	9789563651201	2019	17,5 x 21,5 cm	44	María José Ferrada y Micaela Chirif	Karina Letelier	Ed. Ambiental	5-8 años	Tapa dura	Ilustrado		$14,000			10
2		¿Conoces a Pippi calzas largas?	Kókinos	9788417742294	2020	22 x 28,5 cm	32	Astrid Lindgren	-	Género y ESI	5-8 años	Tapa dura	Ilustrado		$18,800			2
3		¿Qué viene después del mil? 	Takatuka	9788492696017	2009	21 x 30 cm	32	Anette Bley	Anette Bley	Ser Emocional	5-8 años	Tapa dura	Ilustrado		$16,500			5
4		500 preguntas y respuestas sobre dinosaurios	Silver Dolphin	9786076188576	2013	17 x 22 cm	220	Hans Geel	-	Ed. Ambiental	5-8 años	Tapa blanda	Ilustrado		$16,000			Sin stock
5		9 Kilómetros	Ekaré Sur	9789566070160	2020	22 x 24 cm	56	Claudio Aguilera	Gabriela Lyon	Ed. Ambiental	5-8 años	Tapa dura	Álbum		$18,000			8
`;

// Funcion para parsear precio chileno ($14,000 -> 14000)
export function parsePrecioChileno(precio: string): number {
  if (!precio || precio === "-") return 0;
  // Remover $ y puntos de miles
  const limpio = precio.replace(/[$\s]/g, "").replace(/\./g, "").replace(/,/g, "");
  return parseInt(limpio) || 0;
}

// Funcion para parsear stock
export function parseStock(stock: string | number): number {
  if (!stock) return 0;
  if (typeof stock === "number") return stock;
  if (stock.toLowerCase().includes("sin stock") || stock.toLowerCase().includes("sin stok")) return 0;
  return parseInt(stock) || 0;
}

// Funcion para parsear paginas
export function parsePaginas(paginas: string | number): number {
  if (!paginas || paginas === "-") return 0;
  return typeof paginas === "number" ? paginas : parseInt(paginas) || 0;
}

// Funcion para parsear anio
export function parseAnio(anio: string | number): number | undefined {
  if (!anio || anio === "-") return undefined;
  const parsed = typeof anio === "number" ? anio : parseInt(anio);
  return isNaN(parsed) ? undefined : parsed;
}

// Funcion para generar codigo de producto
export function generarCodigo(id: number): string {
  return `K-${id.toString().padStart(3, "0")}`;
}

// Funcion para convertir una fila del Excel a un objeto Producto
export function filaAProducto(fila: string[]): Producto {
  const [
    idStr,
    imagen,
    titulo,
    editorial,
    isbn,
    anio,
    dimensiones,
    paginas,
    autor,
    ilustrador,
    categoria,
    rangoEdad,
    formato,
    tipo,
    precioCosto,
    precioVenta,
    cantComprados,
    cantVendidos,
    stock,
  ] = fila;

  const id = parseInt(idStr) || 0;

  return {
    id: id.toString(),
    codigo: generarCodigo(id),
    titulo: titulo?.trim() || "",
    isbn: isbn?.trim() || "",
    autor: autor?.trim() || "-",
    ilustrador: ilustrador?.trim() || "-",
    editorialNombre: editorial?.trim() || "",
    categoriaNombre: categoria?.trim() || "",
    edadRecomendada: rangoEdad?.trim() || "",
    anioPublicacion: parseAnio(anio),
    dimensiones: dimensiones?.trim() || "",
    paginas: parsePaginas(paginas),
    idioma: "Español",
    imagenPortada: imagen?.trim() || undefined,
    precioCompra: parsePrecioChileno(precioCosto),
    precioVenta: parsePrecioChileno(precioVenta),
    stockActual: parseStock(stock),
    stockMinimo: 2,
    activo: true,
    destacado: false,
    esNovedad: false,
    fechaCreacion: new Date(),
    fechaActualizacion: new Date(),
  };
}

// Funcion para procesar todo el texto del Excel
export function procesarExcel(textoExcel: string): Producto[] {
  const lineas = textoExcel.trim().split("\n").filter(l => l.trim());
  return lineas.map(linea => {
    const columnas = linea.split("\t");
    return filaAProducto(columnas);
  });
}

// Instrucciones de uso:
// 1. Copiar todas las filas del Excel (sin encabezados)
// 2. Pegar en la constante DATOS_EXCEL_RAW
// 3. Ejecutar: const productos = procesarExcel(DATOS_EXCEL_RAW);
// 4. Usar los productos en la aplicacion
