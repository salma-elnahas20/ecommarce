export interface OrderItemI {
  count: number;
  _id: string;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
    id: string;
  };
}

export interface OrderI {
  _id: string;
  id: number;
  shippingAddress?: {
    details: string;
    phone: string;
    city: string;
  };
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  cartItems: OrderItemI[];
}
