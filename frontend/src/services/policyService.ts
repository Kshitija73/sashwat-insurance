import api from './api';
import { Policy } from '@/types';

export const policyService = {
  getUserPolicies: async (): Promise<Policy[]> => {
    const response = await api.get<Policy[]>('/policies/user');
    return response.data;
  },

  getPolicyById: async (id: string): Promise<Policy> => {
    const response = await api.get<Policy>(`/policies/${id}`);
    return response.data;
  },

  downloadPolicyDocument: async (policyId: string) => {
    const response = await api.get(`/policies/${policyId}/document`, {
      responseType: 'blob',
    });
    return response.data;
  },
};
