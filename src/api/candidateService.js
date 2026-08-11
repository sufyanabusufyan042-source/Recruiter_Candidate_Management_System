import { api } from "./api.js";

// Sab candidate-related API calls yahan centralize hain.
// API Contract (fixed): GET/POST /candidates, GET/PUT/DELETE /candidates/:id

export const candidateService = {
  getAll: () => api.get("/candidates"),
  getById: (id) => api.get(`/candidates/${id}`),
  create: (candidate) => api.post("/candidates", candidate),
  update: (id, candidate) => api.put(`/candidates/${id}`, candidate),
  remove: (id) => api.delete(`/candidates/${id}`),
};
