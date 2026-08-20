import { useState } from 'react'

function UserForm({ user, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    status: user?.status || 'Active',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const data = { ...form }

    if (user && !data.password) {
      delete data.password
    }

    onSubmit(data)
  }

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2>{user ? 'Edit User' : 'Add User'}</h2>

      <div className="form-group">
        <label htmlFor="name">Name</label>

        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="user-email">Email</label>

        <input
          id="user-email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="user-password">
          Password {user && '(leave blank to keep current)'}
        </label>

        <input
          id="user-password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required={!user}
        />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status</label>

        <select
          id="status"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading
            ? 'Saving...'
            : user
              ? 'Update User'
              : 'Add User'}
        </button>

        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default UserForm