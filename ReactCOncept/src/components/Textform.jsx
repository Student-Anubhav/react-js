import React from 'react'
import { useState } from 'react'

export default function Textform(props) {

  const handleUpclick =()=>{
    
    let newtext = text.toUpperCase();
    settext(newtext);
    props.showalert("converted to upper caase", "success ")

  }

  const handleLowclick =()=>{
    let ntext = text.toLowerCase();
    settext(ntext);
    props.showalert("converted to Lower caase", "success ")

  }

  const handleonchange = (event)=>{
    settext(event.target.value);
  }
  const handleClearclick = ()=>{
    let ntext = ''
    settext(ntext);
    props.showalert("all texthas been cleared", "success ")
  }


  const [text, settext] = useState("");

  return (
    <>
    <div className='container  mt-5 '>
    <h4 className='mb-5 text-center text-decoration-underline text-primary'>A basic Text Form</h4>
    <form>
    <div className="form-group">
    <label htmlFor="exampleInputEmail1">enter your text </label>
    <textarea className="form-control" rows="4" id="mybox" onChange={handleonchange} value={text}></textarea>
    <button type='button' className='btn btn-primary mt-3' onClick={handleUpclick}>to upper</button>
    <button type='button' className='btn btn-danger text-dark ms-4 mt-3 ' onClick={handleLowclick}> to lower</button>
    <button type='button' className='btn btn-secondary text-dark ms-4 mt-3' onClick={handleClearclick}> Clear</button>
    </div>
    </form>
    <div className='container mt-5'>
      <h5>Text Summary </h5>
      <p>{text.length} length and {text.split(' ').length}</p>
      <p> this text will take {0.08 * text.split(' ').length} minutes to read </p>

    </div>
    </div>
    </>
  )
}
