import React from 'react'
import { createContext } from 'react'

export const Themedatacontext = createContext();

const themecontext = (props) => {
  return (
    <div>
        <Themedatacontext.Provider value={'akshay'}>
        {props.children}
        </Themedatacontext.Provider>
    </div>
  )
}

export default themecontext