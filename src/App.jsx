import { useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)

  return (
    <div className='container'>
      <h2>STORNG PASSWORD GENERATOR</h2>

      <div className="input-container">
        <label for="Length">Password Length:</label>
        <input type="number" id="Length" name="Length" placeholder="Enter your password length" value={length} onChange={(e)=>setLength(parseInt(e.target.value))}/>
      </div>

      <div className="checkbox-container">
        <div className="checkbox-item">
          <input type="checkbox" id="Uppercase" />
          <label for="Uppercase">Include Uppercase</label>
        </div>

        <div className="checkbox-item">
          <input type="checkbox" id="Lowercase" />
          <label for="Lowercase">Include Lowercase</label>
        </div>

        <div className="checkbox-item">
          <input type="checkbox" id="Numbers" />
          <label for="Numbers">Include Numbers</label>
        </div>

        <div className="checkbox-item">
          <input type="checkbox" id="Symbol" />
          <label for="Symbol">Include Symbol</label>
        </div>
      </div>

      <button className='gen-btn'>Generate Password</button>

      <div className='copid-to-clipboard-container'>
        <div className="input-container">
          <input type="text" id="copy" name="copy" placeholder="" />
          <button className='copy-btn'>Copy</button>
        </div>
      </div>
    </div>
  )
}

export default App
