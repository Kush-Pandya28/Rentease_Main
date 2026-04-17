import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  tenure: number;
  pricePerMonth: number;
  deposit: number;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateTenure: (productId: string, tenure: number, newPrice: number) => void;
  clearCart: () => void;
  totalMonthly: number;
  totalDeposit: number;
  itemCount: number;
  appliedCoupon: string | null;
  discount: number;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const COUPONS: Record<string, { percent: number; maxDiscount: number; minOrder: number }> = {
  WELCOME30: { percent: 30, maxDiscount: 500, minOrder: 500 },
  SUMMER20: { percent: 20, maxDiscount: 300, minOrder: 400 },
  REFER10: { percent: 10, maxDiscount: 200, minOrder: 300 },
};

const CartContext = createContext<CartContextType>({} as CartContextType);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem("rentease_cart") || "[]"); } catch { return []; }
  });
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  useEffect(() => { localStorage.setItem("rentease_cart", JSON.stringify(items)); }, [items]);

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.productId === item.productId);
      if (exists) return prev.map((i) => i.productId === item.productId ? { ...i, tenure: item.tenure, pricePerMonth: item.pricePerMonth } : i);
      return [...prev, item];
    });
  };

  const removeItem = (productId: string) => setItems((prev) => prev.filter((i) => i.productId !== productId));

  const updateTenure = (productId: string, tenure: number, newPrice: number) => {
    setItems((prev) => prev.map((i) => i.productId === productId ? { ...i, tenure, pricePerMonth: newPrice } : i));
  };

  const clearCart = () => { setItems([]); setAppliedCoupon(null); };

  const totalMonthly = items.reduce((sum, i) => sum + i.pricePerMonth, 0);
  const totalDeposit = items.reduce((sum, i) => sum + i.deposit, 0);

  const discount = appliedCoupon && COUPONS[appliedCoupon]
    ? Math.min(totalMonthly * COUPONS[appliedCoupon].percent / 100, COUPONS[appliedCoupon].maxDiscount)
    : 0;

  const applyCoupon = (code: string): boolean => {
    const upper = code.toUpperCase();
    const coupon = COUPONS[upper];
    if (coupon && totalMonthly >= coupon.minOrder) { setAppliedCoupon(upper); return true; }
    return false;
  };

  const removeCoupon = () => setAppliedCoupon(null);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateTenure, clearCart, totalMonthly, totalDeposit, itemCount: items.length, appliedCoupon, discount, applyCoupon, removeCoupon }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
