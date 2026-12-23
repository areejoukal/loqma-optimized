// src/context/cartLogic.js
// منطق السلة النقي (دون React) — قابل للاختبار الآلي.
// نموذج العنصر: { productId, quantity, sizeOptionId, extraOptionIds }
// الحجم اختيار واحد، والإضافات اختيار متعدد. العناصر القديمة المخزنة
// بصيغة { optionId } تُهاجَر تلقائيًا بحسب نوع الخيار.
import {
  getProductById,
  getOptionById,
  getDefaultSizeOption,
  getPriceWithOptions,
} from '../data/products.js';

export const MAX_QUANTITY = 99;

export function normalizeSelection(product, selection = {}) {
  if (!product) return { sizeOptionId: null, extraOptionIds: [] };
  let { sizeOptionId = null, extraOptionIds = [] } = selection ?? {};

  // هجرة الصيغة القديمة: خيار واحد optionId
  const legacyId = selection?.optionId ?? null;
  if (legacyId && !sizeOptionId && (!extraOptionIds || extraOptionIds.length === 0)) {
    const legacy = getOptionById(product, legacyId);
    if (legacy?.type === 'extra') extraOptionIds = [legacy.id];
    else if (legacy) sizeOptionId = legacy.id;
  }

  const sizeOpt = getOptionById(product, sizeOptionId);
  const validSizeId = sizeOpt?.type === 'size'
    ? sizeOpt.id
    : (getDefaultSizeOption(product)?.id ?? null);

  const seen = new Set();
  const validExtras = (Array.isArray(extraOptionIds) ? extraOptionIds : [])
    .filter((id) => {
      const opt = getOptionById(product, id);
      if (!opt || opt.type !== 'extra' || seen.has(id)) return false;
      seen.add(id);
      return true;
    })
    .sort();

  return { sizeOptionId: validSizeId, extraOptionIds: validExtras };
}

export function cartItemKey(productId, sizeOptionId, extraOptionIds = []) {
  const extras = [...extraOptionIds].sort().join('+');
  return [productId, sizeOptionId ?? '-', extras || '-'].join('__');
}

export function normalizeStoredItem(it) {
  if (!it || typeof it !== 'object') return null;
  if (typeof it.productId !== 'string') return null;
  if (!Number.isInteger(it.quantity) || it.quantity < 1) return null;
  const product = getProductById(it.productId);
  if (!product || !product.available) return null;
  const selection = normalizeSelection(product, it);
  return {
    productId: it.productId,
    quantity: Math.min(it.quantity, MAX_QUANTITY),
    ...selection,
  };
}

export function normalizeStoredItems(items) {
  if (!Array.isArray(items)) return [];
  const merged = new Map();
  for (const raw of items) {
    const item = normalizeStoredItem(raw);
    if (!item) continue;
    const key = cartItemKey(item.productId, item.sizeOptionId, item.extraOptionIds);
    const existing = merged.get(key);
    if (existing) {
      existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + item.quantity);
    } else {
      merged.set(key, { ...item });
    }
  }
  return [...merged.values()];
}

function keyOf(item) {
  return cartItemKey(item.productId, item.sizeOptionId, item.extraOptionIds);
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const product = getProductById(action.productId);
      if (!product || !product.available) return state;
      const selection = normalizeSelection(product, action.selection);
      const qty = Math.max(1, Math.min(MAX_QUANTITY, Math.floor(action.quantity) || 1));
      const key = cartItemKey(action.productId, selection.sizeOptionId, selection.extraOptionIds);
      const existing = state.items.find((it) => keyOf(it) === key);
      const items = existing
        ? state.items.map((it) => (keyOf(it) === key
          ? { ...it, quantity: Math.min(MAX_QUANTITY, it.quantity + qty) }
          : it))
        : [...state.items, { productId: action.productId, quantity: qty, ...selection }];
      return { items };
    }
    case 'INCREMENT':
      return {
        items: state.items.map((it) => (keyOf(it) === action.key
          ? { ...it, quantity: Math.min(MAX_QUANTITY, it.quantity + 1) }
          : it)),
      };
    case 'DECREMENT':
      return {
        items: state.items
          .map((it) => (keyOf(it) === action.key ? { ...it, quantity: it.quantity - 1 } : it))
          .filter((it) => it.quantity >= 1),
      };
    case 'REMOVE':
      return { items: state.items.filter((it) => keyOf(it) !== action.key) };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

export function detailedCartItems(items) {
  return items
    .map((it) => {
      const product = getProductById(it.productId);
      if (!product) return null;
      const sizeOption = getOptionById(product, it.sizeOptionId);
      const extraOptions = (it.extraOptionIds ?? [])
        .map((id) => getOptionById(product, id))
        .filter(Boolean);
      const unitPrice = getPriceWithOptions(product, it.sizeOptionId, it.extraOptionIds);
      return {
        key: keyOf(it),
        product,
        quantity: it.quantity,
        sizeOptionId: it.sizeOptionId ?? null,
        extraOptionIds: it.extraOptionIds ?? [],
        sizeOption,
        extraOptions,
        // توافق رجعي للعرض: option هو خيار الحجم
        option: sizeOption,
        unitPrice,
        lineTotal: unitPrice * it.quantity,
      };
    })
    .filter(Boolean);
}
