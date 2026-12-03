
const API_URL = import.meta.env.VITE_API_URL;

async function api(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));

    const error = new Error(
      data.message || `Error HTTP ${response.status}`
    );

    error.status = response.status;
    error.field = data.field;

    throw error;
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export default api;
