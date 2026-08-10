// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";


// const Logindetail=()=>{
//     const {id}=useParams()
//     const navigate=useNavigate()
//     const [data,setData]=useState()
//     const [loading,setLoading]=useState(true)

//     const Services = () => {
//         const[data,setData]=useState()
//         const [category, setCategory]=useState("all")
//         const[loading, setLoading]=useState(true)

//         useEffect(()=>{
//             const getProduct=async()=>{
//                 setLoading(true)

//                 let url;
//                 if(category==="all"){
//                     url="https://dummyjson.com/products"
//                 }
//                 else{
//                     url="https://dummyjson.com/products"
//                 }

//                 try{
//                     const result=await fetch(url)
//                     const response=await result.json()
//                     setData(response.products)
//                     setLoading(false)
//                 }
//                 catch(error){
//                     console.log("error", error)
//                     setLoading(false)
//                 }
//                 };

//                 getProduct()

//              },[category])
//          if(loading)return <h5>loading....</h5>
//          return(
//             <div className="min-h-screen bg-skyblue-100 flex justify-center item-center p-7">
//                 <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl grid md:grid-cols-2 gap-10 p-8">

//                     <div>
//                         <img src={data.image[0]}
//                             alt={data.title}

                        
//                             className="w-full h-[450px] object-contain rounded-xl border" />

//                         <div className="fles gap-3 mt-4">
//                             {data.images.map((img,index)=>(
//                                 <img key={index} src={image} alt="" 
//                                 className="w-20 h-20 object-cover broder rounded-lg cursor-pointer hover:border-black-600"
//                                 />

//                             ))}

//                     </div>
//                 </div>

//             <div>
//                 <h1 className="text-4xl font-bold mb-4"> {data.titile} </h1>

//             <p className="text-green-500 text-lg mb-3">
//                 {data.rating}
//             </p>
            
//             <h2 className="text-3xl font-bold text-blue-500 mb-4">
//                 ${data.price}
//             </h2>
//             <p className="mb-3">
//                 <span className="font-bold"> Category:</span> {data.category}
//             </p>

//            <p className="mb-3">
//             <span className="font-bold"> Stock: </span> {data.stock}</p>

// <p className="mb-6 text-gray-600 leading-7">
//           {data.description}
//                   </p>

//                <div className="flex gap-4">
//                 <button className="bg-blue-600 hover:bg-blue-700 text-black px-8 py-3 rounded-lg font-semibold">
//                     Buy Now
//                 </button>

//                 <button className="bg-purple-600 hover:bg-purple-700 text-black px-8 py-3 rounded-lg font-semibold">
//                     Add to Cart
//                 </button>

                
//                </div>
                
//                 {/* <div className="flex gap-4 mt-5">
//                     <button onClick={()=>{
//                         navigate(`/logindetail/${id-0}`)

//                     }} disable={Number(id) ===0} className="{px-8 py-3 rounded-lg font-semibold text-white ${
//                    if(Number(id ===1){
//                    console.log("bg-gray-400 cursor-not-allowed")
//                    }
//                    else{
//                     console.log("bg-blue-600 hover:bg-blue-700")
//                    }
          
//                    Prev
//                    </button>

//                    <button onClick={()=>{
//                     navigate(`/logindetail/${Number(id) +1}`)
//                    }} className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-semibod">
//                     Next
//                    </button>

//                 </div> */}
//                 <div className="flex gap-4 mt-5">

//   {/* Prev Button */}
//   <button
//     onClick={() => {
//       navigate(`/logindetail/${Number(id) - 1}`)
//     }}
//     disabled={Number(id) === 1}
//     className={`px-8 py-3 rounded-lg font-semibold text-white ${
//       Number(id) === 1
//         ? "bg-gray-400 cursor-not-allowed"
//         : "bg-blue-600 hover:bg-blue-700"
//     }`}
//   >
//     Prev
//   </button>


//   {/* Next Button */}
//   <button
//     onClick={() => {
//       navigate(`/logindetail/${Number(id) + 1}`)
//     }}
//     className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold"
//   >
//     Next
//   </button>

// </div>
//             </div>
//             </div>
//             </div>
//          )
//         }
//         // export default Logindetail



// //           <button onClick={()=>{
// //             navigate(`/detail/${Number(id) +1}`)
// //           }} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold">
// //             Next
// //           </button>

// //         </div>

// //       </div>

// //     </div>

// //   </div>
// //     )
// // }
// // export default Deatil




   
    
      
// }
// export default Logindetail

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Logindetail=()=> {

    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const getProduct = async () => {

            setLoading(true);

            try {
                const result = await fetch(
                    `https://dummyjson.com/products/${id}`
                );

                const response = await result.json();

                setData(response);
                setLoading(false);

            }
            catch(error) {
                console.log("error", error);
                setLoading(false);
            }

        };

        getProduct();

    }, [id]);


    if(loading) return <h5>loading....</h5>


    return (
        <div className="min-h-screen bg-sky-100 flex justify-center items-center p-7">

            <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl grid md:grid-cols-2 gap-10 p-8">


                

                <div>

                    <img 
                        src={data.images?.[0]}
                        alt={data.title}
                        className="w-full h-[450px] object-contain rounded-xl border"
                    />


                    <div className="flex gap-3 mt-4">

                        {data.images?.map((img,index)=>(

                            <img 
                                key={index}
                                src={img}
                                alt=""
                                className="w-20 h-20 object-cover border rounded-lg cursor-pointer hover:border-black"
                            />

                        ))}

                    </div>

                </div>



                

                <div>

                    <h1 className="text-4xl font-bold mb-4">
                        {data.title}
                    </h1>


                    <p className="text-green-500 text-lg mb-3">
                        Rating: {data.rating}
                    </p>


                    <h2 className="text-3xl font-bold text-blue-500 mb-4">
                        ${data.price}
                    </h2>


                    <p className="mb-3">
                        <span className="font-bold">
                            Category:
                        </span> {data.category}
                    </p>


                    <p className="mb-3">
                        <span className="font-bold">
                            Stock:
                        </span> {data.stock}
                    </p>


                    <p className="mb-6 text-gray-600 leading-7">
                        {data.description}
                    </p>



                    <div className="flex gap-4">

                        <button className="bg-blue-600 hover:bg-blue-700 text-black px-8 py-3 rounded-lg font-semibold">
                            Buy Now
                        </button>


                        <button className="bg-purple-600 hover:bg-purple-700 text-black px-8 py-3 rounded-lg font-semibold">
                            Add to Cart
                        </button>

                    </div>




                    <div className="flex gap-4 mt-5">


                        

                        <button

                            onClick={()=>{
                                navigate(`/logindetail/${Number(id)-1}`)
                            }}

                            disabled={Number(id)===1}

                            className={`px-8 py-3 rounded-lg font-semibold text-white ${
                                Number(id)===1
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700"
                            }`}
                        >

                            Prev

                        </button>



                        
                        <button

                            onClick={()=>{
                                navigate(`/logindetail/${Number(id)+1}`)
                            }}

                            className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold"
                        >

                            Next

                        </button>


                    </div>


                </div>


            </div>


        </div>
    )
}


export default Logindetail;