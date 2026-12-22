// ============================================================
// Student Profile Service (DEMO / MOCK MODE)
// Future Django REST Framework endpoints:
//   GET   /api/profile/
//   PATCH /api/profile/
// ============================================================

import { apiRequest, mockDelay, USE_MOCK_DATA } from './api';

export async function saveStudentProfile(profile) {
  if (!USE_MOCK_DATA) {
    return apiRequest('/profile/', {
      method: 'PATCH',
      body: JSON.stringify(profile),
    });
  }
  await mockDelay(120);
  return profile;
}
