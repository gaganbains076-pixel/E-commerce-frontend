import { useEffect, useState } from "react"
import Prop2 from "./Prop2"
import axios from "axios"

const Prop1=(prop)=>{
    const [data,setdata]=useState([])

    useEffect(()=>{
const full=async()=>{
    const respose=await axios.get("http://localhost:3000/api/getall")
    console.log("resposee",respose.data.user)
    setdata(respose.data.user)

}
full()
    },[])
    return(
        <>
          <Prop2 name="abc" age="21" />
      
        <div className="grid grid-cols-2 gap-5 bg-yellow-300">
          
            {
                data.map((n)=>(
                  <div className="border border-red-300 shadow-xl p-5" key={n._id}>
<p>{n.name}</p>
<p>{n.email}</p>
                  </div>
                ))
            }


        </div>
          </>
    )
}
export default Prop1