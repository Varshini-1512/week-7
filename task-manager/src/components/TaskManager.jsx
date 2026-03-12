import React,{ useState } from 'react'
import AddTaskForm from './AddTaskForm.jsx'
import TaskList from './TaskList.jsx'
function TaskManager() {
  let [tasks,setTasks]=useState([]);
  const addNewTask=(taskObj)=>{
    setTasks([...tasks,{...taskObj,complete:false}])
  }
  const deleteTask=(taskObj)=>{
    setTasks(tasks.filter(task=>task!=taskObj))
  }
  const toggleComplete=(taskObj)=>{
    setTasks(tasks.map(task=>task===taskObj?{...task,completed:!task.completed}:task))
  }
  const completedCount = tasks.filter(task => task.completed).length;
  return (
    <div>
        <AddTaskForm addNewTask={addNewTask}/>
        <p className='text-2xl '>Total Tasks:{tasks.length}</p>
        <p className='text-2xl'>Completed Tasks:{completedCount}</p>
        <p className='text-amber-700 text-3xl'>List of tasks</p>
        <TaskList tasks={tasks} deleteTask={deleteTask} toggleComplete={toggleComplete}/>
    </div>
  )
}

export default TaskManager