import React from 'react'
import { useForm } from 'react-hook-form'


function AddTaskForm({addNewTask}) {
    const {register,handleSubmit,formState:{errors},reset}=useForm()
    const submit=(obj)=>{
        addNewTask(obj);
        reset();
    }
  return (
    <div className=' bg-cyan-100 p-4'>
        <div className='text-fuchsia-500 text-4xl p-2'>Add Tasks</div>
        <form onSubmit={handleSubmit(submit)} >
            <div>
            <input type='text'{...register("title",{required:true,minLength:3})} placeholder='title' className='border-2'></input>
            {errors.title?.type==='required' && <p className='text-red-500'>Required Title</p>}
            {errors.title?.type==='minLength' && <p className='text-red-500'>minimum length should be 3</p>}
            </div>
            <div className='p-2'>
                <select {...register("priority",{required:true})} className='border-2'>
                    <option value="">--Select Priority--</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>
                {errors.priority?.type==='required' && <p className='text-red-500'>please select the priority</p>}
            </div>
            <div className='p-2'>
            <button type='submit' className='cursor-pointer bg-blue-400 rounded-2xl p-2'>Add Task</button>
            </div>
        </form>
    </div>
  )
}

export default AddTaskForm