 import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  const [color, setColor] = useState("white")

  const changeColor = (color)=>{
    setColor(color);
  }

  return (
    <> 

   <div className="w-full h-screen duration-200"
  style={{backgroundColor:color}}>
   </div>

   <div className='bg-amber-200 flex flex-row flex-wrap justify-center items-center gap-7 h-16 bottom-0 fixed left-0 w-full
 '> 

    <div>

{/* /* Key Rule:

onClick expects a function

Either: function reference or arrow function */ }

   <button onClick={()=>{changeColor("red")}}  className='border-black  text-amber-50 bg-red-500 rounded-md border-2 p-2'>Change to red</button>
   </div>

    <div>
   <button onClick={()=>setColor("deeppink")} className='border-black  text-amber-50 bg-pink-600 rounded-md border-2 p-2'>Change to pink</button>
   </div>  

    <div>
   <button onClick={()=>{changeColor("green")}} className='  text-amber-50 border-black  bg-green-500 rounded-md border-2 p-2'>Change to green</button>
   </div>    

   <div>
   <button onClick={()=>setColor("orange")} className='  text-amber-50 border-black  bg-orange-600 rounded-md border-2 p-2'>Change to orange</button>
   </div>

    <div>
   <button onClick={()=>{changeColor("black")}} className= ' text-amber-50  bg-black rounded-md border-2 border-black p-2'>Change to black</button>
   </div>

   </div>
 
   </>
   
  )
}

export default App
