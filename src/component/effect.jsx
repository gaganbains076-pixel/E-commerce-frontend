import { useContext, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { SearchContext } from "../Searchprovider"

const Effcet=()=>{
  // const [serach,setSearch]=useState("")
  const {search}=useContext(SearchContext)
    const [data,setdata]=useState()
    const [loading,setloading]=useState(true)

    useEffect(()=>{
        const full=async()=>{

try{
const result=await fetch("https://dummyjson.com/products")
console.log("resulttt",result)
const response=await result.json()
console.log("response",response.products)
setdata(response.products)
setloading(false)

}
catch(error){
    console.log("erorrr",error)
}
        }
        full()

    },[])

    if(loading)return <p>loading......</p>

const filterprodyct=data.filter((item)=> `${item.title} ${item.description}` .toLowerCase().includes(search.toLowerCase()))
    return(
       <>
  <h1 className="text-4xl font-bold text-center text-gray-800 my-8">
    Our Products
  </h1>
  {/* <input type="serach" value={serach} onChange={(e)=>{
    setSearch(e.target.value)
  }} className="text-4xl font-bold text-center text-gray-800 my-8 border" placeholder="search a products" /> */}

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-8 pb-10">
    {filterprodyct.map((item) => (
      <div
        className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2 border border-gray-100"
        key={item.id}
      >
        {/* Product Image */}
    <Link to={`/detail/${item.id}`}>  <div className="overflow-hidden bg-gray-100">
          <img
            className="w-full h-72 object-cover hover:scale-105 transition duration-500"
            src={item.images[0]}
            alt={item.title}
          />
        </div>  </Link>  

        {/* Product Details */}
        <div className="p-5">
          <span className="inline-block bg-blue-100 text-blue-600 text-sm font-semibold px-3 py-1 rounded-full mb-3">
            {item.category}
          </span>

          <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
            {item.title}
          </h3>

          <p className="text-gray-500 text-sm leading-6 mb-4">
            {item.description.slice(0, 50)}...
          </p>

          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-green-600">
              ${item.price}
            </p>

            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg transition duration-300">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</>
    )
}
export default Effcet




