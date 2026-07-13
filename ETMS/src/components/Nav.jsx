import React from 'react'

const Nav = ({data, changeUser}) => {
  return (
    <div className='w-screen h-20 flex justify-between items-center px-4'>
        <div className='flex flex-col'>
            <h2 className='text-xl text-gray-200 font-semibold'>Hello,</h2>
            <h1 className='text-2xl text-white font-bold'>{data.name}👋</h1>
        </div>
        <button onClick={()=>{
          localStorage.removeItem('loggedInUser');
          changeUser(null)
        }} className='bg-red-700 text-white text-lg transition-all duration-200 hover:bg-red-900 rounded cursor-pointer py-2 px-3'>Logout</button>
    </div>
  )
}

export default Nav