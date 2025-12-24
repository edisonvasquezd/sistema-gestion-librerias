// ============================================
// DATOS SEMILLA - CATALOGOS KURKUMA
// Extraidos del catalogo de productos Excel
// ============================================

import type {
  Editorial,
  Autor,
  Ilustrador,
  Categoria,
  RangoEdad,
  Formato,
  TipoProducto,
} from "@/types";

// --- CATEGORIAS ---
export const CATEGORIAS: Categoria[] = [
  { id: "cat-1", nombre: "Ed. Ambiental", descripcion: "Educacion ambiental y naturaleza", color: "green", activo: true },
  { id: "cat-2", nombre: "Genero y ESI", descripcion: "Genero y Educacion Sexual Integral", color: "purple", activo: true },
  { id: "cat-3", nombre: "Ser Emocional", descripcion: "Desarrollo emocional y autoconocimiento", color: "pink", activo: true },
  { id: "cat-4", nombre: "Politica", descripcion: "Educacion civica y politica", color: "blue", activo: true },
  { id: "cat-5", nombre: "Informativo", descripcion: "Libros informativos y enciclopedicos", color: "orange", activo: true },
  { id: "cat-6", nombre: "Juegos", descripcion: "Libros juego e interactivos", color: "yellow", activo: true },
  { id: "cat-7", nombre: "Bebes", descripcion: "Libros para bebes y primera infancia", color: "cyan", activo: true },
  { id: "cat-8", nombre: "Pop-Up", descripcion: "Libros desplegables", color: "red", activo: true },
  { id: "cat-9", nombre: "Teorico", descripcion: "Textos teoricos sobre LIJ", color: "gray", activo: true },
];

// --- RANGOS DE EDAD ---
export const RANGOS_EDAD: RangoEdad[] = [
  { id: "edad-1", nombre: "0-3 anios", edadMinima: 0, edadMaxima: 3, activo: true },
  { id: "edad-2", nombre: "3-5 anios", edadMinima: 3, edadMaxima: 5, activo: true },
  { id: "edad-3", nombre: "5-8 anios", edadMinima: 5, edadMaxima: 8, activo: true },
  { id: "edad-4", nombre: "8-12 anios", edadMinima: 8, edadMaxima: 12, activo: true },
  { id: "edad-5", nombre: "12 o mas", edadMinima: 12, edadMaxima: undefined, activo: true },
  { id: "edad-6", nombre: "juvenil/adultez", edadMinima: 14, edadMaxima: undefined, activo: true },
];

// --- FORMATOS ---
export const FORMATOS: Formato[] = [
  { id: "fmt-1", nombre: "Tapa dura", activo: true },
  { id: "fmt-2", nombre: "Tapa blanda", activo: true },
  { id: "fmt-3", nombre: "Cartone", activo: true },
  { id: "fmt-4", nombre: "Tela", activo: true },
];

// --- TIPOS DE PRODUCTO ---
export const TIPOS_PRODUCTO: TipoProducto[] = [
  { id: "tipo-1", nombre: "Ilustrado", activo: true },
  { id: "tipo-2", nombre: "Album", activo: true },
  { id: "tipo-3", nombre: "Comic", activo: true },
  { id: "tipo-4", nombre: "Pop-Up", activo: true },
  { id: "tipo-5", nombre: "Silente", activo: true },
  { id: "tipo-6", nombre: "Sonoro", activo: true },
  { id: "tipo-7", nombre: "Informativo", activo: true },
  { id: "tipo-8", nombre: "Objeto", activo: true },
];

// --- EDITORIALES ---
export const EDITORIALES: Editorial[] = [
  { id: "ed-1", nombre: "Hueders", pais: "Chile", activo: true },
  { id: "ed-2", nombre: "Kokinos", pais: "Espania", activo: true },
  { id: "ed-3", nombre: "Takatuka", pais: "Espania", activo: true },
  { id: "ed-4", nombre: "FCE", pais: "Mexico", activo: true },
  { id: "ed-5", nombre: "Amanuta", pais: "Chile", activo: true },
  { id: "ed-6", nombre: "Ekare Sur", pais: "Chile", activo: true },
  { id: "ed-7", nombre: "Chirimbote", pais: "Argentina", activo: true },
  { id: "ed-8", nombre: "Nubeocho", pais: "Espania", activo: true },
  { id: "ed-9", nombre: "Liberalia", pais: "Espania", activo: true },
  { id: "ed-10", nombre: "Edelvives", pais: "Espania", activo: true },
  { id: "ed-11", nombre: "Kalandraka", pais: "Espania", activo: true },
  { id: "ed-12", nombre: "Corimbo", pais: "Espania", activo: true },
  { id: "ed-13", nombre: "Juventud", pais: "Espania", activo: true },
  { id: "ed-14", nombre: "Flamboyant", pais: "Espania", activo: true },
  { id: "ed-15", nombre: "Barbara Fiore Editora", pais: "Espania", activo: true },
  { id: "ed-16", nombre: "Lom", pais: "Chile", activo: true },
  { id: "ed-17", nombre: "Akanni Ediciones", pais: "Chile", activo: true },
  { id: "ed-18", nombre: "Munieca de trapo", pais: "Chile", activo: true },
  { id: "ed-19", nombre: "Claraboya Ediciones", pais: "Chile", activo: true },
  { id: "ed-20", nombre: "Cuatro Tuercas", pais: "Espania", activo: true },
  { id: "ed-21", nombre: "Grafito Ediciones", pais: "Chile", activo: true },
  { id: "ed-22", nombre: "Una casa de carton", pais: "Chile", activo: true },
  { id: "ed-23", nombre: "Manivela", pais: "Chile", activo: true },
  { id: "ed-24", nombre: "Desastre Natural", pais: "Chile", activo: true },
  { id: "ed-25", nombre: "Zigzag", pais: "Chile", activo: true },
  { id: "ed-26", nombre: "Oceano travesia", pais: "Mexico", activo: true },
  { id: "ed-27", nombre: "Combel", pais: "Espania", activo: true },
  { id: "ed-28", nombre: "Ideaka", pais: "Espania", activo: true },
  { id: "ed-29", nombre: "Ginecosofia", pais: "Chile", activo: true },
  { id: "ed-30", nombre: "Planeta Sostenible", pais: "Chile", activo: true },
  { id: "ed-31", nombre: "Labonita", pais: "Chile", activo: true },
  { id: "ed-32", nombre: "V&R", pais: "Argentina", activo: true },
  { id: "ed-33", nombre: "Vuelo sur", pais: "Chile", activo: true },
  { id: "ed-34", nombre: "Silver Dolphin", pais: "Mexico", activo: true },
  { id: "ed-35", nombre: "Usborne", pais: "Reino Unido", activo: true },
  { id: "ed-36", nombre: "Contrapunto", pais: "Chile", activo: true },
  { id: "ed-37", nombre: "Algar", pais: "Espania", activo: true },
  { id: "ed-38", nombre: "Apila Ediciones", pais: "Espania", activo: true },
  { id: "ed-39", nombre: "Calibroscopio", pais: "Argentina", activo: true },
  { id: "ed-40", nombre: "Loguez", pais: "Espania", activo: true },
  { id: "ed-41", nombre: "Lata de sal", pais: "Espania", activo: true },
  { id: "ed-42", nombre: "Brunio", pais: "Espania", activo: true },
  { id: "ed-43", nombre: "Azafran", pais: "Chile", activo: true },
  { id: "ed-44", nombre: "Ninio Editor", pais: "Espania", activo: true },
  { id: "ed-45", nombre: "Pozo de Arena", pais: "Chile", activo: true },
  { id: "ed-46", nombre: "ULLA BOOKS", pais: "Chile", activo: true },
  { id: "ed-47", nombre: "Mtm", pais: "Espania", activo: true },
  { id: "ed-48", nombre: "Editorial Cabeza Hueca", pais: "Chile", activo: true },
  { id: "ed-49", nombre: "Tecolote Ediciones", pais: "Mexico", activo: true },
  { id: "ed-50", nombre: "Ob Stare", pais: "Espania", activo: true },
  { id: "ed-51", nombre: "Garceta Editorial", pais: "Chile", activo: true },
  { id: "ed-52", nombre: "Gulgencio Pimentel", pais: "Espania", activo: true },
  { id: "ed-53", nombre: "Metales pesados", pais: "Chile", activo: true },
  { id: "ed-54", nombre: "Osoliebre", pais: "Chile", activo: true },
  { id: "ed-55", nombre: "Limonero", pais: "Argentina", activo: true },
  { id: "ed-56", nombre: "Latinbooks", pais: "Argentina", activo: true },
  { id: "ed-57", nombre: "Siglo XXI", pais: "Argentina", activo: true },
  { id: "ed-58", nombre: "Hekht", pais: "Argentina", activo: true },
  { id: "ed-59", nombre: "Beascoa", pais: "Espania", activo: true },
  { id: "ed-60", nombre: "Plaza de letras", pais: "Chile", activo: true },
  { id: "ed-61", nombre: "Ediciones Libros del Cardo", pais: "Chile", activo: true },
  { id: "ed-62", nombre: "Dudo Ediciones", pais: "Argentina", activo: true },
  { id: "ed-63", nombre: "Bosque azul Editorial", pais: "Chile", activo: true },
];

// --- AUTORES (muestra de los mas frecuentes) ---
export const AUTORES: Autor[] = [
  { id: "aut-1", nombre: "Maria Jose Ferrada", nacionalidad: "Chile", activo: true },
  { id: "aut-2", nombre: "Nadia Fink", nacionalidad: "Argentina", activo: true },
  { id: "aut-3", nombre: "Oliver Jeffers", nacionalidad: "Irlanda", activo: true },
  { id: "aut-4", nombre: "Anthony Browne", nacionalidad: "Reino Unido", activo: true },
  { id: "aut-5", nombre: "Astrid Lindgren", nacionalidad: "Suecia", activo: true },
  { id: "aut-6", nombre: "Herve Tullet", nacionalidad: "Francia", activo: true },
  { id: "aut-7", nombre: "Benjamin Lacombe", nacionalidad: "Francia", activo: true },
  { id: "aut-8", nombre: "Anna Llenas", nacionalidad: "Espania", activo: true },
  { id: "aut-9", nombre: "Katharina Von Der Gathen", nacionalidad: "Alemania", activo: true },
  { id: "aut-10", nombre: "Susana Isern", nacionalidad: "Espania", activo: true },
  { id: "aut-11", nombre: "Claudio Aguilera", nacionalidad: "Chile", activo: true },
  { id: "aut-12", nombre: "Paulina Jara", nacionalidad: "Chile", activo: true },
  { id: "aut-13", nombre: "Pilar Munoz Lascano", nacionalidad: "Chile", activo: true },
  { id: "aut-14", nombre: "Ilan Brenman", nacionalidad: "Brasil", activo: true },
  { id: "aut-15", nombre: "Mar Benegas", nacionalidad: "Espania", activo: true },
  { id: "aut-16", nombre: "Pabla Perez", nacionalidad: "Chile", activo: true },
  { id: "aut-17", nombre: "Cristina Romero Miralles", nacionalidad: "Espania", activo: true },
  { id: "aut-18", nombre: "Lucia Zamolo", nacionalidad: "Argentina", activo: true },
  { id: "aut-19", nombre: "Gianni Rodari", nacionalidad: "Italia", activo: true },
  { id: "aut-20", nombre: "Shaun Tan", nacionalidad: "Australia", activo: true },
];

// --- ILUSTRADORES (muestra de los mas frecuentes) ---
export const ILUSTRADORES: Ilustrador[] = [
  { id: "ilu-1", nombre: "Pitu Saa", nacionalidad: "Argentina", activo: true },
  { id: "ilu-2", nombre: "Oliver Jeffers", nacionalidad: "Irlanda", activo: true },
  { id: "ilu-3", nombre: "Benjamin Lacombe", nacionalidad: "Francia", activo: true },
  { id: "ilu-4", nombre: "Anna Llenas", nacionalidad: "Espania", activo: true },
  { id: "ilu-5", nombre: "Anke Kuhl", nacionalidad: "Alemania", activo: true },
  { id: "ilu-6", nombre: "Nacho de Marcos", nacionalidad: "Espania", activo: true },
  { id: "ilu-7", nombre: "Gabriela Lyon", nacionalidad: "Chile", activo: true },
  { id: "ilu-8", nombre: "Ingrid Vang Nyman", nacionalidad: "Dinamarca", activo: true },
  { id: "ilu-9", nombre: "Matias Acosta", nacionalidad: "Chile", activo: true },
  { id: "ilu-10", nombre: "Loreto Salinas", nacionalidad: "Chile", activo: true },
  { id: "ilu-11", nombre: "Sam Garcia", nacionalidad: "Chile", activo: true },
  { id: "ilu-12", nombre: "Francisca Bravo Olguin", nacionalidad: "Chile", activo: true },
  { id: "ilu-13", nombre: "Karina Cocq", nacionalidad: "Chile", activo: true },
  { id: "ilu-14", nombre: "Sol Undurraga", nacionalidad: "Chile", activo: true },
  { id: "ilu-15", nombre: "Paloma Valdivia", nacionalidad: "Chile", activo: true },
];

// --- FUNCIONES AUXILIARES ---

export function getCategoriaByNombre(nombre: string): Categoria | undefined {
  return CATEGORIAS.find(c => c.nombre.toLowerCase() === nombre.toLowerCase());
}

export function getEditorialByNombre(nombre: string): Editorial | undefined {
  return EDITORIALES.find(e => e.nombre.toLowerCase() === nombre.toLowerCase());
}

export function getRangoEdadByNombre(nombre: string): RangoEdad | undefined {
  return RANGOS_EDAD.find(r => r.nombre.toLowerCase() === nombre.toLowerCase());
}

export function getFormatoByNombre(nombre: string): Formato | undefined {
  return FORMATOS.find(f => f.nombre.toLowerCase() === nombre.toLowerCase());
}

export function getTipoProductoByNombre(nombre: string): TipoProducto | undefined {
  return TIPOS_PRODUCTO.find(t => t.nombre.toLowerCase() === nombre.toLowerCase());
}

export function getAutorByNombre(nombre: string): Autor | undefined {
  return AUTORES.find(a => a.nombre.toLowerCase() === nombre.toLowerCase());
}

export function getIlustradorByNombre(nombre: string): Ilustrador | undefined {
  return ILUSTRADORES.find(i => i.nombre.toLowerCase() === nombre.toLowerCase());
}

// Colores para badges de categorias
export const CATEGORIA_COLORS: Record<string, string> = {
  "Ed. Ambiental": "bg-green-100 text-green-800",
  "Genero y ESI": "bg-purple-100 text-purple-800",
  "Ser Emocional": "bg-pink-100 text-pink-800",
  "Politica": "bg-blue-100 text-blue-800",
  "Informativo": "bg-orange-100 text-orange-800",
  "Juegos": "bg-yellow-100 text-yellow-800",
  "Bebes": "bg-cyan-100 text-cyan-800",
  "Pop-Up": "bg-red-100 text-red-800",
  "Teorico": "bg-gray-100 text-gray-800",
};
