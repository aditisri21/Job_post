import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import JobCard from './Components/JobCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      < JobCard/> 
    </>
  )
}

export default App
