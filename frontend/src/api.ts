export async function api<T>(ruta: string, method = "GET", body?: unknown): Promise<T> {
  // 1. Lee el token guardado al iniciar sesión
  const token = sessionStorage.getItem("token");

  // 2. Llama a la API
  const res = await fetch(import.meta.env.VITE_API_URL + ruta, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();

  // 3. Si hubo error, avisa; si la sesión expiró, vuelve al login
  if (!res.ok) {
    if (res.status === 401 && token) { sessionStorage.clear(); location.reload(); }
    throw new Error(data.error.message);
  }
  return data as T;
}