import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'
let myObj = {
  username:"hitesh",
  age: 21
}
let newArr = [1,2,3]





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <h1 >hello Sachin!!</h1>


        <Card username="chaiAurcode" sumobje={newArr} />
         <Card />
      
    </>
  )
}

export default App
