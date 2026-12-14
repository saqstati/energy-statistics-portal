/**
 * Neutralizes spreadsheet formula injection (DDE/CSV/XLSX) for string cells
 * while leaving standalone "-" placeholders and numeric values intact.
 */
const sanitizeExcelCell = (value) => {
  if (typeof value !== "string") return value;
  return /^[=+@\t\r]|^-[A-Za-z0-9(=+@]/.test(value) ? `'${value}` : value;
};

export default sanitizeExcelCell;
