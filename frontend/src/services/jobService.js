// ============================================================
// Job & Internship Service (DEMO / MOCK MODE)
// Future Django REST Framework endpoints:
//   GET /api/jobs/
//   GET /api/jobs/:id/
// ============================================================

import { OPPORTUNITIES } from '../data/mockData';
import { apiRequest, mockDelay, USE_MOCK_DATA } from './api';

export async function fetchOpportunities(params = {}) {
  if (!USE_MOCK_DATA) {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/jobs/${query ? `?${query}` : ''}`);
  }

  await mockDelay(180);
  return [...OPPORTUNITIES];
}

export async function fetchOpportunityById(id) {
  if (!USE_MOCK_DATA) {
    return apiRequest(`/jobs/${id}/`);
  }

  await mockDelay(140);
  return OPPORTUNITIES.find((item) => item.id === id) || null;
}
