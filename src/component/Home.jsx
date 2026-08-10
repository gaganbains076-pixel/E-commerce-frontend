// import A from "../assets/hero.png"
// import Nav from "./Nav"
// const Home=()=>{
//     return(
//         <>
//         <div>
//             hello thisis home... <br />
//             <img src={A} alt="" />
//         </div>
//         <div>
//             home...........

//         </div>

        

  
      
//         </>
//     )
// }
// export default Home

import { Link } from "react-router-dom";
import { FaFire } from "react-icons/fa";
import A from "../assets/hero.png";

const Home = () => {
  return (
    <>
      <div>
        hello this is home...
        <br />
        <img src={A} alt="Hero" />
      </div>

      <div>
        home...........
      </div>

      {/* Calories Calculator */}

      <Link to="/calories">
        <div className="bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-700 hover:border-orange-500 hover:-translate-y-2 hover:shadow-orange-500/20 hover:shadow-2xl transition duration-300 cursor-pointer">

          <FaFire className="text-5xl text-orange-500 mx-auto mb-5" />

          <h3 className="text-2xl font-bold mb-3">
            Daily Calories Calculator
          </h3>

          <p className="text-gray-400 mb-6">
            Calculate the calories you need each day based on your age,
            height, weight, gender, and activity level.
          </p>

          <button className="bg-orange-500 px-6 py-2 rounded-full font-semibold hover:bg-orange-600 transition">
            Calculate Now
          </button>

        </div>
      </Link>
    </>
  );
};

export default Home;