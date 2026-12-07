import axios from 'axios'
import { env } from '@/config/env'

// Shared HTTP client for the backend. Add auth/refresh-token interceptors here.
export const apiClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
})
