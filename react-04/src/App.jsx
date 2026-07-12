import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Notfound from './pages/Notfound'
import Men from './pages/Men'
import Kids from './pages/kids'
import Women from './pages/Women'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
        {/* nested routes */}
        <Route path='/product' element={<Product />}>
          <Route path='men' element={<Men/>} />
          <Route path='women' element={<Women/>} />
          <Route path='kid' element={<Kids/>} />
        </Route>
        <Route path='*' element={<Notfound/>} />
        {/* dynamic routing */}
        <Route path='/product/:id' element={<Product />} />
      </Routes>
    </div>
  )
}

export default App