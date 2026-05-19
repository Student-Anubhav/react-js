import { useState } from 'react'

import './App.css'

function App() {

  let [counter, setCounter] = useState(20)

  
  //let counter = 15;

  const addvalue = () => {
    // console.log("add value", Math.random())
    // counter = counter + 1
    // setCounter(counter)

    // " or "
    if (counter < 30){
    setCounter(counter + 1)
    }
  }

  const removevalue = () => {

    if(counter > 0){
    setCounter(counter - 1)
    }
    
      
    
  }
  

  return (
    <>
    <h1>my first react js project</h1>
    <p>count is : {counter}</p>

    {/* <button onClick={ () => {setCounter(counter =>  counter + 1)}}>add counts</button> */}

    <button onClick = {addvalue}>add value</button>
    <br />
    <br />
    <button onClick={removevalue}>remove value</button>
     
    </>
  )
}

export default App
