import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import MessageBanner from '../components/MessageBanner'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      await login(credentials)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="auth-layout">
      <form className="card" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <MessageBanner message={error} variant="error" />
        <input name="username" placeholder="Username" value={credentials.username} onChange={handleChange} required />
        <input name="password" placeholder="Password" type="password" value={credentials.password} onChange={handleChange} required />
        <button type="submit" disabled={isLoading}>{isLoading ? 'Logging in...' : 'Login'}</button>
        <p>
          Need an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </main>
  )
}

export default LoginPage
