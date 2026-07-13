import React, { useContext, useEffect, useState } from 'react'
import Login from './pages/Login'
import EmployeeDashboard from './pages/EmployeeDashboard'
import Admindashboard from './pages/Admindashboard'
import { authContextData } from './context/Auth'
import { setLocalStorage } from './utils/Localstorage'

const App = () => {
  const [user, setUser] = useState(null);
  const authData = useContext(authContextData);
  const loggedInData = JSON.parse(localStorage.getItem('loggedInData'))
  useEffect(() => {
    if (authData) {
      const loggedinUser = JSON.parse(localStorage.getItem('loggedInUser'));
      if (loggedinUser) {
        setUser(loggedinUser.role)
      }
    }
  }, [authData])


  const handleLogin = (email, password) => {
    if (email == authData.admin.email && password == authData.admin.password) {
      const admin = authData.admin;
      setUser('admin')
      localStorage.setItem('loggedInData', JSON.stringify(admin));
      localStorage.setItem('loggedInUser', JSON.stringify({ role: "admin" }));
    } else if (authData) {
      const employee = authData.employees.find((e) => email == e.email && e.password == password);
      if (employee) {
        setUser('employee')
        localStorage.setItem('loggedInUser', JSON.stringify({ role: "employee" }));
        localStorage.setItem('loggedInData', JSON.stringify(employee));
      }
    }
    else {
      alert('Invalid credentials')
    }
  };

  return (
    <div>
      {!user ? <Login fnx={handleLogin} /> : ''}
      {user == 'admin' ? <Admindashboard changeUser={setUser} data={loggedInData} /> : (user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInData} /> : '')}
    </div>
  )
}

export default App