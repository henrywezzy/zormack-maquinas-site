/**
 * Formatting utilities for phone numbers, CNPJ, and other fields
 */

/**
 * Format a phone number to Brazilian format
 * Input: 41997169262 -> Output: +55 (41) 99716-9262
 */
export function formatPhone(value: string): string {
  if (!value) return value;
  const digits = value.replace(/\D/g, '');
  
  // Brazilian mobile with country code (13 digits)
  if (digits.length === 13 && digits.startsWith('55')) {
    return `+${digits.slice(0, 2)} (${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9)}`;
  }
  
  // Brazilian mobile without country code (11 digits)
  if (digits.length === 11) {
    return `+55 (${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  
  // Brazilian landline without country code (10 digits)
  if (digits.length === 10) {
    return `+55 (${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  
  return value;
}

/**
 * Format CNPJ
 * Input: 00000000000100 -> Output: 00.000.000/0001-00
 */
export function formatCNPJ(value: string): string {
  if (!value) return value;
  const digits = value.replace(/\D/g, '');
  
  if (digits.length === 14) {
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12)}`;
  }
  
  return value;
}

/**
 * Get raw WhatsApp number for link (only digits, with country code)
 * Ensures the number has country code for wa.me link
 */
export function getWhatsAppLink(value: string): string {
  if (!value) return '';
  const digits = value.replace(/\D/g, '');
  
  // If already has country code (13 digits starting with 55)
  if (digits.length === 13 && digits.startsWith('55')) {
    return `https://wa.me/${digits}`;
  }
  
  // Add country code if not present (11 digits)
  if (digits.length === 11) {
    return `https://wa.me/55${digits}`;
  }
  
  return `https://wa.me/${digits}`;
}

/**
 * Apply formatting based on field key
 */
export function formatByKey(key: string, value: string): string {
  if (!value) return value;
  
  switch (key) {
    case 'contact_phone':
    case 'contact_whatsapp':
      return formatPhone(value);
    case 'company_cnpj':
      return formatCNPJ(value);
    default:
      return value;
  }
}
