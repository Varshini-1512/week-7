import React from 'react'

function TaskItem({task,deleteTask,toggleComplete}) {
  const deleteOnClick=(obj)=>{
    deleteTask(obj)
  }
  return (
    <div className='bg-amber-200 inline-block rounded-2xl p-4 m-2'>
      <p className='text-2xl'>{task.title}</p>
      <p>{task.priority}</p>
      <button className={`${task.completed ? "bg-green-400": "bg-blue-400"} rounded-2xl p-1 cursor-pointer m-2`} onClick={()=>toggleComplete(task)}>
        {task.completed ? "Task Completed" : "Mark Complete"}
      </button>
      <br></br>
      <button className='bg-blue-400 rounded-2xl p-1 cursor-pointer mb-2' onClick={()=>deleteOnClick(task)}>delete</button>
    </div>
  )
}

export default TaskItem