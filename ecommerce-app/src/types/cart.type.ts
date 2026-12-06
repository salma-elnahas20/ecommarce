import { BrandI } from "./brand.types";
import { CategoryI } from "./category.types";
import { SubcategoryI } from "./setCategories.types";

export interface CartProductI {
  subcategory: SubcategoryI[];
  _id: string;
  title: string;
  quantity: number;
  imageCover: string;
  category: CategoryI;
  brand: BrandI;
  ratingsAverage: number;
  id: string;
}

export interface CartItemI {
  count: number;
  _id: string;
  product: CartProductI;
  price: number;
}

export interface CartDetailsI {
  _id: string;
  cartOwner: string;
  products: CartItemI[];
  createdAt: string;
  updatedAt: string;
  totalCartPrice: number;
}

export interface CartDataI {
  status: string;
  message?: string;
  numOfCartItems: number;
  cartId: string;
  data: CartDetailsI;
}
