import React, { useState } from 'react'

function Counter() {
  const[count,setCount]=useState(0);
  const[name,setName]=useState("");
  function showMessage(){
    alert("Button clicked");
  }
  return (
    <div>
      <h2>Count:{count}</h2>
      <button onClick={()=>setCount(count+1)}>Increase</button>
      <button onClick={()=>setCount(count-1)}>Decrease</button>
      <button onClick={()=>setCount(0)}>Reset</button>

      <button onClick={showMessage}>Click Me</button>
      <input type="text" onChange={(e)=>setName(e.target.value)} />
      <h2>Hello {name}</h2>
    </div>
  )
}

export default Counter