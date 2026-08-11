
// Shared fetch wrapper — sab teammates isi ko use karein API calls ke liye.
// json-server mock backend http://localhost:3001 par chal raha hota hai.

const BASE_URL = "http://localhost:3001";

/**
 * Generic request helper. Throws an Error with a readable message on
 * any non-2xx response so callers can catch() it and show <Alert type="error" />.
 */
async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const errorBody = await response.json();
      message = errorBody.message || message;
    } catch {
      // response body wasn't JSON, ignore
    }
    throw new Error(message);
  }

  // DELETE often returns no body
  if (response.status === 204) return null;

  return response.json();
}

export const api = {
  get: (path) => request(path, { method: "GET" }),
  post: (path, body) => request(path, { method: "POST", body: JSON.stringify(body) }),
  put: (path, body) => request(path, { method: "PUT", body: JSON.stringify(body) }),
  patch: (path, body) => request(path, { method: "PATCH", body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: "DELETE" }),
};
