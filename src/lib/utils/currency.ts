/**
 * Formatea un número como moneda chilena (CLP)
 * Ejemplo: 15990 -> "$15.990"
 */
export function formatCLP(amount: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/**
 * Formatea un número como moneda chilena con decimales
 * Ejemplo: 15990.50 -> "$15.990,50"
 */
export function formatCLPDecimal(amount: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
