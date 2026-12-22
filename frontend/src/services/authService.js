// ============================================================
// Auth Service (DEMO / MOCK MODE)
// Future Django REST Framework endpoints:
//   POST /api/auth/login/
//   POST /api/auth/register/
//   POST /api/auth/logout/
//   POST /api/auth/password-reset/
//
// SECURITY NOTE: Demo mode NEVER stores passwords in localStorage
// and does NOT simulate cryptographic security. Real password
// hashing and HttpOnly session/JWT tokens belong in Django.
// ============================================================

import { apiRequest, mockDelay, USE_MOCK_DATA } from './api';

export async function loginStudent({ identifier, password }) {
  if (!USE_MOCK_DATA) {
    return apiRequest('/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ username: identifier, password }),
    });
  }

  await mockDelay(320);
  // Return non-sensitive display metadata only (never include password)
  const cleanIdentifier = String(identifier || '').trim();
  const inferredName = cleanIdentifier.includes('@')
    ? cleanIdentifier.split('@')[0].replace(/[._-]/g, ' ')
    : cleanIdentifier;

  return {
    mode: 'demo',
    user: {
      identifier: cleanIdentifier,
      displayName: inferredName
        .split(' ')
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
    },
  };
}

export async function registerStudent(payload) {
  // Never pass confirmPassword or persist raw passwords locally
  if (!USE_MOCK_DATA) {
    return apiRequest('/auth/register/', {
      method: 'POST',
      body: JSON.stringify({
        full_name: payload.fullName,
        username: payload.username,
        email: payload.email,
        password: payload.password,
        college: payload.college,
        degree: payload.degree,
        branch: payload.branch,
        graduation_year: Number(payload.graduationYear),
      }),
    });
  }

  await mockDelay(380);
  return {
    mode: 'demo',
    message: 'Demo registration validated. No password was stored in your browser.',
    profileSeed: {
      fullName: payload.fullName.trim(),
      username: payload.username.trim(),
      email: payload.email.trim(),
      college: payload.college.trim(),
      degree: payload.degree.trim(),
      branch: payload.branch.trim(),
      graduationYear: String(payload.graduationYear).trim(),
    },
  };
}

export async function requestPasswordReset(email) {
  if (!USE_MOCK_DATA) {
    return apiRequest('/auth/password-reset/', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  await mockDelay(280);
  return {
    mode: 'demo',
    message: `Demo preview: once Django email SMTP is configured, a reset link will be sent to ${email}.`,
  };
}

export async function logoutStudent() {
  if (!USE_MOCK_DATA) {
    return apiRequest('/auth/logout/', { method: 'POST' });
  }
  await mockDelay(120);
  return { ok: true };
}
