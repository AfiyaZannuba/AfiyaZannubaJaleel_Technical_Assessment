import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import UserList from './components/UserList'
import Fibonacci from './pages/Algorithm'
import Navigation from './components/Navigation'
import './App.css'

const App = () => {
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')

    if (storedUser && token) {
      return JSON.parse(storedUser)
    }

    return null
  })

  const handleLogin = (user) => {
    setCurrentUser(user)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setCurrentUser(null)
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          currentUser ? (
            <Navigate to="/users" replace />
          ) : (
            <Login onLogin={handleLogin} />
          )
        }
      />

      <Route
        path="/users"
        element={
          currentUser ? (
            <>
              <Navigation onLogout={handleLogout} />
              <UserList currentUser={currentUser} />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/fibonacci"
        element={
          currentUser ? (
            <>
              <Navigation onLogout={handleLogout} />
              <Fibonacci />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="*"
        element={
          <Navigate
            to={currentUser ? '/users' : '/login'}
            replace
          />
        }
      />
    </Routes>
  )
}

export default App