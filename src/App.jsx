import React from 'react'
import Header from './components/header/Header'
import InputTask from './components/inputTask/InputTask'
import TaskList from './components/taskList/TaskList'

export default function App() {
  return (
    <div className="d-flex justify-content-center align-items-center gap-2 flex-column">
      <Header/>
      <InputTask/>
      <TaskList/>
    </div>
  )
}
