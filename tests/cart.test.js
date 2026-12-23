// اختبارات منطق السلة والأسعار والخيارات — Node المدمج (node --test)
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  cartReducer,
  cartItemKey,
  detailedCartItems,
  normalizeStoredItems,
} from '../src/context/cartLogic.js';
import { getProductBySlug, getPriceWithOptions } from '../src/data/products.js';
import { computeCheckoutTotals, isValidPromo } from '../src/utils/checkout.js';
import { formatPrice } from '../src/utils/formatPrice.js';

const hummus = getProductBySlug('hummus'); // 18، حجم كبير +6، خبز إضافي +3
const shawarma = getProductBySlug('shawarma-plate'); // غير متاح

test('سعر الحجم والإضافات يجمع معًا', () => {
  assert.equal(getPriceWithOptions(hummus, 'size-reg', []), 18);
  assert.equal(getPriceWithOptions(hummus, 'size-lg', []), 24);
  assert.equal(getPriceWithOptions(hummus, 'size-lg', ['extra-pita']), 27);
  assert.equal(getPriceWithOptions(hummus, 'size-reg', ['extra-pita']), 21);
});

test('إضافة عنصر بحجم وإضافة ثم دمج نفس الاختيار', () => {
  let state = { items: [] };
  const selection = { sizeOptionId: 'size-lg', extraOptionIds: ['extra-pita'] };
  state = cartReducer(state, { type: 'ADD', productId: hummus.id, quantity: 2, selection });
  state = cartReducer(state, { type: 'ADD', productId: hummus.id, quantity: 1, selection });
  assert.equal(state.items.length, 1);
  assert.equal(state.items[0].quantity, 3);
  const [detailed] = detailedCartItems(state.items);
  assert.equal(detailed.unitPrice, 27);
  assert.equal(detailed.lineTotal, 81);
  assert.equal(detailed.sizeOption.id, 'size-lg');
  assert.deepEqual(detailed.extraOptions.map((o) => o.id), ['extra-pita']);
});

test('اختيار مختلف ينشئ عنصرًا منفصلًا', () => {
  let state = { items: [] };
  state = cartReducer(state, {
    type: 'ADD', productId: hummus.id, quantity: 1,
    selection: { sizeOptionId: 'size-lg', extraOptionIds: [] },
  });
  state = cartReducer(state, {
    type: 'ADD', productId: hummus.id, quantity: 1,
    selection: { sizeOptionId: 'size-lg', extraOptionIds: ['extra-pita'] },
  });
  assert.equal(state.items.length, 2);
});

test('المنتج غير المتاح لا يُضاف', () => {
  const state = cartReducer({ items: [] }, {
    type: 'ADD', productId: shawarma.id, quantity: 1, selection: {},
  });
  assert.equal(state.items.length, 0);
});

test('زيادة ونقصان وحذف بالمفتاح، والنقصان تحت 1 يحذف', () => {
  let state = cartReducer({ items: [] }, {
    type: 'ADD', productId: hummus.id, quantity: 1, selection: {},
  });
  const key = cartItemKey(hummus.id, 'size-reg', []);
  state = cartReducer(state, { type: 'INCREMENT', key });
  assert.equal(state.items[0].quantity, 2);
  state = cartReducer(state, { type: 'DECREMENT', key });
  state = cartReducer(state, { type: 'DECREMENT', key });
  assert.equal(state.items.length, 0);
});

test('الكمية تُحدّ عند 99', () => {
  const state = cartReducer({ items: [] }, {
    type: 'ADD', productId: hummus.id, quantity: 500, selection: {},
  });
  assert.equal(state.items[0].quantity, 99);
});

test('هجرة التخزين القديم optionId: حجم وإضافة', () => {
  const items = normalizeStoredItems([
    { productId: hummus.id, quantity: 1, optionId: 'size-lg' },
    { productId: hummus.id, quantity: 2, optionId: 'extra-pita' },
    { productId: 'غير-موجود', quantity: 1, optionId: null },
    { productId: shawarma.id, quantity: 1, optionId: null },
    { productId: hummus.id, quantity: 0, optionId: null },
    'قمامة',
  ]);
  assert.equal(items.length, 2);
  const bySize = items.find((i) => i.sizeOptionId === 'size-lg');
  assert.deepEqual(bySize.extraOptionIds, []);
  const byExtra = items.find((i) => i.extraOptionIds.includes('extra-pita'));
  assert.equal(byExtra.sizeOptionId, 'size-reg'); // الحجم الافتراضي
  assert.equal(byExtra.quantity, 2);
});

test('خيارات غير صالحة تُتجاهل بأمان', () => {
  const items = normalizeStoredItems([
    {
      productId: hummus.id, quantity: 1,
      sizeOptionId: 'extra-pita', // إضافة في خانة الحجم
      extraOptionIds: ['size-lg', 'extra-pita', 'extra-pita', 'وهمي'],
    },
  ]);
  assert.equal(items[0].sizeOptionId, 'size-reg');
  assert.deepEqual(items[0].extraOptionIds, ['extra-pita']);
});

test('حساب الدفع: توصيل وخصم وعتبة المجاني', () => {
  assert.deepEqual(computeCheckoutTotals(50), {
    subtotal: 50, delivery: 15, discount: 0, total: 65,
  });
  assert.deepEqual(computeCheckoutTotals(100, { promoApplied: true }), {
    subtotal: 100, delivery: 0, discount: 10, total: 90,
  });
  assert.equal(computeCheckoutTotals(99, { promoApplied: true }).total, 99 + 15 - 10);
  assert.equal(isValidPromo(' loqma10 '), true);
  assert.equal(isValidPromo('LOQMA20'), false);
});

test('تنسيق السعر: أرقام غربية ورمز قبل الرقم في اللغتين', () => {
  assert.equal(formatPrice(18, 'ar'), '₪ 18');
  assert.equal(formatPrice(18, 'en'), '₪ 18');
});
