import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  // let counter = 15

  const [counter, setCounter] = useState(15)

  const addValue = () => {
    // console.log("value added", Math.random());  
    
    // counter = counter + 1 
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    
  }

  const removeValue = () => {
    setCounter(counter - 1)
  }

  return (
    <>
      <h1>chai aur react</h1>
      <h2>counter value: {counter}</h2>

      <button
      onClick = {addValue}>
        add value {counter}</button>
      <br />
      <button
      onClick={removeValue}
      >decrease value {counter}</button>
      <p>footer: {counter}</p>

    </>
  )
}

export default App
