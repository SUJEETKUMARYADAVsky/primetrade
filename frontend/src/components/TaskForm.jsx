import { useEffect, useState } from 'react'

const initialState = {
  title: '',
  description: '',
  status: 'todo',
}

function TaskForm({ onSubmit, selectedTask, isLoading }) {
  const [formData, setFormData] = useState(initialState)

  useEffect(() => {
    if (selectedTask) {
      setFormData({
        title: selectedTask.title,
        description: selectedTask.description || '',
        status: selectedTask.status,
      })
      return
    }

    setFormData(initialState)
  }, [selectedTask])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onSubmit(formData)
    if (!selectedTask) {
      setFormData(initialState)
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{selectedTask ? 'Edit Task' : 'Create Task'}</h3>

      <label>
        Title
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Add task title"
          required
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add details"
          rows={3}
        />
      </label>

      <label>
        Status
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </label>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Saving...' : selectedTask ? 'Update Task' : 'Create Task'}
      </button>
    </form>
  )
}

export default TaskForm
