import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"


const Deatil=()=>{
    const {id}=useParams()
    const navigate=useNavigate()
     const [data,setdata]=useState()
        const [loading,setloading]=useState(true)
    
        useEffect(()=>{
            const full=async()=>{
    
    try{
    const result=await fetch(`https://dummyjson.com/products/${id}`)
    console.log("resulttt",result)
    const response=await result.json()
    console.log("response",response)
    setdata(response)
    setloading(false)
    
    }
    catch(error){
        console.log("erorrr",error)
    }
            }
            full()
    
        },[id])
    
        if(loading)return <p>loading......</p>
    
    return(
       <div className="min-h-screen bg-gray-100 flex justify-center items-center p-8">

    <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl grid md:grid-cols-2 gap-10 p-8">

      {/* Left Side */}
      <div>

        <img
          src={data.images[0]}
          alt={data.title}
          className="w-full h-[450px] object-contain rounded-xl border"
        />

        {/* Small Images */}
        <div className="flex gap-3 mt-4">

          {data.images.map((img, index) => (

            <img
              key={index}
              src={img}
              alt=""
              className="w-20 h-20 object-cover border rounded-lg cursor-pointer hover:border-green-600"
            />

          ))}

        </div>

      </div>

      {/* Right Side */}

      <div>

        <h1 className="text-4xl font-bold mb-4">
          {data.title}
        </h1>

        <p className="text-yellow-500 text-lg mb-3">
          ⭐ {data.rating}
        </p>

        <h2 className="text-3xl font-bold text-green-600 mb-4">
          ${data.price}
        </h2>

        <p className="mb-3">
          <span className="font-bold">Brand:</span> {data.brand}
        </p>

        <p className="mb-3">
          <span className="font-bold">Category:</span> {data.category}
        </p>

        <p className="mb-3">
          <span className="font-bold">Stock:</span> {data.stock}
        </p>

        <p className="mb-6 text-gray-600 leading-7">
          {data.description}
        </p>

        <div className="flex gap-4">

          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold">
            Buy Now
          </button>

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold">
            Add to Cart
          </button>

        </div>
         <div className="flex gap-4 mt-5">

          <button onClick={()=>{
            navigate(`/detail/${id-1}`)
          }} disabled={Number(id) === 1} className={`px-8 py-3 rounded-lg font-semibold text-white ${
    Number(id) === 1
      ? "bg-gray-400 cursor-not-allowed"
      : "bg-green-600 hover:bg-green-700"
  }`}>
            Prev
          </button>

          <button onClick={()=>{
            navigate(`/detail/${Number(id) +1}`)
          }} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold">
            Next
          </button>

        </div>

      </div>

    </div>

  </div>
    )
}
export default Deatil



