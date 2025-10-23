import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para requisições
api.interceptors.request.use(
  (config) => {
    // Adicionar token de autenticação se existir
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor para respostas
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado ou inválido
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Serviços de usuários
export const userService = {
  // Criar usuário
  create: async (userData) => {
    const response = await api.post('/api/usuarios', userData)
    return response.data
  },

  // Login
  login: async (credentials) => {
    const response = await api.post('/api/usuarios/login', credentials)
    return response.data
  },

  // Listar usuários
  list: async () => {
    const response = await api.get('/api/usuarios')
    return response.data
  },

  // Buscar usuário por ID
  getById: async (id) => {
    const response = await api.get(`/api/usuarios/${id}`)
    return response.data
  },

  // Atualizar usuário
  update: async (id, userData) => {
    const response = await api.put(`/api/usuarios/${id}`, userData)
    return response.data
  },

  // Excluir usuário (soft delete)
  delete: async (id) => {
    const response = await api.delete(`/api/usuarios/${id}`)
    return response.data
  },

  // Restaurar usuário
  restore: async (id) => {
    const response = await api.patch(`/api/usuarios/${id}/restore`)
    return response.data
  }
}

export default api