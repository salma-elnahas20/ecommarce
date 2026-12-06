"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getLoggedUserCart } from "@/actions/cart.actions";
import { CART_EVENT } from "@/lib/cart-events";
import { useAuth } from "./AuthContext";

type CartContextType = {
  cartCount: number;
  refreshCart: () => Promise<void>;
};

const CartContext = createContext<CartContextType>({
  cartCount: 0,
  refreshCart: async () => {},
});

export function useCart() {
  return useContext(CartContext);
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [cartCount, setCartCount] = useState(0);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCartCount(0);
      return;
    }
    try {
      const cart = await getLoggedUserCart();
      setCartCount(cart.numOfCartItems);
    } catch (error) {
      console.log(error);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
    window.addEventListener(CART_EVENT, refreshCart);
    return () => window.removeEventListener(CART_EVENT, refreshCart);
  }, [refreshCart]);

  return (
    <CartContext.Provider value={{ cartCount, refreshCart }}>{children}</CartContext.Provider>
  );
}
