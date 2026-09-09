import type { OrderDTO } from "../models/order";

export function save(cart: OrderDTO) {
  const stringifiedCart = JSON.stringify(cart);
  localStorage.setItem("cart", stringifiedCart);
}

export function get(): OrderDTO {
  const cart = localStorage.getItem("cart") || '{"items": []}';
  return JSON.parse(cart);
}
