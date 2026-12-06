"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import {
  addProductToWishlist,
  getLoggedUserWishlist,
  removeProductFromWishlist,
} from "@/actions/wishlist.actions";

type WishlistContextType = {
  ids: string[];
  toggleWishlist: (productId: string) => Promise<void>;
};

const WishlistContext = createContext<WishlistContextType>({
  ids: [],
  toggleWishlist: async () => {},
});

export function useWishlist() {
  return useContext(WishlistContext);
}

export default function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    async function loadWishlist() {
      if (status !== "authenticated") {
        setIds([]);
        return;
      }
      const products = await getLoggedUserWishlist();
      setIds(products.map((product) => product._id));
    }

    loadWishlist();
  }, [status]);

  const toggleWishlist = useCallback(
    async (productId: string) => {
      if (status !== "authenticated") {
        toast.error("Please login first to use your wishlist");
        return;
      }

      const isInWishlist = ids.includes(productId);

      setIds((current) =>
        isInWishlist ? current.filter((id) => id !== productId) : [...current, productId]
      );

      const ok = isInWishlist
        ? await removeProductFromWishlist(productId)
        : await addProductToWishlist(productId);

      if (!ok) {
        setIds((current) =>
          isInWishlist ? [...current, productId] : current.filter((id) => id !== productId)
        );
        toast.error("Something went wrong, try again");
        return;
      }

      toast.success(isInWishlist ? "Removed from wishlist" : "Added to wishlist");
    },
    [ids, status]
  );

  return (
    <WishlistContext.Provider value={{ ids, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}
