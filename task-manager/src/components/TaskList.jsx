import React from 'react'
import TaskItem from './TaskItem.jsx'

function TaskList({tasks,deleteTask,toggleComplete}) {
  return (
    <div>
      {
        tasks.map(task=><TaskItem task={task} deleteTask={deleteTask} toggleComplete={toggleComplete}/>)
      }
    </div>
  )
}

export default TaskList