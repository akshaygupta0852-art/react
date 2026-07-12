import React from 'react'
import { useContext } from 'react'
import { Themedatacontext } from './context/themecontext'

const App = () => {
  const data = useContext(Themedatacontext);
  console.log(data);
  
  return (
    <div>
      {data}
    </div>
  )
}

export default App