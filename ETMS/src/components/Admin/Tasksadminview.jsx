import React from 'react'

const Tasksadminview = ({data}) => {
    return (
        <div className='w-full h-1/5 bg-red-600 cursor-pointer rounded-2xl'>
            <div className='grid grid-cols-2 gap-3 w-full justify-between p-3 text-xl font'>
                <span className='text-xl font-bold'>{data.name}</span>
                <span className='text-xl font-bold text-right'>Active tasks : {data.taskCount.active}</span>
                <span className='text-xl font-bold'>Completed tasks : {data.taskCount.completed}</span>
                <span className='text-xl font-bold text-right'>Failed tasks : {data.taskCount.failed}</span>
            </div>
        </div>
    )
}

export default Tasksadminview