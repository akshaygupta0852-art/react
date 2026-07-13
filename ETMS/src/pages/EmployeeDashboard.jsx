import React from 'react'
import Nav from '../components/Nav'
import Tasksview from '../components/employeedashboard/Tasksview'
import Tasklist from '../components/employeedashboard/Tasklist'

const EmployeeDashboard = ({data, changeUser}) => {
  return (
    <div className='w-screen h-screen bg-[#1c1c1c]'>
        <Nav data={data} changeUser={changeUser}/>
        <Tasksview data={data} />
        <Tasklist data={data} />
    </div>
  )
}

export default EmployeeDashboard