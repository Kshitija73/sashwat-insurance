import api from './api';
import { Claim } from '@/types';

interface CreateClaimRequest {
  policyId: string;
  claimAmount: number;
  claimType: string;
  description: string;
}

export const claimService = {
  getUserClaims: async (): Promise<Claim[]> => {
    const response = await api.get<Claim[]>('/claims/user');
    return response.data;
  },

  getClaimById: async (id: string): Promise<Claim> => {
    const response = await api.get<Claim>(`/claims/${id}`);
    return response.data;
  },

  createClaim: async (data: CreateClaimRequest): Promise<Claim> => {
    const response = await api.post<Claim>('/claims', data);
    return response.data;
  },

  uploadClaimDocument: async (claimId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post(`/claims/${claimId}/documents`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
