import React from 'react'

const Divtask = (props) => {
    return (
        <div key={props.key} className='h-60 shrink-0 text-black overflow-y-scroll w-60 rounded-2xl p-3 border-2 bg-white'>
            <div className='w-full flex justify-between'><span className='text-xl font-bold'>{props.head}</span> <button type='button' className='bg-transparent text-black' onClick={props.fnx}>X</button></div>
            <p>{props.note}</p>
        </div>
    )
}

export default Divtask