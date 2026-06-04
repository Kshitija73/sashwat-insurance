import api from './api';
import { Lead } from '@/types';

interface CreateLeadRequest {
  name: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
}

export const leadService = {
  createLead: async (data: CreateLeadRequest): Promise<Lead> => {
    const response = await api.post<Lead>('/leads', data);
    return response.data;
  },

  sendQuoteRequest: async (data: any) => {
    const response = await api.post('/leads/quote-request', data);
    return response.data;
  },
};
