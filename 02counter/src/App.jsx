import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { remove } from './../node_modules/@jridgewell/gen-mapping/src/set-array';

function App() {
  
  const [counter,setCounter] = useState(15)

  

  const Addvalue = () =>{
   
    
    setCounter((prevCounter)=>prevCounter+1) 
        setCounter((prevCounter)=>prevCounter+1) 
            setCounter((prevCounter)=>prevCounter+1) 

                setCounter((prevCounter)=>prevCounter+1) 




  }

  const removeValue = () =>{
    if(counter > 0){
     setCounter(counter - 1);
    }
    else{
      alert("counter can not below 0!!");
    }
  }

  return (
    <>
      <h1>Hello sachin !!</h1>

      <h2>counter value: {counter}</h2>

      <button
      onClick={Addvalue}
      >Add value{counter}</button>
      <br/>
      <button
      onClick={removeValue}
      >remove  value{counter}</button>
      <p>footer: {counter}</p>
      
    </>
  )
}

export default App
