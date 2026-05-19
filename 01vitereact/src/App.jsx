import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Anu from './anu.jsx'



function App() {
  const name = "Rajat Gupta"        // it is an eveluted expression 

  return (
    <div>
      

      <h1> so hello Guys !</h1>
      <p> my name is {name}</p>

      <Anu />

   
    </div>
       
    
  )
}

export default App
