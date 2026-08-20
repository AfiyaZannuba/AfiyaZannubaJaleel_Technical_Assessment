import { useEffect, useState } from 'react'
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from '../services/api'
import UserForm from './UserForm'

const UserList = ({ currentUser }) => {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formLoading, setFormLoading] = useState(false)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState(null)

  const fetchUsers = async (currentSearch = search, currentPage = page) => {
    setLoading(true)
    setError('')

    try {
      const data = await getUsers(currentSearch, currentPage)

      setUsers(data.users)
      setTotalPages(data.totalPages)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let cancelled = false

    const loadUsers = async () => {
      setLoading(true)
      setError('')

      try {
        const data = await getUsers(search, page)

        if (!cancelled) {
          setUsers(data.users)
          setTotalPages(data.totalPages)
        }
      } catch (error) {
        if (!cancelled) {
          setError(error.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadUsers()

    return () => {
      cancelled = true
    }
  }, [page])

  const handleSearch = (event) => {
    event.preventDefault()

    if (page === 1) {
      fetchUsers(search, 1)
    } else {
      setPage(1)
    }
  }

  const handleAdd = async (userData) => {
    setFormLoading(true)
    setError('')

    try {
      await createUser(userData)

      setShowForm(false)
      setEditingUser(null)

      await fetchUsers()
    } catch (error) {
      setError(error.message)
    } finally {
      setFormLoading(false)
    }
  }

  const handleUpdate = async (userData) => {
    setFormLoading(true)
    setError('')

    try {
      await updateUser(editingUser._id, userData)

      setShowForm(false)
      setEditingUser(null)

      await fetchUsers()
    } catch (error) {
      setError(error.message)
    } finally {
      setFormLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this user?'
    )

    if (!confirmed) {
      return
    }

    setLoading(true)
    setError('')

    try {
      await deleteUser(id)

      if (users.length === 1 && page > 1) {
        setPage((current) => current - 1)
      } else {
        await fetchUsers()
      }
    } catch (error) {
      setError(error.message)
      setLoading(false)
    }
  }

  const handleEdit = (user) => {
    setEditingUser(user)
    setShowForm(true)
  }

  const handleAddClick = () => {
    setEditingUser(null)
    setShowForm(true)
  }

  const handleCancelForm = () => {
    setShowForm(false)
    setEditingUser(null)
    setError('')
  }

  return (
    <div className="users-container">
      <header className="users-header">
        <div>
          <h1>User Management</h1>
          <p>Welcome, {currentUser?.name}</p>
        </div>
      </header>

      {showForm ? (
        <UserForm
          user={editingUser}
          onSubmit={editingUser ? handleUpdate : handleAdd}
          onCancel={handleCancelForm}
          loading={formLoading}
        />
      ) : (
        <>
          <div className="toolbar">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name or email"
              />

              <button type="submit">
                Search
              </button>
            </form>

            <button
              type="button"
              onClick={handleAddClick}
            >
              Add User
            </button>
          </div>

          {error && (
            <p className="error">
              {error}
            </p>
          )}

          {loading ? (
            <p>Loading users...</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="5">
                        No users found
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user._id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.status}</td>
                        <td>
                          {new Date(
                            user.createdAt
                          ).toLocaleDateString()}
                        </td>

                        <td>
                          <button
                            type="button"
                            onClick={() => handleEdit(user)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(user._id)
                            }
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          <div className="pagination">
            <button
              type="button"
              onClick={() =>
                setPage((current) => current - 1)
              }
              disabled={page === 1 || loading}
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              onClick={() =>
                setPage((current) => current + 1)
              }
              disabled={
                page === totalPages || loading
              }
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default UserList