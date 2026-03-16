import { baseApi } from '../baseApi';
import { z } from 'zod';

export const LoginResponseSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.string(),
    email: z.string().email(),
    name: z.string(),
  }),
});

export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export const authApi = {
  login: async (credentials: any): Promise<LoginResponse> => {
    const response = await baseApi.post('/auth/login', credentials);
    // Parse using Zod to ensure type safety 
    return LoginResponseSchema.parse(response.data);
  },
  
  register: async (userData: any) => {
    const response = await baseApi.post('/auth/register', userData);
    return response.data;
  },
};
