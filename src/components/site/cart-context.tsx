import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { addLine, countItems, setQuantity, type CartLine } from "@/lib/order";

interface CartContextValue {
  lines: CartLine[];
  count: number;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  add: (productId: string, addOnIds: string[], quantity: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setOpen] = useState(false);

  const add = useCallback((productId: string, addOnIds: string[], quantity: number) => {
    setLines((prev) => addLine(prev, productId, addOnIds, quantity));
  }, []);
  const updateQuantity = useCallback((key: string, quantity: number) => {
    setLines((prev) => setQuantity(prev, key, quantity));
  }, []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, count: countItems(lines), isOpen, setOpen, add, updateQuantity, clear }),
    [lines, isOpen, add, updateQuantity, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart precisa estar dentro de CartProvider");
  return ctx;
}
