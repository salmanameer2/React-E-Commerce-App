/**
 * Helper utilities for formatting and data manipulation.
 */

/**
 * Parses a price string (e.g. "PKR 125" or "$125") into a float number (e.g. 125.00)
 * @param {string|number} priceStr
 * @returns {number}
 */
export const parsePrice = (priceStr) => {
  if (typeof priceStr === 'number') return priceStr;
  if (!priceStr) return 0;
  
  // Remove currency symbol and whitespace, then convert to float
  const cleaned = priceStr.replace(/[^0-9.]/g, '');
  return parseFloat(cleaned) || 0;
};

/**
 * Formats a number into Pakistan Rupees currency string (e.g. 125 -> "PKR 125")
 * @param {number} amount
 * @returns {string}
 */
export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    currencyDisplay: 'code',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};
