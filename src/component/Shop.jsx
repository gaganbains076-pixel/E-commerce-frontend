// const a=["apple","mango","werty","sdf","sdfgh","kjhgf"]
import I from "../assets/hero.png"
const product = [
    { id: 1, tittle: "PUMA", description: "Running shoes with soft cushioning.", Price: 2999, cat: "Shoes" ,img:"https://th.bing.com/th/id/OIP.6f5ZEeT1bM05vEOyFk2a7AHaHa?w=185&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 2, tittle: "NIKE", description: "Lightweight sports shoes for daily use.", Price: 3499, cat: "Shoes",img:I },
    { id: 3, tittle: "ADIDAS", description: "Comfortable sneakers for men.", Price: 3999, cat: "Shoes" },
    { id: 4, tittle: "REEBOK", description: "Training shoes with durable sole.", Price: 2799, cat: "Shoes" },
    { id: 5, tittle: "SKECHERS", description: "Memory foam walking shoes.", Price: 4599, cat: "Shoes" },
    { id: 6, tittle: "WOODLAND", description: "Strong outdoor trekking shoes.", Price: 5299, cat: "Shoes" },
    { id: 7, tittle: "CAMPUS", description: "Affordable casual sneakers.", Price: 1999, cat: "Shoes" },
    { id: 8, tittle: "ASICS", description: "High-performance running shoes.", Price: 6499, cat: "Shoes" },
    { id: 9, tittle: "NEW BALANCE", description: "Premium sports footwear.", Price: 5999, cat: "Shoes" },
    { id: 10, tittle: "BATA", description: "Comfortable everyday shoes.", Price: 1499, cat: "Shoes" }
];

const Shop=()=>{
    return(
//         <div>
// {
//     a.map((item,index)=>(
//         <p key={index}>{item}</p>
//     ))
// }
//         </div>

<>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8 bg-gray-100">
  {product.map((item) => (
    <div
      key={item.id}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition duration-300"
    >
      <img
        src={item.img}
        alt={item.tittle}
        className="w-full h-60 object-cover"
      />

      <div className="p-5">
        <h1 className="text-2xl font-bold text-green-600">
          {item.tittle}
        </h1>

        <p className="text-gray-600 mt-2">
          {item.description}
        </p>

        <h2 className="text-sm text-blue-500 font-semibold mt-3">
          {item.cat}
        </h2>

        <div className="flex justify-between items-center mt-5">
          <span className="text-2xl font-bold text-red-500">
            ₹{item.Price}
          </span>

          <button className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold transition">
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
export default Shop