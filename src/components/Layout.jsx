import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './Layout.css'

function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="app-layout">
      <header className="topbar">
        <div>
          <h1 className="app-title">CareOps Platform</h1>
          <p className="subtitle">B2B Healthcare Operations Dashboard</p>
        </div>
        <div className="topbar-actions">
          <span className="user-email">{user?.email}</span>
          <button className="btn btn-outline" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>
      <nav className="nav-tabs">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/analytics">Analytics</NavLink>
        <NavLink to="/patients">Patient Details</NavLink>
      </nav>
      <main className="page-shell">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
