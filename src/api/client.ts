import axios from 'axios'
import { store } from '../app/store'
import type { ApiError } from '../types/common'

const resolvedBaseUrl = (import.meta.env.VITE_API_BASE_URL as string) || 'http://localhost:5181'
const api = axios.create({
  baseURL: resolvedBaseUrl,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const state = store.getState()
  const token = state.auth.token
  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized: ApiError = {
      message: error?.response?.data?.message ?? error.message ?? 'Unknown error',
      status: error?.response?.status,
    }
    return Promise.reject(normalized)
  },
)

export default api


