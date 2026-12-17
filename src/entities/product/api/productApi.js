import { API_URL, getJson } from '@/shared/api/client.js';

export async function fetchProducts(signal) {
  const data = await getJson(API_URL + '/products/category/mobile-accessories?select=id,title,description,price,thumbnail', signal);
  if (!Array.isArray(data.products)) throw new Error('Invalid API response');
  return data.products;
}
