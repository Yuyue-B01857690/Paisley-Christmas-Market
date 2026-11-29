import { useState } from 'react'
import './AdminDashboard.css'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://paisley-christmas-market.onrender.com/api'

function Logintest({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.message || 'Login failed. Please check your details.')
      }

      if (!data.token) {
        throw new Error('The server response did not include a login token.')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user || {}))

      // Notify App.jsx to render the Admin Dashboard.
      if (typeof onLogin === 'function') {
        onLogin(data.user || { email: email.trim(), name: 'Administrator', role: 'admin' })
      }
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-card">
      <div className="admin-login-heading">
        <p>PAISLEY CHRISTMAS MARKETS</p>
        <h1>Administrator Login</h1>
        <span>Sign in to manage the Christmas market.</span>
      </div>

      <form onSubmit={handleSubmit} className="admin-login-form">
        <label htmlFor="admin-email">Email</label>
        <input
          id="admin-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter administrator email"
          autoComplete="username"
          required
        />

        <label htmlFor="admin-password">Password</label>
        <input
          id="admin-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
          autoComplete="current-password"
          required
        />

        {error && <p className="admin-login-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </div>
  )
}

export default Logintest