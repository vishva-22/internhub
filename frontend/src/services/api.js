// ============================================================
// Centralized Fetch API Client
// Reads VITE_API_BASE_URL and VITE_USE_MOCK_DATA from .env.local
// Designed to connect cleanly to Django REST Framework later.
// ============================================================

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

export const USE_MOCK_DATA =
  String(import.meta.env.VITE_USE_MOCK_DATA ?? 'true').toLowerCase() !== 'false';

/**
 * Helper for real HTTP requests once the Django backend is running.
 * Never hardcode API keys or secrets here.
 */
export async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL.replace(/\/$/, '')}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
    // Include credentials if using HttpOnly cookies with Django session/JWT auth
    credentials: options.credentials || 'include',
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const errorData = await response.json();
      message = errorData.detail || errorData.message || message;
    } catch {
      // Response body was not JSON
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

// Small simulated delay so loading states feel realistic in demo mode
export function mockDelay(ms = 220) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
