/**
 * Format currency to Brazilian Real format
 * @param {number} value
 * @param {string} currency
 * @returns {string}
 */
export function formatCurrency(value, currency = "BRL") {
  if (value === null || value === undefined || isNaN(value)) {
    return "Consulte";
  }
  if (value === 0) {
    return "Sob consulta";
  }
  
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 0
  }).format(value);
}

/**
 * Format area with m² suffix
 * @param {number} value
 * @returns {string}
 */
export function formatArea(value) {
  if (!value || isNaN(value)) return "—";
  return `${new Intl.NumberFormat("pt-BR").format(value)} m²`;
}

/**
 * Format date for display
 * @param {string|Date} dateStr
 * @returns {string}
 */
export function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(d);
}

/**
 * Fallback image placeholder when an image fails to load
 */
export const PROPERTY_FALLBACK_IMAGE = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80";
