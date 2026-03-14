import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import MessageBanner from '../components/MessageBanner'
import { useAuth } from '../context/AuthContext'

function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      await register(formData)
      setSuccess('Registration successful. Please log in.')
      setTimeout(() => navigate('/login'), 900)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="auth-layout">
      <form className="card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <MessageBanner message={error} variant="error" />
        <MessageBanner message={success} variant="success" />
        <input name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
        <input name="email" placeholder="Email" type="email" value={formData.email} onChange={handleChange} required />
        <input name="first_name" placeholder="First name" value={formData.first_name} onChange={handleChange} />
        <input name="last_name" placeholder="Last name" value={formData.last_name} onChange={handleChange} />
        <input name="password" placeholder="Password" type="password" value={formData.password} onChange={handleChange} required />
        <button type="submit" disabled={isLoading}>{isLoading ? 'Please wait...' : 'Register'}</button>
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </main>
  )
}

export default RegisterPage
