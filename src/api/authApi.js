/**
 * Auth API calls.
 * Kept separate from api.js on purpose so this file never conflicts
 * with teammates' changes to the candidates API wrapper.
 *
 * Backend: Node/Express + Mongoose, JWT stored in an HTTP-only cookie.
 * That's why every request below sets `credentials: 'include'` -
 * without it, the browser won't send/receive the auth cookie and
 * every request will look "logged out" even after a successful login.
 */

export const AUTH_BASE_URL = 'http://192.168.18.12:5000/api/auth'

class AuthApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'AuthApiError'
    this.status = status
  }
}

async function authRequest(path, options = {}) {
  const url = `${AUTH_BASE_URL}${path}`

  let response
  try {
    response = await fetch(url, {
      credentials: 'include',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    })
  } catch {
    // backend not running, no internet, CORS misconfig, etc.
    throw new AuthApiError(
      'Could not reach the server. Please check your connection and make sure the API is running.',
      0
    )
  }

  let body = null
  try {
    body = await response.json()
  } catch {
    // some responses (e.g. logout) may have no JSON body
  }

  if (!response.ok) {
    const message = (body && body.message) || `Request failed with status ${response.status}`
    throw new AuthApiError(message, response.status)
  }

  return body
}

/**
 * NOTE: field names below (name, email, password) are a standard
 * assumption. If the backend expects different field names
 * (e.g. fullName instead of name), this is the ONLY place to change it.
 */
export const authApi = {
  register: ({ name, email, password }) =>
    authRequest('/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),

  login: ({ email, password }) =>
    authRequest('/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  logout: () => authRequest('/logout', { method: 'POST' }),

  getMe: () => authRequest('/me', { method: 'GET' }),
}

export { AuthApiError }
