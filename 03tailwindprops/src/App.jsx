import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'

function App() {
  let myObj = {
    username: "hitesh",
    age: 21
  }
  let newArr = [1,2,3]

  return (
    <>
      <h1>tailwind</h1>
      <Card username = "chaiaurcode" btnText = "click me" />
      <Card username = "hitesh" btnText = "visit me" />
    </>
  )
}

export default App
