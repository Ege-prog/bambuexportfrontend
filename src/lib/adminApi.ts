export function clearAuth(): void {
  localStorage.removeItem('bambu_admin_token');
  localStorage.removeItem('bambu_admin_refresh');
  localStorage.removeItem('bambu_admin_info');
}

export async function adminFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const token = localStorage.getItem('bambu_admin_token');

  const buildHeaders = (t: string | null): Record<string, string> => ({
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
    ...(t ? { Authorization: `Bearer ${t}` } : {}),
  });

  let res = await fetch(path, { ...options, headers: buildHeaders(token) });

  if (res.status !== 401) return res;

  // Try token refresh
  const refreshToken = localStorage.getItem('bambu_admin_refresh');
  if (!refreshToken) {
    clearAuth();
    window.location.href = '/admin';
    throw new Error('Unauthorized');
  }

  const refreshRes = await fetch('/api/admin/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });

  if (!refreshRes.ok) {
    clearAuth();
    window.location.href = '/admin';
    throw new Error('Session expired');
  }

  const { accessToken: newToken } = await refreshRes.json();
  localStorage.setItem('bambu_admin_token', newToken);
  res = await fetch(path, { ...options, headers: buildHeaders(newToken) });
  return res;
}
