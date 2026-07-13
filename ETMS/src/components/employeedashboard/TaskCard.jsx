import React from 'react'

const TaskCard = ({data, idx}) => {
    return (
        <div key={idx} className='h-full w-1/4 rounded-2xl p-3 bg-red-500 shrink-0 grow-0 text-white relative overflow-auto'>
            <div className='h-[70%] mt-7  overflow-auto'>
                <h3 className='text-3xl font-extrabold'>{data.taskTitle}</h3>
                <p className='text-lg mt-5 font-bold'>{data.taskDescription} </p>
            </div>
            <div className='absolute bottom-0 flex justify-between px-3 py-2 left-0 w-full'>
                <button className='cursor-pointer text-lg font-bold text-white bg-green-600 py-2 px-4 transition-all duration-200 hover:bg-green-700 rounded-m'>Mark as done</button>
                <button className='cursor-pointer text-lg font-bold text-white bg-red-800 py-2 px-4 transition-all duration-200 hover:bg-red-900 rounded-m'>Failed to do</button>
            </div>
            <div className='absolute top-0 left-0 w-full flex items-center justify-between px-3 py-2'>
                <span className='text-lg font-bold bg-amber-500 px-2 py-0.5 rounded-full'>{data.taskPriority}</span>
                <span className='text-lg font-bold'>{data.date}</span>
            </div>
        </div>
    )
}

export default TaskCard