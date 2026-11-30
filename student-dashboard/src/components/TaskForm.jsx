
import { useState } from 'react'

function TaskForm({ addTask }) {

  const [task, setTask] = useState('')

  const handleAddTask = () => {

    if (task.trim() === '') {
      alert('Please enter a task!')
      return
    }

    addTask(task)
    setTask('')
  }

  return (
    <div className="task-section">

      <h2>Add a New Task</h2>

      <div className="task-input">

        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={handleAddTask}>
          Add New Task
        </button>

      </div>

    </div>
  )
}

export default TaskForm
