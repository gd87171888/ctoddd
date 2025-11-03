import request from '../utils/request.js';

export function getProductList(params) {
  return request.get('/product', params);
}

export function getProductDetail(id) {
  return request.get(`/product/${id}`);
}

export function getRecommendedProducts(limit = 10) {
  return request.get('/product/recommended', { limit });
}

export function searchProducts(keyword) {
  return request.get('/product', { keyword });
}
