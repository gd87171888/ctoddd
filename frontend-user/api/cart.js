import request from '../utils/request.js';

export function getCartList() {
  return request.get('/cart');
}

export function addToCart(data) {
  return request.post('/cart', data);
}

export function updateCartQuantity(id, quantity) {
  return request.put(`/cart/${id}/quantity`, { quantity });
}

export function toggleCartItem(id) {
  return request.put(`/cart/${id}/toggle`);
}

export function deleteCartItem(id) {
  return request.delete(`/cart/${id}`);
}

export function clearSelectedCart() {
  return request.delete('/cart');
}
