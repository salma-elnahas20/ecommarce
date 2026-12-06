
"use client";

import { Toaster } from "sonner";
import { Provider } from "react-redux";
import { store } from "@/redux/store";

import AuthProvider from "@/context/AuthContext";
import CartProvider from "@/context/cartContext";
import WishlistProvider from "./wishlist-provider";

export default function ProviderComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            {children}
            <Toaster position="top-center" richColors />
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </Provider>
  );
}
