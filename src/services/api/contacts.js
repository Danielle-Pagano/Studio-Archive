const API_BASE_URL = 'http://127.0.0.1:8000';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = 'Request failed.';

    try {
      const errorPayload = await response.json();
      message = errorPayload.detail ?? message;
    } catch {
      // Keep the fallback message if the response body is not JSON.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function listContacts() {
  return request('/api/contacts');
}

export function getContact(contactId) {
  return request(`/api/contacts/${contactId}`);
}

export function createContact(payload) {
  return request('/api/contacts', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateContact(contactId, payload) {
  return request(`/api/contacts/${contactId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteContact(contactId) {
  return request(`/api/contacts/${contactId}`, {
    method: 'DELETE',
  });
}
