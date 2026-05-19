import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from 'react'


// isi mai hi function likh sakte ho 
function Myapp(){
  return(
    <div>
      <h1 className="bg-danger">its very danger</h1>
    </div>
  )
}


// function ko as a object treat karta hai react behind the seen but direct object doge to ye nhi samjhta hai react 
// const reactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit google'
// }

// you can do this direct object create karne ki jagah
const createelement = (
  <a href='https://google.com' target='_blank'>visit the link</a>
)

// or you can also do this to creste object 

const anotherelement = "My name is anubhav gupta"
const newElement = React.createElement(
    'a',
    {href: 'https://google.com',target: '_blank' },
    'click me to visit google',

    //(if name === true)    // is type se kuch nhi kar sakte ho because it is an eveluted expression
     anotherelement         // it is right 
       
)





createRoot(document.getElementById('root')).render(

// aise bhi call kar sakte hai 
//Myapp()
//createelement
// <App />
//<Myapp />
//reactElement      //direct object doge to read nhi karega react

//newElement



//   <StrictMode>
    <App />
//     <Myapp />
//  </StrictMode>
)
