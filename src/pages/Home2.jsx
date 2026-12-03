// const Home1=()=>{
//     return(
//        <div>
//         <h1>Transform Your Body, Transform Your Life</h1>
//         <p>Join thousands of members on their fitness journey</p>
//         <div className="btn-container">
//             <button className="btn">Get Started Today</button>
//         </div>
//         </div>
//     )
// }
// export default Home1
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import gym from "../assets/gym.jpg"
import { FaClipboardCheck } from "react-icons/fa";
import {
  FaWeight,
  FaFire,
  FaTint,
  FaRunning,
  FaBrain,
  FaGamepad,
} from "react-icons/fa";


const Home1=()=>{
  return (
    <>
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${gym})`
      }}
    >
      <div className="text-center text-white bg-black/50 p-10 rounded-xl">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
         Train with <span className="text-orange-500">Purpose.</span>
  <br />
  Rise with <span className="text-orange-500">AARISE.</span>

        </h1>

        <p className="text-xl mb-6">
       {/* <p className="text-xl mb-6 text-gray-300 leading-8 max-w-2xl mx-auto"> */}

       <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-7 max-w-md mx-auto mb-6" >
  Push your limits, embrace every challenge, and become the strongest
  version of yourself with AARISE.
</p>
        </p>

        <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg text-lg font-semibold">

          <Link to="/Loginnav">   Get Started Today </Link>
        </button>
      </div>
    </div>
  




<section className="bg-black text-white py-20">

  <div className="text-center mb-14">

    <h2 className="text-5xl font-bold">
      AARISE <span className="text-orange-500">5</span>
    </h2>

    <p className="text-gray-400 mt-4 text-lg">
      Smart fitness tools to help you achieve your goals.
    </p>

  </div>

  {/* <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6"> */}
  <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-6">
    

    <div className="bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-700 hover:border-orange-500 hover:-translate-y-2 transition duration-300">

      <FaWeight className="text-5xl text-orange-500 mx-auto mb-5" />

      <h3 className="text-2xl font-bold mb-3">
        BMI Calculator
      </h3>

      <p className="text-gray-400 mb-6">
        Check whether your weight is healthy.
      </p>
 
      <Link to="/BMI">
      <button className="bg-orange-500 px-6 py-2 rounded-full hover:bg-orange-600">
        Calculate
      </button>
      </Link>

    </div>

    

    <div className="bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-700 hover:border-orange-500 hover:-translate-y-2 transition duration-300">

      <FaFire className="text-5xl text-orange-500 mx-auto mb-5" />

      <h3 className="text-2xl font-bold mb-3">
        Calories Calculator
      </h3>

      <p className="text-gray-400 mb-6">
        Know how many calories you need daily.
      </p>
   
      <Link to="/Calories">
      <button className="bg-orange-500 px-6 py-2 rounded-full hover:bg-orange-600">
        Calculate
      </button>
      </Link>
    </div>

  

    <div className="bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-700 hover:border-orange-500 hover:-translate-y-2 transition duration-300">

      <FaTint className="text-5xl text-orange-500 mx-auto mb-5" />

      <h3 className="text-2xl font-bold mb-3">
        Water Intake
      </h3>

      <p className="text-gray-400 mb-6">
        Find your recommended daily water intake.
      </p>
     
      <Link to="/Water">
      <button className="bg-orange-500 px-6 py-2 rounded-full hover:bg-orange-600">
        Check
      </button>
      </Link>

    </div>

    

    {/* <div className="bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-700 hover:border-orange-500 hover:-translate-y-2 transition duration-300">

      <FaRunning className="text-5xl text-orange-500 mx-auto mb-5" />

      <h3 className="text-2xl font-bold mb-3">
        Fitness Challenge
      </h3>

      <p className="text-gray-400 mb-6">
        Complete today's challenge and stay motivated.
      </p>

     <Link to="Fitnesschallenge">
      <button className="bg-orange-500 px-6 py-2 rounded-full hover:bg-orange-600">
        Start
      </button>
      </Link>

    </div> */}




   







<div className="bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-700 hover:border-orange-500 hover:-translate-y-2 hover:shadow-orange-500/20 hover:shadow-2xl transition duration-300">

  <FaClipboardCheck className="text-5xl text-orange-500 mx-auto mb-5" />

  <h3 className="text-2xl font-bold mb-3">
    Fitness IQ
  </h3>

  <p className="text-gray-400 mb-6">
    Test your fitness knowledge with fun quizzes.
  </p>

  <Link to="/Bodyinfo">
    <button className="bg-orange-500 px-6 py-2 rounded-full font-semibold hover:bg-orange-600 transition">
      Start Quiz
    </button>
  </Link>

</div>


    

    <div className="bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-700 hover:border-orange-500 hover:-translate-y-2 transition duration-300">

      <FaBrain className="text-5xl text-orange-500 mx-auto mb-5" />

      <h3 className="text-2xl font-bold mb-3">
        Mind Trainer
      </h3>

      <p className="text-gray-400 mb-6">
        Improve memory, focus and reaction speed.
      </p>
      
      <Link to="/Mindtrainer">
      <button className="bg-orange-500 px-6 py-2 rounded-full hover:bg-orange-600">
        Play
      </button>
      </Link>

    </div>

    

    {/* <div className="bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-700 hover:border-orange-500 hover:-translate-y-2 transition duration-300">

      <FaGamepad className="text-5xl text-orange-500 mx-auto mb-5" />

      <h3 className="text-2xl font-bold mb-3">
        Fitness Games
      </h3>

      <p className="text-gray-400 mb-6">
        Learn and stay active through fun mini games.
      </p>

      <button className="bg-orange-500 px-6 py-2 rounded-full hover:bg-orange-600">
        Explore
      </button>

    </div> */}

  </div>

</section>
    
    

<section className="bg-zinc-950 text-white py-16">

  {/* <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center"> */}
  <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center px-4">

    <div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-orange-500">5000+</h2>
      <p className="mt-3 text-gray-300 text-lg">
        Happy Members
      </p>
    </div>

    <div>
      <h2 className="text-5xl font-bold text-orange-500">25+</h2>
      <p className="mt-3 text-gray-300 text-lg">
        Expert Trainers
      </p>
    </div>

    <div>
      <h2 className="text-5xl font-bold text-orange-500">100+</h2>
      <p className="mt-3 text-gray-300 text-lg">
        Weekly Classes
      </p>
    </div>

    {/* <div>
      <h2 className="text-5xl font-bold text-orange-500">4.9★</h2>
      <p className="mt-3 text-gray-300 text-lg">
        Customer Rating
      </p>
    </div> */}

<div className="text-center">

  <div className="flex justify-center items-center gap-2">

    {/* <FaStar className="text-orange-500 text-3xl" /> */}
<FaStar className=" bg-orange-500 text-white text-3xl border-orange-500"/>
    <h2 className="text-5xl font-bold text-orange-500">
      4.9
    </h2>

  </div>

  <p className="mt-3 text-gray-300">
    Customer Rating
  </p>

</div>

  </div>

</section>
</>

    );
};

export default Home1;
