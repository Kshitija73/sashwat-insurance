import api from './api';
import { PremiumCalculation } from '@/types';

interface CalculatePremiumRequest {
  age: number;
  coverageAmount: number;
  policyTerm: number;
  productType: string;
  smoker: boolean;
  gender: 'MALE' | 'FEMALE';
}

export const calculatorService = {
  calculatePremium: async (data: CalculatePremiumRequest): Promise<PremiumCalculation> => {
    const response = await api.post<PremiumCalculation>('/calculator/premium', data);
    return response.data;
  },
};
