export async function api<T>(path: string, method = 'GET', body?: object): Promise<T> {
  const token = localStorage.getItem('token');

  const response = await fetch(`/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message ?? 'Não foi possível conectar ao servidor');
  }

  return data;
}
