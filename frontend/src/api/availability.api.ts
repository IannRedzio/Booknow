import api from './axios';
import type { ApiResponse, AvailabilityResponse } from '../types';

export const availabilityApi = {
  getSlots: async (
    date: string,
    serviceId: string,
    userId: string
  ): Promise<ApiResponse<AvailabilityResponse>> => {
    const response = await api.get<ApiResponse<AvailabilityResponse>>('/availability', {
      params: {
        date,
        service_id: serviceId,
        user_id: userId,
      },
    });
    return response.data;
  },
};
