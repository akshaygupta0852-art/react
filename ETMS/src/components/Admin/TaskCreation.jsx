import React, { useContext, useState } from 'react'
import { authContextData } from '../../context/Auth';

const TaskCreation = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [assign, setAssign] = useState('');
    const [date, setDate] = useState('');
    const [priority, setPriority] = useState('');
    const [newTask, setNewTask] = useState({})

    const { employees } = useContext(authContextData);
    function submitHandler(e) {
        e.preventDefault();
        setNewTask({
            taskTitle : title,
            taskDescription : description,
            date : date,
            taskPriority : priority,
            isActive : true,
            isCompleted : false,
            isFailed : false
        })
        const employeeData = JSON.parse(localStorage.getItem('employees'));
        employeeData.forEach((element) => {
            if(assign == element.name){
                element.tasks.push(newTask)
            }
        });
        localStorage.setItem('employees', JSON.stringify(employeeData));
        // setAssign('');
        // setDate('');
        // setDescription('');
        // setTitle('');
        // setPriority('');
    }

    return (
        <div className='px-4 py-2 w-1/2'>
            <h2 className='text-white font-bold text-3xl'>Create Task</h2>
            <form onSubmit={(e) => { submitHandler(e) }} className='text-white'>
                <h3 className='mt-3 text-xl text-white'>Task title</h3>
                <input required value={title} onChange={(e) => { setTitle(e.target.value) }} className='py-1 px-2 border border-white rounded w-full' type='text' placeholder='New project' />
                <h3 className='mt-3 text-xl text-white'>Description</h3>
                <textarea required value={description} onChange={(e) => { setDescription(e.target.value) }} className='py-1 px-2 border border-white rounded w-full' cols='30' rows='5' placeholder='Make a UI of new project' />
                <h3 className='mt-3 text-xl text-white'>Date</h3>
                <input required value={date} onChange={(e) => { setDate(e.target.value) }} className='py-1 px-2 border border-white rounded w-full' type='date' />
                <h3 className='mt-3 text-xl text-white'>Assign to</h3>
                <select required value={assign} onChange={(e) => { setAssign(e.target.value) }} className='py-1 px-2 border border-white rounded w-full'>
                    <option value="" disabled>Select employee</option>

                    {employees.map((em, idx) => {
                        return <option key={idx} value={em.name} className='bg-[#1c1c1c]'>{em.name}</option>
                    })}
                </select>
                <h3 className='mt-3 text-xl text-white'>Priority</h3>
                <select required value={priority} onChange={(e) => { setPriority(e.target.value) }} className='py-1 px-2 border border-white rounded w-full'>
                    <option value='' disabled>Select your school/college</option>
                    <option value="Must done" className='bg-[#1c1c1c]'>Must done</option>
                    <option value="High" className='bg-[#1c1c1c]'>High</option>
                    <option value="Medium" className='bg-[#1c1c1c]'>Medium</option>
                    <option value="Low" className='bg-[#1c1c1c]'>Low</option>
                </select>
                <button className='mt-3 bg-white text-black text-xl transition-all duration-150 cursor-pointer w-full py-1 hover:bg-gray-300' type='submit'>Create task</button>
            </form>
        </div>
    )
}

export default TaskCreation