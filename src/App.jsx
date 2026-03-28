import { useState } from "react";

function App() {

  const [option,setOption]=useState("")
  console.log(option);
  const options=["Ram","Ramu","Ramesh","Rama"]
  

  return (
    <>
      <select onChange={(e)=>setOption(e.target.value)}>
        <option>Select Name</option>
        {
          options.map((item,index)=>{ 
              return <option value={index}>{item}</option>
          })
        }
      </select>
    </>
  );
}

export default App;
