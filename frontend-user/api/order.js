import request from '../utils/request.js';

export function createOrder(data) {
  return request.post('/order', data);
}

export function getOrderList(status) {
  return request.get('/order', { status });
}

export function getOrderDetail(id) {
  return request.get(`/order/${id}`);
}

export function cancelOrder(id) {
  return request.put(`/order/${id}/cancel`);
}

export function completeOrder(id) {
  return request.put(`/order/${id}/complete`);
}

export function payOrder(id) {
  return request.put(`/order/${id}/pay`);
}
