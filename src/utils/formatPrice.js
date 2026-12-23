// src/utils/formatPrice.js
// نظام أرقام واحد في كل الموقع: أرقام غربية (latn) في العربية والإنجليزية،
// ورمز العملة ₪ قبل الرقم دائمًا، حتى لا يختلف الشكل بين البطاقة والدرج والدفع.

export function formatNumber(value, lang = 'ar') {
  try {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-IL-u-nu-latn' : 'en-IL', {
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return String(value);
  }
}

export function formatPrice(amount, lang = 'ar') {
  return `₪ ${formatNumber(amount, lang)}`;
}
