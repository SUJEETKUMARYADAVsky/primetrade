function TaskList({ tasks, onEdit, onDelete, isLoading }) {
  return (
    <section className="card">
      <h3>Your Tasks</h3>
      {isLoading && <p>Loading tasks...</p>}
      {!isLoading && tasks.length === 0 && <p>No tasks yet.</p>}
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id}>
            <div>
              <strong>{task.title}</strong>
              <p>{task.description || 'No description'}</p>
              <small>
                Status: {task.status} | Owner: {task.owner}
              </small>
            </div>
            <div className="actions">
              <button type="button" onClick={() => onEdit(task)}>
                Edit
              </button>
              <button type="button" onClick={() => onDelete(task.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TaskList
