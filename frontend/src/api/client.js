const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function fetchTracks() {
  const response = await fetch(`${API_BASE}/tracks`);
  if (!response.ok) {
    throw new Error(`Failed to load tracks (${response.status})`);
  }
  const data = await response.json();
  return data.tracks || [];
}

export async function searchCurriculum(query) {
  const params = new URLSearchParams({ q: query });
  const response = await fetch(`${API_BASE}/search?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Search failed (${response.status})`);
  }
  const data = await response.json();
  return data.results || [];
}

export async function submitInquiry(payload) {
  const response = await fetch(`${API_BASE}/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'Submission failed');
    error.fields = data.fields || {};
    throw error;
  }
  return data;
}

export async function fetchAdminMe() {
  const response = await fetch(`${API_BASE}/admin/me`, {
    credentials: 'include',
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'Not authenticated');
    error.status = response.status;
    throw error;
  }
  return data;
}

export async function adminLogin(email, password) {
  const response = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'Sign in failed');
    error.status = response.status;
    throw error;
  }
  return data;
}

export async function adminLogout() {
  await fetch(`${API_BASE}/admin/logout`, {
    method: 'POST',
    credentials: 'include',
  });
}

export async function fetchAdminInquiries({ status = 'all', q = '' } = {}) {
  const params = new URLSearchParams();
  if (status && status !== 'all') params.set('status', status);
  if (q.trim()) params.set('q', q.trim());

  const query = params.toString() ? `?${params.toString()}` : '';
  const response = await fetch(`${API_BASE}/admin/inquiries${query}`, {
    credentials: 'include',
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'Failed to load enquiries');
    error.status = response.status;
    throw error;
  }
  return data;
}

export async function updateAdminInquiry(id, payload) {
  const response = await fetch(`${API_BASE}/admin/inquiries/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Failed to update enquiry');
  }
  return data;
}

export async function deleteAdminInquiry(id) {
  const response = await fetch(`${API_BASE}/admin/inquiries/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Failed to delete enquiry');
  }
  return data;
}

export function getAdminExportUrl({ status = 'all', q = '' } = {}) {
  const params = new URLSearchParams();
  if (status && status !== 'all') params.set('status', status);
  if (q.trim()) params.set('q', q.trim());
  const query = params.toString() ? `?${params.toString()}` : '';
  return `${API_BASE}/admin/inquiries/export${query}`;
}
