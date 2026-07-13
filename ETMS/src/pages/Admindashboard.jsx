import React, { useContext } from 'react'
import Nav from '../components/Nav'
import TaskCreation from '../components/Admin/TaskCreation'
import Tasksadminview from '../components/Admin/Tasksadminview'
import { authContextData } from '../context/Auth'
import TaskCard from '../components/employeedashboard/TaskCard'

const Admindashboard = ({ data, changeUser }) => {

  const employeeData = useContext(authContextData);

  return (
    <div className='w-screen h-screen bg-[#1c1c1c]'>
      <Nav data={data} changeUser={changeUser}/>
      <div className='flex h-[87%] w-full'>
        <TaskCreation />
        <div className='h-full flex gap-5 flex-col w-1/2 px-4 py-2 overflow-y-scroll text-white'>
          {
            employeeData.employees.map((em, idx)=>{
              return <Tasksadminview key={idx} data={em}/>
            })
          }
        </div>
      </div>
    </div>
  )
}

export default Admindashboard