import { useRef, useState } from 'react'

import './App.css'

function App() {
  const [test,settest]=useState("0")
  const nemberof=useRef<HTMLInputElement>(null)
  const clicking=async()=>{
    if(nemberof.current){

      const number=nemberof.current.value
      const tess=await fetch(`http://numberapi.com/${number}`)
      const tesstext=await tess.text()
      settest(tesstext)
    }
    }

  return (
    
    
    <div>
      <h1>fact about number</h1>
      <input type="text" placeholder='type any number you want'  ref={nemberof}/><br />
      <br />
      <button onClick={clicking}>click</button>


    <div>
      <p>{test}</p>
    </div>
    </div>
    
      
  )
}

export default App
