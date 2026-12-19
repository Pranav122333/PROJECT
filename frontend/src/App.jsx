import { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const loadTasks = () => {
    fetch('/api/tasks/')
      .then((res) => res.json())
      .then((data) => setTasks(data))
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const addTask = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    fetch('/api/tasks/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        description,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        setTitle('')
        setDescription('')
        loadTasks()
      })
  }

    const toggleTask = async (task) => {
    const res = await fetch(`/api/tasks/${task.id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_completed: !task.is_completed }),
    })
    console.log('PATCH status:', res.status)
    if (!res.ok) {
      console.error('PATCH failed:', await res.text())
      return
    }
    loadTasks()
  }

  const deleteTask = (id) => {
    fetch(`/api/tasks/${id}/`, {
      method: 'DELETE',
    }).then(() => loadTasks())
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>To-Do List</h1>

      <form onSubmit={addTask}>
        <div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title..."
          />
        </div>
        <div style={{ marginTop: '8px' }}>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)..."
            rows={2}
            cols={30}
          />
        </div>
        <button type="submit" style={{ marginTop: '8px' }}>
          Add
        </button>
      </form>

      <ul style={{ marginTop: '20px', listStyle: 'none', paddingLeft: 0 }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ margin: '12px 0' }}>
            <input
              type="checkbox"
              checked={task.is_completed}
              onChange={() => toggleTask(task)}
            />
            <span
              style={{
                textDecoration: task.is_completed ? 'line-through' : 'none',
                marginLeft: '8px',
                fontWeight: 'bold',
              }}
            >
              {task.title}
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: '8px' }}
            >
              Delete
            </button>
            {task.description && (
              <div style={{ marginLeft: '24px', color: '#555', fontSize: '0.9em' }}>
                {task.description}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App