import React from 'react'

function Dashboard({ tasks }) {

  const completedTasks = tasks.filter(task => task.completed).length

  const pendingTasks = tasks.filter(task => !task.completed).length

  return (
    <div className="dashboard">

      <div className="card">
        <h3>Total Tasks</h3>
        <h2>{tasks.length}</h2>
      </div>

      <div className="card">
        <h3>Completed</h3>
        <h2>{completedTasks}</h2>
      </div>

      <div className="card">
        <h3>Pending</h3>
        <h2>{pendingTasks}</h2>
      </div>

    </div>
  )
}

export default Dashboard