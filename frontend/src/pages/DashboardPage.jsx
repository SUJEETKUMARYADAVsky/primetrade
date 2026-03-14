import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { apiRequest } from '../api/client'
import MessageBanner from '../components/MessageBanner'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { useAuth } from '../context/AuthContext'

function DashboardPage() {
  const navigate = useNavigate()
  const { accessToken, clearAuth, user } = useAuth()

  const [tasks, setTasks] = useState([])
  const [selectedTask, setSelectedTask] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const fetchTasks = async () => {
    setIsLoading(true)
    setError('')

    try {
      const response = await apiRequest('/tasks/', {}, accessToken)
      setTasks(response.results || response.data?.results || [])
    } catch (err) {
      if (err.status === 401) {
        clearAuth()
        navigate('/login')
        return
      }
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const handleUpsert = async (payload) => {
    setError('')
    setMessage('')

    try {
      if (selectedTask) {
        await apiRequest(`/tasks/${selectedTask.id}/`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        }, accessToken)
        setMessage('Task updated successfully.')
      } else {
        await apiRequest('/tasks/', {
          method: 'POST',
          body: JSON.stringify(payload),
        }, accessToken)
        setMessage('Task created successfully.')
      }

      setSelectedTask(null)
      fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (taskId) => {
    setError('')
    setMessage('')

    try {
      await apiRequest(`/tasks/${taskId}/`, { method: 'DELETE' }, accessToken)
      setMessage('Task deleted successfully.')
      if (selectedTask?.id === taskId) {
        setSelectedTask(null)
      }
      fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleLogout = () => {
    clearAuth()
    navigate('/login')
  }

  return (
    <main className="dashboard-layout">
      <header>
        <div>
          <h2>Dashboard</h2>
          <p>
            Logged in as {user?.username} ({user?.role})
          </p>
        </div>
        <button type="button" onClick={handleLogout}>Logout</button>
      </header>

      <MessageBanner message={error} variant="error" />
      <MessageBanner message={message} variant="success" />

      <div className="dashboard-grid">
        <TaskForm onSubmit={handleUpsert} selectedTask={selectedTask} isLoading={isLoading} />
        <TaskList tasks={tasks} onEdit={setSelectedTask} onDelete={handleDelete} isLoading={isLoading} />
      </div>
    </main>
  )
}

export default DashboardPage
