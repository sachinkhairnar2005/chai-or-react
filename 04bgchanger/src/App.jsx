import { useState } from 'react';

function App() {
  const [color, setColor] = useState("olive");

  return (
    <div 
      className="w-full h-screen duration-200" 
      style={{ backgroundColor: color }}   
    >

    <div className='fixed flex flex-wrap bottom-10 inset-x-0 px-2 justify-center'>
      <div className='flex flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2
       rounded-3xl'>
       <button onClick={()=>setColor("red")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
       style={{backgroundColor:"red"}}>RDE</button>

       <button onClick={()=>setColor("orange")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
       style={{backgroundColor:"orange"}}>orange</button>

       <button onClick={()=>setColor("blue")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
       style={{backgroundColor:"blue"}}>Blue</button>
       
       </div>

    </div>

    </div>
    
  )
}

export default App;
