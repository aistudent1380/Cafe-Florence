import { useCallback, useEffect, useMemo, useState } from 'react';
import { CURATED_COMBOS, type ResolvedCombo } from '../data/combos';
import {
  buildItemCartKey,
  calculateCustomizationExtra,
  formatCustomizationSummary,
  type DrinkCustomization,
} from '../data/customizations';
import { MENU_ITEMS, type MenuItem } from '../data/menuItems';

const CART_STORAGE_KEY = 'florence_order_cart';

interface StoredCartEntry {
  cartKey: string;
  id: string;
  kind?: 'item' | 'combo';
  quantity: number;
  customization?: DrinkCustomization;
}

export interface CartItemEntry {
  kind: 'item';
  cartKey: string;
  item: MenuItem;
  quantity: number;
  unitPrice: number;
  customization?: DrinkCustomization;
  customizationSummary: string;
}

export interface CartComboEntry {
  kind: 'combo';
  cartKey: string;
  combo: ResolvedCombo;
  quantity: number;
  unitPrice: number;
}

export type CartEntry = CartItemEntry | CartComboEntry;

function loadInitialCart(): StoredCartEntry[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is Record<string, unknown> =>
          typeof entry?.id === 'string' &&
          typeof entry?.quantity === 'number' &&
          entry.quantity > 0
      )
      .map((entry) => {
        const id = entry.id as string;
        const kind = entry.kind === 'combo' ? 'combo' : 'item';
        const customization =
          kind === 'item' && entry.customization && typeof entry.customization === 'object'
            ? (entry.customization as DrinkCustomization)
            : undefined;
        const cartKey =
          typeof entry.cartKey === 'string'
            ? entry.cartKey
            : kind === 'combo'
              ? `combo::${id}`
              : buildItemCartKey(id, customization);

        return {
          cartKey,
          id,
          kind,
          quantity: entry.quantity as number,
          customization,
        };
      });
  } catch {
    return [];
  }
}

export function useOrderCart() {
  const [entries, setEntries] = useState<StoredCartEntry[]>(loadInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [entries]);

  const cartItems = useMemo<CartEntry[]>(() => {
    return entries
      .map((entry): CartEntry | null => {
        if (entry.kind === 'combo') {
          const combo = CURATED_COMBOS.find((c) => c.id === entry.id);
          if (!combo) return null;
          return {
            kind: 'combo',
            cartKey: entry.cartKey,
            combo,
            quantity: entry.quantity,
            unitPrice: combo.comboPrice,
          };
        }

        const found = MENU_ITEMS.find((m) => m.id === entry.id);
        if (!found) return null;
        const extra = calculateCustomizationExtra(entry.customization);
        return {
          kind: 'item',
          cartKey: entry.cartKey,
          item: found,
          quantity: entry.quantity,
          unitPrice: found.price + extra,
          customization: entry.customization,
          customizationSummary: formatCustomizationSummary(entry.customization),
        };
      })
      .filter((entry): entry is CartEntry => entry !== null);
  }, [entries]);

  const totalCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0),
    [cartItems]
  );

  const getItemQuantity = useCallback(
    (id: string) =>
      entries
        .filter((e) => e.kind !== 'combo' && e.id === id)
        .reduce((sum, e) => sum + e.quantity, 0),
    [entries]
  );

  const getCartKeyQuantity = useCallback(
    (cartKey: string) => entries.find((e) => e.cartKey === cartKey)?.quantity ?? 0,
    [entries]
  );

  const getComboQuantity = useCallback(
    (comboId: string) =>
      entries.find((e) => e.kind === 'combo' && e.id === comboId)?.quantity ?? 0,
    [entries]
  );

  const addItem = useCallback(
    (item: MenuItem, amount = 1, customization?: DrinkCustomization) => {
      if (!item.isAvailable) return;
      const cartKey = buildItemCartKey(item.id, customization);
      const cleanCustom = cartKey === item.id ? undefined : customization;

      setEntries((prev) => {
        const existing = prev.find((e) => e.cartKey === cartKey);
        if (existing) {
          return prev.map((e) =>
            e.cartKey === cartKey ? { ...e, quantity: e.quantity + amount } : e
          );
        }
        return [
          ...prev,
          {
            cartKey,
            id: item.id,
            kind: 'item',
            quantity: amount,
            customization: cleanCustom,
          },
        ];
      });
    },
    []
  );

  const addCombo = useCallback((combo: ResolvedCombo, amount = 1) => {
    const cartKey = `combo::${combo.id}`;
    setEntries((prev) => {
      const existing = prev.find((e) => e.cartKey === cartKey);
      if (existing) {
        return prev.map((e) =>
          e.cartKey === cartKey ? { ...e, quantity: e.quantity + amount } : e
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: combo.id,
          kind: 'combo',
          quantity: amount,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((keyOrId: string, delta: number) => {
    setEntries((prev) => {
      const exactIndex = prev.findIndex((e) => e.cartKey === keyOrId);
      if (exactIndex !== -1) {
        return prev
          .map((e, idx) =>
            idx === exactIndex ? { ...e, quantity: e.quantity + delta } : e
          )
          .filter((e) => e.quantity > 0);
      }

      // Fallback when quick controls on ProductCard pass a plain item.id
      const matchingIndices = prev
        .map((e, idx) => (e.kind !== 'combo' && e.id === keyOrId ? idx : -1))
        .filter((idx) => idx !== -1);
      if (matchingIndices.length === 0) return prev;
      const targetIndex = matchingIndices[matchingIndices.length - 1];

      return prev
        .map((e, idx) =>
          idx === targetIndex ? { ...e, quantity: e.quantity + delta } : e
        )
        .filter((e) => e.quantity > 0);
    });
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    setEntries((prev) => prev.filter((e) => e.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setEntries([]);
  }, []);

  return {
    cartItems,
    totalCount,
    totalPrice,
    getItemQuantity,
    getCartKeyQuantity,
    getComboQuantity,
    addItem,
    addCombo,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
