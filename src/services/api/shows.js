const API_BASE_URL = 'http://127.0.0.1:8000';

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers ?? {}),
      },
      ...options,
    });
  } catch (error) {
    console.error('Shows API network error', {
      path,
      baseUrl: API_BASE_URL,
      error,
    });
    throw new Error(
      `Unable to reach the Studio Archive API at ${API_BASE_URL}. Make sure the backend server is running.`,
    );
  }

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    console.error('Shows API request failed', {
      path,
      status: response.status,
      data,
    });
    throw new Error(data?.detail ?? 'Request failed.');
  }

  return data;
}

export async function listShows() {
  return request('/api/shows');
}

export async function getShow(showId) {
  return request(`/api/shows/${showId}`);
}

export async function createShow(payload) {
  return request('/api/shows', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateShow(showId, payload) {
  return request(`/api/shows/${showId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteShow(showId) {
  return request(`/api/shows/${showId}`, {
    method: 'DELETE',
  });
}
