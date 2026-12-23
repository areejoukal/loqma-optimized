// src/utils/checkout.js
// حسابات إتمام الطلب — منطق نقي قابل للاختبار.

export const DELIVERY_FEE = 15;
export const FREE_DELIVERY_THRESHOLD = 100;
export const PROMO_CODE = 'LOQMA10';
export const PROMO_PERCENT = 10;

export function isValidPromo(code) {
  return typeof code === 'string' && code.trim().toUpperCase() === PROMO_CODE;
}

export function computeCheckoutTotals(subtotal, { promoApplied = false } = {}) {
  const safeSubtotal = Math.max(0, Number(subtotal) || 0);
  const delivery = safeSubtotal >= FREE_DELIVERY_THRESHOLD || safeSubtotal === 0
    ? 0
    : DELIVERY_FEE;
  const discount = promoApplied ? Math.round((safeSubtotal * PROMO_PERCENT) / 100) : 0;
  return {
    subtotal: safeSubtotal,
    delivery,
    discount,
    total: safeSubtotal + delivery - discount,
  };
}
