const API_URL = 'http://localhost:5000/api'

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token')

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
      ...options.headers,
    },
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}

export const loginUser = async (email, password) => {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password,
    }),
  })
}

export const getUsers = async (search = '', page = 1) => {
  const params = new URLSearchParams({
    page: page.toString(),
  })

  if (search) {
    params.append('search', search)
  }

  return request(`/users?${params.toString()}`)
}

export const createUser = async (userData) => {
  return request('/users', {
    method: 'POST',
    body: JSON.stringify(userData),
  })
}

export const updateUser = async (id, userData) => {
  return request(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  })
}

export const deleteUser = async (id) => {
  return request(`/users/${id}`, {
    method: 'DELETE',
  })
}