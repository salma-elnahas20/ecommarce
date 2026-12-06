export const CART_EVENT = "cart:updated";

export function notifyCartChange() {
  window.dispatchEvent(new Event(CART_EVENT));
}
