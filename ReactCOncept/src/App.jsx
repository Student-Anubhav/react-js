import { useState } from 'react'

import Navbar from './components/Navbar'
import './App.css'
import Textform from './components/Textform'
import About from './components/About'
import Alert from './components/Alert'

function App() {
  const [mode, setmode] = useState('bg-light');

  const [alert, setalert] = useState(null);

  const showalert = (message , type)=>{
    setalert({
      msg : message,
      type : type
    })
    setTimeout(()=>{
      setalert(null)
    },1500)
  }

  const toggle = ()=> {
    if(mode === 'bg-light'){
      setmode('bg-dark');
      document.body.style.backgroundColor ='grey'
      showalert("background has been darked","success");

    }
    else{
      setmode('bg-light');
      document.body.style.backgroundColor ='white'
      showalert("background has been light", "success");
    }
  }
  

  return (
    <>
      
    <Navbar title = "RAG" button = "search" mode={mode} toggle={toggle}/> 
    <Alert alert={alert}/>
    <div className='container'>
      <Textform  showalert = {showalert}/>
      {/* <About/> */}
    </div>
    
    </>
  )
}

export default App
