const BASE_URL = "http://127.0.0.1:5000";

async function apiRequest(endpoint, method = "GET", body = null, token = null) {
  const headers = {};

  if (body && !(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body
      ? body instanceof FormData
        ? body
        : JSON.stringify(body)
      : null,
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
}
