import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [dinp, setinp] = useState('')
  const inp = (e) => {
    setinp(e.target.value)
  }
  const [dsub, setsub] = useState('')
  const sub = () => {
    setsub(dinp)
  }
  return (
    <div>
      <div className="container">
        <input onChange={inp} type="text" placeholder='Enter the Value' />
        <button onClick={sub} type='submit'>Submit</button>

        {dsub && (
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${dsub}`} 
            alt="QR Loading..." 
          />
        )}
      </div>
    </div>
  )
}

export default App