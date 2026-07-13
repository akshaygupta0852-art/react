import React from 'react'
import TaskCard from './TaskCard'

const Tasklist = ({data}) => {
    return (
        <div className='h-[55%] w-full flex-nowrap overflow-auto py-2 flex gap-5 items-center px-4'>
            {data.tasks.map((e, idx)=>{
                return <TaskCard data={e} key={idx} idx={idx} />
            })}
        </div>
    )
}

export default Tasklist