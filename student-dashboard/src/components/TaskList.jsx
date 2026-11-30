
import { useState } from 'react'

function TaskList({ tasks, completeTask, deleteTask, clearTasks }) {

  const [filter, setFilter] = useState('all')

  return (
    <div className="task-list">

      <h2>Status: </h2>
      <div className="filter-buttons">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('pending')}>Pending</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
        <button onClick={clearTasks}>Clear All Tasks</button>
      </div>

      {tasks.map((task) => {

        if (filter === 'pending' && task.completed) {
          return null
        }

        if (filter === 'completed' && !task.completed) {
          return null
        }

        return (
          <div className="task-item" key={task.id}>

            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => completeTask(task.id)}
            />

            <span>{task.title}</span>
            <small>{task.date}</small>

            <button onClick={() => deleteTask(task.id)}> Delete </button>

          </div>
        )
      })}

    </div>
  )
}

export default TaskList
