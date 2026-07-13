import React from 'react'

const Tasksview = ({data}) => {
    return (
        <div className='flex gap-10 px-4 py-7'>
            <div className='h-35 flex flex-col justify-center rounded-2xl text-white w-1/3 bg-red-600 px-3'>
                <h3 className='font-bold text-4xl'>{data.taskCount.active}</h3>
                <h2 className='text-3xl font-semibold'>Active task</h2>
            </div>
            <div className='h-35 flex flex-col justify-center rounded-2xl text-white w-1/3 bg-green-500 px-3'>
                <h3 className='font-bold text-4xl'>{data.taskCount.completed}</h3>
                <h2 className='text-3xl font-semibold'>Compeleted task</h2>
            </div>
            <div className='h-35 flex flex-col justify-center rounded-2xl text-white w-1/3 bg-yellow-500 px-3'>
                <h3 className='font-bold text-4xl'>{data.taskCount.failed}</h3>
                <h2 className='text-3xl font-semibold'>Failed task</h2>
            </div>
        </div>
    )
}

export default Tasksview