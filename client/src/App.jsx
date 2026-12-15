import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
<>
    <h1 className='text-4xl text-red-400 text-center'>Hello </h1>
   <div className='flex justify-center print:hidden'>
     <button onClick={()=>{window.print()}}  className='border-2 bg-blue-800 rounded-4xl p-2 items-center flex jusc'> Print the page </button>
   </div>

</>
  )
}

export default App
