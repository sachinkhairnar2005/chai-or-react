import { useState, useCallback, useEffect, useRef } from 'react'

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  const [length, SetLength] = useState(8)
  const [NumberAllowed, setNumberAllowed] = useState(false);
  const [CharacterAllowed,setCharacterAllowed] = useState(false)
  const [password,setpassword] = useState("")

  // useRef hook
  const passwordRef = useRef(null)

  const passwordGenrator = useCallback(() => {
    let pass= ""
    let str= "akljfhaksljdfhaksjdfhksjdjghjghfhaksljfaksljf"

    if(NumberAllowed) str +="0123456789"
    if(CharacterAllowed) str +="!@#$%^&*{}[]~~``~"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)

      pass += str.charAt(char)
      
    }

    setpassword(pass)


  }, [length,NumberAllowed,CharacterAllowed,setpassword])

  const copypasswordToclipbord = useCallback(()=>{
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,21);
    window.navigator.clipboard.writeText(password)
  },[password])          

  useEffect(()=>{
    passwordGenrator()
  },[length, NumberAllowed, CharacterAllowed, 
    passwordGenrator])

  return (
    <>
      <div className="w-full max-w-lg mx-auto shadow-lg rounded-xl px-6 py-6 my-10 bg-gray-800">
  
  <h1 className="text-white text-2xl font-bold text-center mb-6 tracking-wide">
    Password Generator
  </h1>

  
  <div className="flex shadow-md rounded-lg overflow-hidden mb-6">
    <input
      type="text"
      value={password}
      className="outline-none w-full py-3 px-4 text-lg bg-gray-700 text-white placeholder-gray-400"
      placeholder="Generated password"
      readOnly
      ref={passwordRef}
    />

      <button
      onClick={copypasswordToclipbord}
      className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
      >Copy</button>

  </div>
  <div className='flex text-sm gap-x-4 flex-wrap'>
          <div className='flex items-center gap-x-2'>
            <input
              type='range'
              min={6}
              max={30}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { SetLength(e.target.value) }}
            />
            <label>Length: {length}</label>
          </div>

          <div className='flex items-center gap-x-2'>
            <input
              type='checkbox'
              checked={NumberAllowed}
              id="numberInput"
              onChange={() => setNumberAllowed(prev => !prev)}
            />
            <label htmlFor='numberInput'>Numbers</label>
          </div>

          <div className='flex items-center gap-x-2'>
            <input
              type='checkbox'
              checked={CharacterAllowed}
              id="charInput"
              onChange={() => setCharacterAllowed(prev => !prev)}
            />
            <label htmlFor='charInput'>Characters</label>
          </div>
        </div>

        <div className="text-center mt-6">
          <button
            onClick={passwordGenrator}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Generate Password
          </button>
        </div>
      </div>
    </>
  )
}
export default App
