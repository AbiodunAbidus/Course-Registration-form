import { useState } from 'react'
import './App.css'
import RegistrationForm from './RegistrationForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='RegistrationForm'>
        <h1>Course Registration Form</h1>
        <RegistrationForm />
      </div>
      <div className='read-the-docs'>
    
      </div>
    </>
  )
}

export default App
