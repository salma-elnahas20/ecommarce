
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductI } from "@/types/products.types";

interface ProductState {
  products: ProductI[];
}

const initialState: ProductState = {
  products: [],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<ProductI[]>) => {
      state.products = action.payload;
    },
  },
});

export const { setProducts } = productSlice.actions;

export default productSlice.reducer;
