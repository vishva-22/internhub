// ============================================================
// Saved Jobs & Applications Service (DEMO / MOCK MODE)
// Future Django REST Framework endpoints:
//   GET    /api/saved-jobs/
//   POST   /api/saved-jobs/
//   DELETE /api/saved-jobs/:opportunityId/
//   GET    /api/applications/
//   POST   /api/applications/
//   PATCH  /api/applications/:id/
// ============================================================

import { apiRequest, mockDelay, USE_MOCK_DATA } from './api';

export async function toggleSavedJob(opportunityId, currentlySaved) {
  if (!USE_MOCK_DATA) {
    return apiRequest(
      currentlySaved ? `/saved-jobs/${opportunityId}/` : '/saved-jobs/',
      {
        method: currentlySaved ? 'DELETE' : 'POST',
        body: currentlySaved ? undefined : JSON.stringify({ opportunity_id: opportunityId }),
      }
    );
  }
  await mockDelay(80);
  return { opportunityId, saved: !currentlySaved };
}

export async function createApplication(opportunityId, note = '') {
  if (!USE_MOCK_DATA) {
    return apiRequest('/applications/', {
      method: 'POST',
      body: JSON.stringify({ opportunity_id: opportunityId, note }),
    });
  }
  await mockDelay(150);
  const today = new Date().toISOString().slice(0, 10);
  return {
    id: `app-${Date.now()}`,
    opportunityId,
    status: 'Applied',
    appliedAt: today,
    note: note.trim(),
    history: [
      {
        status: 'Applied',
        date: today,
        note: note.trim() || 'Application recorded in INTERNHUB.',
      },
    ],
  };
}

export async function updateApplicationRecord(applicationId, patch) {
  if (!USE_MOCK_DATA) {
    return apiRequest(`/applications/${applicationId}/`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
  }
  await mockDelay(100);
  return { id: applicationId, ...patch };
}
