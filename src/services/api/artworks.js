const API_BASE_URL = 'http://127.0.0.1:8000';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.detail ?? 'Request failed.');
  }

  return data;
}

export async function listArtworks() {
  return request('/api/artworks');
}

export async function createArtwork(payload) {
  return request('/api/artworks', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getArtwork(artworkId) {
  return request(`/api/artworks/${artworkId}`);
}

export async function updateArtwork(artworkId, payload) {
  return request(`/api/artworks/${artworkId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteArtwork(artworkId) {
  return request(`/api/artworks/${artworkId}`, {
    method: 'DELETE',
  });
}

export async function generateInventoryId({ year, excludeArtworkId }) {
  return request('/api/artworks/generate-inventory-id', {
    method: 'POST',
    body: JSON.stringify({
      year,
      excludeArtworkId: excludeArtworkId ?? null,
    }),
  });
}
