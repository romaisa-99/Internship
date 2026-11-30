
import { useState, useEffect } from 'react'
import './App.css'

import NavBar from './components/NavBar'
import Dashboard from './components/Dashboard'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Footer from './components/Footer'

function App() {

  const [tasks, setTasks] = useState([])

  const addTask = (newTask) => {
    const taskObject = {
      id: Date.now(),
      title: newTask,
      completed: false,
      date: new Date().toLocaleDateString()

    }

    setTasks([...tasks, taskObject])
  }

  const completeTask = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }

      return task
    })

    setTasks(updatedTasks)
  }

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id)

    setTasks(updatedTasks)
  }

  const clearTasks = () => {
  const confirmDelete = window.confirm('Are you sure you want to delete all tasks?')

  if (confirmDelete) {
    setTasks([])
  }
}

  return (
    <div className="app">

      <NavBar />

      <Dashboard tasks={tasks} />

      <TaskForm addTask={addTask} />

      <TaskList
        tasks={tasks}
        completeTask={completeTask}
         clearTasks={clearTasks}
      />

      <Footer />

    </div>
  )
}

export default App
