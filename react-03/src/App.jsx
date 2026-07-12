import React, { useState } from 'react'
import Divtask from './Divtask';

const App = () => {
  const [task, setTask] = useState([])
  const [head, setHead] = useState('');
  const [details, setDetails] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    const copytask = [...task];
    copytask.push({ head, details });
    setTask(copytask);
    setDetails('');
    setHead('');
  }
  const onHeadChange = (e) => {
    setHead(e.target.value)
  }
  const onDetailsChange = (e) => {
    setDetails(e.target.value)
  }
  const deleteTask = (idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }

  return (
    <div className='h-screen bg-black text-white'>
      <form onSubmit={(e) => { submitHandler(e) }} className='flex flex-col gap-4 p-10'>
        <input onChange={(e) => {
          onHeadChange(e);
        }} type='text' value={head} placeholder='Enter Notes Heading' className='px-5 py-2 border-2 rounded border-gray-400' />
        <textarea value={details} onChange={(e) => {
          onDetailsChange(e);
        }} placeholder='Enter Details' className='px-5 py-2 border-2 rounded border-gray-400 resize-none'></textarea>
        <button className='p-5 cursor-pointer bg-white text-black' type='submit'>Add notes</button>
      </form>
      <h1 className='text-2xl ml-10 font-black'>Recent notes</h1>
      <div className='p-10 flex gap-5 flex-wrap'>
        {task.map((t, idx)=>{
          return <Divtask fnx={(idx)=>{deleteTask(idx)}} key={idx} head={t.head} note={t.details}/>
        })}
      </div>
    </div>
  )
}

export default App