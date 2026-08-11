// src/api/api.js
// Chhota fetch wrapper — sab API calls isi ke through jaate hain.
// Isse har jagah try/catch aur JSON parsing dubara nahi likhni padti.

const BASE_URL = "http://localhost:3001";

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  };

  let response;
  try {
    response = await fetch(url, config);
  } catch (networkError) {
    // Server band hai ya network issue hai
    throw new Error("Network error — server tak pohanch nahi hui. Kya json-server chal raha hai?");
  }

  if (!response.ok) {
    // json-server error aane par bhi kabhi kabhi JSON body deta hai, kabhi nahi
    let message = `Request failed with status ${response.status}`;
    try {
      const errorBody = await response.json();
      if (errorBody?.message) message = errorBody.message;
    } catch {
      // body JSON nahi tha, default message hi rehne do
    }
    throw new Error(message);
  }

  // DELETE requests aksar empty body dete hain
  if (response.status === 204) return null;

  return response.json();
}

export const api = {
  get: (endpoint) => request(endpoint, { method: "GET" }),
  post: (endpoint, body) =>
    request(endpoint, { method: "POST", body: JSON.stringify(body) }),
  put: (endpoint, body) =>
    request(endpoint, { method: "PUT", body: JSON.stringify(body) }),
  delete: (endpoint) => request(endpoint, { method: "DELETE" }),
};
