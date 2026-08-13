/**
 * Shared API utility.
 * Wraps the native fetch() call, adds JSON headers, and normalizes errors
 * so every page in the app handles loading/error states the same way.
 */

export const API_BASE_URL = 'http://192.168.18.12:5000/api'

class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`

  let response
  try {
    response = await fetch(url, {
      credentials: 'include',
      headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
      },
      ...options,
    })
  } catch {
    // json-server not running, no internet, CORS issue, etc.
    throw new ApiError(
      'Could not reach the server. Please check your connection and make sure the API is running.',
      0
    )
  }

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`
    try {
      const errorBody = await response.json()
      if (errorBody && errorBody.message) message = errorBody.message
    } catch {
      // response had no JSON body, keep default message
    }
    throw new ApiError(message, response.status)
  }

  // DELETE requests on json-server return an empty body
  if (response.status === 204) return null

  return response.json()
}

export const api = {
  get: (path) => request(path, { method: 'GET' }),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
  patch: (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: 'DELETE' }),
}

export { ApiError }
