import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {

// use navigate funcion

  const navigate = useNavigate();
  return (
    <div className='nav'>
      <h2>Akshay</h2>
      <div>
        <button onClick={() => {
          navigate(-1);
        }}>back</button>
        <button onClick={() => {
          navigate(+1);
        }}>next</button>
      </div>
      <div>
        <Link to='/'>Home</Link>
        <Link to='/product'>Products</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
      </div>
    </div>
  )
}

export default Navbar