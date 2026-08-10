import { useState } from "react"


const State=()=>{
    const [count,setcount]=useState(0)
    const handleclick=()=>{
        if(count>0){
    setcount(count-1)
        }
    
    }
    return(
        <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
            <button onClick={()=>setcount(count+1)} className="bg-red-500 w-10 p-5">+</button>
            <h1>Count :: {count}</h1>
            <button onClick={handleclick} className="bg-red-500 w-10 p-5">-</button>
        </div>
    )
}
export default State