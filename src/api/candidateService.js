import { api } from './api'

/**
 * All candidate-related API calls live here.
 * Every page (Dashboard, List, Details, Add, Edit) should import
 * from this file instead of calling api.* directly, so the
 * endpoints stay in one place.
 */
export const candidateService = {
  getAll: () => api.get('/candidates'),

  getById: (id) => api.get(`/candidates/${id}`),

  create: (candidate) => api.post('/candidates', candidate),

  update: (id, candidate) => api.put(`/candidates/${id}`, candidate),

  remove: (id) => api.delete(`/candidates/${id}`),
}
