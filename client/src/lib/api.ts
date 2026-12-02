import axios from 'axios';
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', headers: { 'Content-Type': 'application/json' } });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('supportflow_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) return error.response?.data?.message || 'Unable to complete the request. Please try again.';
  return 'Something went wrong. Please try again.';
}
