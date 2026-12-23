// src/context/CartContext.jsx
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { products } from '../data/products';
import {
  cartReducer,
  detailedCartItems,
  normalizeStoredItems,
} from './cartLogic';

const STORAGE_KEY = 'loqma:cart';
const CartContext = createContext(null);

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw);
    // normalizeStoredItems يهاجر الصيغة القديمة { optionId } ويتجاهل غير الصالح
    return { items: normalizeStoredItems(parsed?.items) };
  } catch {
    return { items: [] };
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.items }));
    } catch { /* ignore */ }
  }, [state.items]);

  const detailedItems = useMemo(() => detailedCartItems(state.items), [state.items]);
  const totalQuantity = useMemo(
    () => detailedItems.reduce((s, it) => s + it.quantity, 0),
    [detailedItems],
  );
  const totalPrice = useMemo(
    () => detailedItems.reduce((s, it) => s + it.lineTotal, 0),
    [detailedItems],
  );

  const value = useMemo(
    () => ({
      items: detailedItems,
      rawItems: state.items,
      totalQuantity,
      totalPrice,
      // selection: { sizeOptionId, extraOptionIds }
      addItem: (productId, quantity = 1, selection = {}) =>
        dispatch({ type: 'ADD', productId, quantity, selection }),
      increment: (key) => dispatch({ type: 'INCREMENT', key }),
      decrement: (key) => dispatch({ type: 'DECREMENT', key }),
      removeItem: (key) => dispatch({ type: 'REMOVE', key }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
      productsCount: products.length,
      availableProductsCount: products.filter((p) => p.available).length,
    }),
    [detailedItems, state.items, totalQuantity, totalPrice],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
