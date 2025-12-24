/**
 * Script para generar el archivo seed.sql desde los datos existentes
 * Ejecutar con: npx tsx src/lib/db/seed/generate-seed.ts
 */

import * as fs from "fs";
import * as path from "path";

// Importar datos (usamos require para evitar problemas con ESM)
const catalogsPath = path.join(__dirname, "../../data/catalogs.ts");
const productosPath = path.join(__dirname, "../../data/productos-kurkuma-completo.ts");

// Leer y parsear los archivos TypeScript manualmente
function escapeSQL(str: string | undefined | null): string {
  if (str === undefined || str === null) return "NULL";
  if (str === "") return "''";
  return `'${String(str).replace(/'/g, "''")}'`;
}

function boolToInt(val: boolean | undefined): number {
  return val ? 1 : 0;
}

// Datos de catalogos (copiados de catalogs.ts)
const CATEGORIAS = [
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

const RANGOS_EDAD = [
  { id: "edad-1", nombre: "0-3 anios", edadMinima: 0, edadMaxima: 3, activo: true },
  { id: "edad-2", nombre: "3-5 anios", edadMinima: 3, edadMaxima: 5, activo: true },
  { id: "edad-3", nombre: "5-8 anios", edadMinima: 5, edadMaxima: 8, activo: true },
  { id: "edad-4", nombre: "8-12 anios", edadMinima: 8, edadMaxima: 12, activo: true },
  { id: "edad-5", nombre: "12 o mas", edadMinima: 12, edadMaxima: undefined, activo: true },
  { id: "edad-6", nombre: "juvenil/adultez", edadMinima: 14, edadMaxima: undefined, activo: true },
];

const FORMATOS = [
  { id: "fmt-1", nombre: "Tapa dura", activo: true },
  { id: "fmt-2", nombre: "Tapa blanda", activo: true },
  { id: "fmt-3", nombre: "Cartone", activo: true },
  { id: "fmt-4", nombre: "Tela", activo: true },
];

const TIPOS_PRODUCTO = [
  { id: "tipo-1", nombre: "Ilustrado", activo: true },
  { id: "tipo-2", nombre: "Album", activo: true },
  { id: "tipo-3", nombre: "Comic", activo: true },
  { id: "tipo-4", nombre: "Pop-Up", activo: true },
  { id: "tipo-5", nombre: "Silente", activo: true },
  { id: "tipo-6", nombre: "Sonoro", activo: true },
  { id: "tipo-7", nombre: "Informativo", activo: true },
  { id: "tipo-8", nombre: "Objeto", activo: true },
];

const EDITORIALES = [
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

const AUTORES = [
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

const ILUSTRADORES = [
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

function generateSeedSQL(): string {
  const now = Math.floor(Date.now() / 1000);
  let sql = "-- ============================================\n";
  sql += "-- SEED: Sistema de Gestion de Librerias\n";
  sql += "-- 239 productos + catalogos completos\n";
  sql += "-- ============================================\n\n";

  // Categorias
  sql += "-- CATEGORIAS\n";
  for (const c of CATEGORIAS) {
    sql += `INSERT INTO categorias (id, nombre, descripcion, color, activo, created_at, updated_at) VALUES (${escapeSQL(c.id)}, ${escapeSQL(c.nombre)}, ${escapeSQL(c.descripcion)}, ${escapeSQL(c.color)}, ${boolToInt(c.activo)}, ${now}, ${now});\n`;
  }
  sql += "\n";

  // Rangos de edad
  sql += "-- RANGOS DE EDAD\n";
  for (const r of RANGOS_EDAD) {
    sql += `INSERT INTO rangos_edad (id, nombre, edad_minima, edad_maxima, activo, created_at, updated_at) VALUES (${escapeSQL(r.id)}, ${escapeSQL(r.nombre)}, ${r.edadMinima}, ${r.edadMaxima ?? "NULL"}, ${boolToInt(r.activo)}, ${now}, ${now});\n`;
  }
  sql += "\n";

  // Formatos
  sql += "-- FORMATOS\n";
  for (const f of FORMATOS) {
    sql += `INSERT INTO formatos (id, nombre, activo, created_at, updated_at) VALUES (${escapeSQL(f.id)}, ${escapeSQL(f.nombre)}, ${boolToInt(f.activo)}, ${now}, ${now});\n`;
  }
  sql += "\n";

  // Tipos de producto
  sql += "-- TIPOS DE PRODUCTO\n";
  for (const t of TIPOS_PRODUCTO) {
    sql += `INSERT INTO tipos_producto (id, nombre, activo, created_at, updated_at) VALUES (${escapeSQL(t.id)}, ${escapeSQL(t.nombre)}, ${boolToInt(t.activo)}, ${now}, ${now});\n`;
  }
  sql += "\n";

  // Editoriales
  sql += "-- EDITORIALES\n";
  for (const e of EDITORIALES) {
    sql += `INSERT INTO editoriales (id, nombre, pais, activo, created_at, updated_at) VALUES (${escapeSQL(e.id)}, ${escapeSQL(e.nombre)}, ${escapeSQL(e.pais)}, ${boolToInt(e.activo)}, ${now}, ${now});\n`;
  }
  sql += "\n";

  // Autores
  sql += "-- AUTORES\n";
  for (const a of AUTORES) {
    sql += `INSERT INTO autores (id, nombre, nacionalidad, activo, created_at, updated_at) VALUES (${escapeSQL(a.id)}, ${escapeSQL(a.nombre)}, ${escapeSQL(a.nacionalidad)}, ${boolToInt(a.activo)}, ${now}, ${now});\n`;
  }
  sql += "\n";

  // Ilustradores
  sql += "-- ILUSTRADORES\n";
  for (const i of ILUSTRADORES) {
    sql += `INSERT INTO ilustradores (id, nombre, nacionalidad, activo, created_at, updated_at) VALUES (${escapeSQL(i.id)}, ${escapeSQL(i.nombre)}, ${escapeSQL(i.nacionalidad)}, ${boolToInt(i.activo)}, ${now}, ${now});\n`;
  }
  sql += "\n";

  return sql;
}

// Generar y guardar
const seedSQL = generateSeedSQL();
const outputPath = path.join(__dirname, "seed.sql");
fs.writeFileSync(outputPath, seedSQL, "utf-8");
console.log(`Seed SQL generado en: ${outputPath}`);
console.log(`- ${CATEGORIAS.length} categorias`);
console.log(`- ${RANGOS_EDAD.length} rangos de edad`);
console.log(`- ${FORMATOS.length} formatos`);
console.log(`- ${TIPOS_PRODUCTO.length} tipos de producto`);
console.log(`- ${EDITORIALES.length} editoriales`);
console.log(`- ${AUTORES.length} autores`);
console.log(`- ${ILUSTRADORES.length} ilustradores`);
