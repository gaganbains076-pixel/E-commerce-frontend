// const Login=()=>{

//     return(
//         <div>
//             login
//         </div>
//     )
// }
// export default Login



import { useContext, useEffect,useState } from "react";
import { Link } from "react-router-dom";
import { SearchContext } from "../Searchprovider";
const Services=()=>{
  // const [search, setSearch]=useState("")
  const {search}=useContext(SearchContext)
  const [data,setData]=useState([])
  const [category,setCategory]=useState("all")
  const[loading, setLoading]=useState(true)
  useEffect(()=>{
    const getProduct=async()=>{
      setLoading(true)
    
    
    let url;
  //  if(category==="all"){
  //   url = "https://dummyjson.com/products";
    // url="https://dummyjson.com/products/categories";
    
// } 
// else {
//   url = `https://dummyjson.com/products/category/${category}`;
// }
   

//   if(category=== "all"){
//     let urls=[
//       "https://dummyjson.com/products/category/sports-accessories",
//     "https://dummyjson.com/products/category/fragrances",
//     "https://dummyjson.com/products/category/skin-care",
//     ];

//     const response=await Promise.all(
//       urls.map((url1)=>fetch(url1).then((res)=>res.json()))
//     )
//     const allProduct=response.flatMap((res)=>res.products);
//     setData(allProduct)
//     setLoading(false)
//     return;
//   }

 
// else {
//    url = `https://dummyjson.com/products/category/${category}`;
//     } 


      try {

if(category=== "all"){
    let urls=[
      "https://dummyjson.com/products/category/sports-accessories",
    "https://dummyjson.com/products/category/fragrances",
    "https://dummyjson.com/products/category/skin-care",
    ];

    const response=await Promise.all(
      urls.map((url1)=>fetch(url1).then((res)=>res.json()))
    )
    const allProduct=response.flatMap((res)=>res.products);
    setData(allProduct)
    setLoading(false)
    return;
  }

 
else {
   url = `https://dummyjson.com/products/category/${category}`;
    } 



        const result=await fetch(url)
        const response =await result.json()
        setData(response.products)
        setLoading(false)
      }
      catch(error){
        console.log("Error", error)
        setLoading(false)
      }
    };
      
    getProduct()
  },[category])


  if (loading)return <h2>loading....</h2>
//   const filterServices = data.filter((item) =>
//   item.title.toLowerCase().includes(search.toLowerCase())
// );

const filterServices =data.filter((item)=>
  `${item.title} ${item.price} ${item.description}`.toLowerCase().includes(search.toLowerCase())
);
 
  return(
    <>
    <h1 className="text-4xl font-bold text-center text-gray-800 my-8">
      Our Products </h1>
    <div className="flex justify-center my-8">
     {/* <input type="search "  value={search} onChange={(e)=>
      setSearch(e.target.value)}
     className="text-2xl font-bold text-center  text-gray-800 my-8 border" placeholder="search a products" />  */}
</div>
{/* <input
  type="search"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="text-4xl font-bold text-center text-gray-800 my-8 border"
  placeholder="Search a product"
/> */}
    <div className="flex justify-center gap-4 flex-wrap mb-10">
        <button
          onClick={() => setCategory("all")}
          className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700"
        >
          All
        </button>

        <button
          onClick={() => setCategory("sports-accessories")}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Sports
        </button>

        

        <button
          onClick={() => setCategory("fragrances")}
          className="bg-yellow-500 text-white px-5 py-2 rounded hover:bg-yellow-600"
        >
          Perfumes
        </button>

        <button
          onClick={() => setCategory("skin-care")}
          className="bg-purple-600 text-white px-5 py-2 rounded hover:bg-purple-700"
        >
          Skin Care
        </button>
      </div>

      {/* Product Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filterServices.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl p-4"
          >
            <img
              src={item.images[0]}
              alt={item.title}
              className="h-48 w-full object-contain"
            />

            <p className="text-gray-500 text-sm mt-3">
              {item.category}
            </p>

            <h2 className="font-bold text-lg mt-2">
              {item.title}
            </h2>

            <p className="text-gray-600 text-sm mt-2">
              {item.description.slice(0, 60)}...
            </p>

            <div className="flex justify-between items-center mt-4">
              <h3 className="text-xl font-bold text-green-600">
                ${item.price}
              </h3>

              {/* <Link to={`/detail/${item.id}`}>
                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  Buy Now
                </button> */}

              {/* </Link> */}

               <Link to={`/logindetail/${item.id}`}>
                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  Buy Now
                </button> 
</Link>
            
            </div>
          </div>
        ))}
      </div>
    </>
  
  );
};

export default Services;


