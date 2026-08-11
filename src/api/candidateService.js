// src/api/candidateService.js
// Candidate ke liye specific API calls — api.js ke upar ek thin layer.
// Pages sirf ye functions call karenge, seedha fetch kabhi nahi.

import { api } from "./api";

export const candidateService = {
  getAll: () => api.get("/candidates"),

  getById: (id) => api.get(`/candidates/${id}`),

  create: (candidateData) => api.post("/candidates", candidateData),

  update: (id, candidateData) => api.put(`/candidates/${id}`, candidateData),

  remove: (id) => api.delete(`/candidates/${id}`),
};
