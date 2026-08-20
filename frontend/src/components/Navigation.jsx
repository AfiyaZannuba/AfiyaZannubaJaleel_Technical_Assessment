import { Link } from 'react-router-dom'

const Navigation = ({ onLogout }) => {
  return (
    <nav className="main-nav">
      <Link to="/users">
        User Management
      </Link>

      <Link to="/fibonacci">
        Fibonacci Challenge
      </Link>

      <button
        type="button"
        onClick={onLogout}
      >
        Logout
      </button>
    </nav>
  )
}

export default Navigation