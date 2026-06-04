import api from './api';
import { Product } from '@/types';

export const productService = {
  getAllProducts: async (): Promise<Product[]> => {
    const response = await api.get<Product[]>('/products');
    return response.data;
  },

  getProductById: async (id: string): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },

  getProductsByType: async (type: string): Promise<Product[]> => {
    const response = await api.get<Product[]>(`/products/type/${type}`);
    return response.data;
  },
};
