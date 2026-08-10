// import { useState } from "react";
// import { FaStar } from "react-icons/fa";


// import navdeep from "../assets/navdeep-kaur.png";
// import sukhman from "../assets/sukhman-singh.png";
// import harsimran from "../assets/harsimran-kaur.png";
// import ravneet from "../assets/ravneet-singh.png";
// import karanveer from "../assets/karanveer-singh.png";
// import aditya from "../assets/Aditya-Deshmukh.png";
// import siddharth from "../assets/Siddharth-Mehta.png";
// import riya from "../assets/Riya-Chatterjee.png";
// import karthick from "../assets/karthick-rao.png";
// import michael from "../assets/Michael-Anderson.png";
// import sophie from "../assets/Sophie-Williams.png";

// const trainers = [
//   { id: 1, name: "Navdeep Kaur", specialty: "Women's Fitness Coach", experience: "5+ Years Experience", rating: "5.1", status: "Available Today", image: navdeep },
//   { id: 2, name: "Sukhman Singh", specialty: "Functional Training Coach", experience: "3+ Years Experience", rating: "5.0", status: "Available Today", image: sukhman },
//   { id: 3, name: "Harsimran Kaur", specialty: "Yoga & Mindfulness Coach", experience: "6+ Years Experience", rating: "4.9", status: "Available Today", image: harsimran },
//   { id: 4, name: "Ravneet Singh", specialty: "Body Transformation Coach", experience: "7+ Years Experience", rating: "5.0", status: "Available Today", image: ravneet },
//   { id: 5, name: "Karanveer Singh", specialty: "Athletic Performance Coach", experience: "8+ Years Experience", rating: "5.0", status: "Available Today", image: karanveer },
//   { id: 6, name: "Aditya Deshmukh", specialty: "Sports Performance Coach", experience: "11+ Years Experience", rating: "4.9", status: "Available Today", image: aditya },
//   { id: 7, name: "Siddharth Mehta", specialty: "Strength & Conditioning Coach", experience: "15+ Years Experience", rating: "5.0", status: "Available Today", image: siddharth },
//   { id: 8, name: "Riya Chatterjee", specialty: "Nutrition Specialist", experience: "7+ Years Experience", rating: "4.9", status: "Available Today", image: riya },
//   { id: 9, name: "Karthik Rao", specialty: "CrossFit Coach", experience: "20+ Years Experience", rating: "5.0", status: "Available Today", image: karthick },
//   { id: 10, name: "Michael Anderson", specialty: "Performance & Endurance Coach", experience: "18+ Years Experience", rating: "5.0", status: "Available Today", image: michael },
//   { id: 11, name: "Sophie Williams", specialty: "Functional Fitness Coach", experience: "11+ Years Experience", rating: "5.1", status: "Available Today", image: sophie },
// ];

// const BMI = () => {
//   const [height, setHeight] = useState("");
//   const [weight, setWeight] = useState("");
//   const [unit, setUnit] = useState("cm");
//   const [bmi, setBmi] = useState("");
//   const [result, setResult] = useState("");
//   const [advice, setAdvice] = useState("");
//   const [trainer, setTrainer] = useState(null);

//   const calculateBMI = () => {
//     if (!height || !weight) {
//       alert("Please enter height and weight");
//       return;
//     }

//     let h = height;
//     if (unit === "feet") {
//       h = height * 30.48; // convert feet to cm
//     }

//     const value = (weight / ((h / 100) * (h / 100))).toFixed(1);
//     setBmi(value);

//     if (value < 18.5) {
//       setResult("Underweight");
//       setAdvice("Balanced diet with proteins & healthy fats. Try strength training.");
//       setTrainer(trainers[0]); // Navdeep Kaur
//     } else if (value < 25) {
//       setResult("Healthy Weight");
//       setAdvice("Maintain fitness with regular workouts and balanced diet.");
//       setTrainer(trainers[6]); // Siddharth Mehta
//     } else if (value < 30) {
//       setResult("Overweight");
//       setAdvice("Adopt calorie-controlled diet and include cardio exercises.");
//       setTrainer(trainers[4]); // Karanveer Singh
//     } else {
//       setResult("Obese");
//       setAdvice("Consult a nutritionist and start low-impact workouts.");
//       setTrainer(trainers[7]); // Riya Chatterjee
//     }
//   };

//   const reset = () => {
//     setHeight("");
//     setWeight("");
//     setUnit("cm");
//     setBmi("");
//     setResult("");
//     setAdvice("");
//     setTrainer(null);
//   };

//   return (
//     <div className="min-h-screen bg-black text-white flex items-center justify-center px-5">
//       <div className="bg-zinc-900 w-full max-w-md rounded-3xl p-8 border border-orange-500 shadow-2xl">
//         <h1 className="text-4xl font-bold text-center mb-3">
//           BMI <span className="text-orange-500">Calculator</span>
//         </h1>

//         <p className="text-center text-gray-400 mb-8">
//           Check whether your body weight is healthy.
//         </p>

//         {/* Height Input */}
//         <div className="mb-5">
//           <label className="block mb-2 font-semibold">Height</label>
//           <div className="flex gap-3">
//             <input
//               type="number"
//               placeholder={`Enter Height (${unit})`}
//               value={height}
//               onChange={(e) => setHeight(e.target.value)}
//               className="flex-1 p-3 rounded-lg bg-black border border-gray-700 outline-none focus:border-orange-500"
//             />
//             <select
//               value={unit}
//               onChange={(e) => setUnit(e.target.value)}
//               className="p-3 rounded-lg bg-black border border-gray-700 outline-none focus:border-orange-500"
//             >
//               <option value="cm">cm</option>
//               <option value="feet">feet</option>
//             </select>
//           </div>
//         </div>

//         {/* Weight Input */}
//         <div className="mb-8">
//           <label className="block mb-2 font-semibold">Weight (kg)</label>
//           <input
//             type="number"
//             placeholder="Enter Weight"
//             value={weight}
//             onChange={(e) => setWeight(e.target.value)}
//             className="w-full p-3 rounded-lg bg-black border border-gray-700 outline-none focus:border-orange-500"
//           />
//         </div>

//         {/* Buttons */}
//         <div className="flex gap-4">
//           <button
//             onClick={calculateBMI}
//             className="flex-1 bg-orange-500 py-3 rounded-lg font-bold hover:bg-orange-600 transition"
//           >
//             Calculate
//           </button>
//           <button
//             onClick={reset}
//             className="flex-1 border border-orange-500 py-3 rounded-lg font-bold hover:bg-orange-500 hover:text-white transition"
//           >
//             Reset
//           </button>
//         </div>

//         {/* Results */}
//         {bmi && (
//           <div className="mt-8 bg-black rounded-xl p-5 border border-gray-700 text-center">
//             <h2 className="text-2xl font-bold text-orange-500">Your BMI</h2>
//             <p className="text-5xl font-bold my-3">{bmi}</p>
//             <p className="text-xl font-semibold mb-3">{result}</p>
//             <p className="text-gray-300 mb-5">{advice}</p>

//             {trainer && (
//               <div className="flex items-center gap-4 bg-zinc-800 p-4 rounded-xl border border-gray-700">
//                 <img
//                   src={trainer.image}
//                   alt={trainer.name}
//                   className="w-16 h-16 rounded-full object-cover border border-orange-500"
//                 />
//                 <div className="text-left">
//                   <p className="font-bold text-lg">{trainer.name}</p>
//                   <p className="text-sm text-orange-500">{trainer.specialty}</p>
//                   <p className="text-sm text-gray-400">{trainer.experience}</p>
//                   <p className="text-sm text-yellow-400 flex items-center gap-1">
//                     <FaStar /> {trainer.rating}
//                   </p>
//                   <p className="text-sm text-green-400">{trainer.status}</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default BMI;


import { useState } from "react";
import { FaStar } from "react-icons/fa";


import navdeep from "../assets/navdeep-kaur.png";
import sukhman from "../assets/sukhman-singh.png";
import harsimran from "../assets/harsimran-kaur.png";
import ravneet from "../assets/ravneet-singh.png";
import karanveer from "../assets/karanveer-singh.png";
import aditya from "../assets/Aditya-Deshmukh.png";
import siddharth from "../assets/Siddharth-Mehta.png";
import riya from "../assets/Riya-Chatterjee.png";
import karthick from "../assets/karthick-rao.png";
import michael from "../assets/Michael-Anderson.png";
import sophie from "../assets/Sophie-Williams.png";

const trainers = [
  { id: 1, name: "Navdeep Kaur", specialty: "Women's Fitness Coach", experience: "5+ Years Experience", rating: "5.1", status: "Available Today", image: navdeep },
  { id: 2, name: "Sukhman Singh", specialty: "Functional Training Coach", experience: "3+ Years Experience", rating: "5.0", status: "Available Today", image: sukhman },
  { id: 3, name: "Harsimran Kaur", specialty: "Yoga & Mindfulness Coach", experience: "6+ Years Experience", rating: "4.9", status: "Available Today", image: harsimran },
  { id: 4, name: "Ravneet Singh", specialty: "Body Transformation Coach", experience: "7+ Years Experience", rating: "5.0", status: "Available Today", image: ravneet },
  { id: 5, name: "Karanveer Singh", specialty: "Athletic Performance Coach", experience: "8+ Years Experience", rating: "5.0", status: "Available Today", image: karanveer },
  { id: 6, name: "Aditya Deshmukh", specialty: "Sports Performance Coach", experience: "11+ Years Experience", rating: "4.9", status: "Available Today", image: aditya },
  { id: 7, name: "Siddharth Mehta", specialty: "Strength & Conditioning Coach", experience: "15+ Years Experience", rating: "5.0", status: "Available Today", image: siddharth },
  { id: 8, name: "Riya Chatterjee", specialty: "Nutrition Specialist", experience: "7+ Years Experience", rating: "4.9", status: "Available Today", image: riya },
  { id: 9, name: "Karthik Rao", specialty: "CrossFit Coach", experience: "20+ Years Experience", rating: "5.0", status: "Available Today", image: karthick },
  { id: 10, name: "Michael Anderson", specialty: "Performance & Endurance Coach", experience: "18+ Years Experience", rating: "5.0", status: "Available Today", image: michael },
  { id: 11, name: "Sophie Williams", specialty: "Functional Fitness Coach", experience: "11+ Years Experience", rating: "5.1", status: "Available Today", image: sophie },
];

const BMI = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState("cm");
  const [bmi, setBmi] = useState("");
  const [result, setResult] = useState("");
  const [advice, setAdvice] = useState("");
  const [trainer, setTrainer] = useState(null);

  const calculateBMI = () => {
    if (!height || !weight) {
      alert("Please enter height and weight");
      return;
    }

    let h = height;
    if (unit === "feet") {
      h = height * 30.48; 
    }

    const value = (weight / ((h / 100) * (h / 100))).toFixed(1);
    setBmi(value);

    if (value < 18.5) {
      setResult("Underweight");
      setAdvice("Balanced diet with proteins & healthy fats. Try strength training.");
      setTrainer(trainers[0]); // Navdeep Kaur
    } else if (value < 25) {
      setResult("Healthy Weight");
      setAdvice("Maintain fitness with regular workouts and balanced diet.");
      setTrainer(trainers[6]); // Siddharth Mehta
    } else if (value < 30) {
      setResult("Overweight");
      setAdvice("Adopt calorie-controlled diet and include cardio exercises.");
      setTrainer(trainers[4]); // Karanveer Singh
    } else {
      setResult("Obese");
      setAdvice("Consult a nutritionist and start low-impact workouts.");
      setTrainer(trainers[7]); // Riya Chatterjee
    }
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setUnit("cm");
    setBmi("");
    setResult("");
    setAdvice("");
    setTrainer(null);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-5">
      <div className="bg-zinc-900 w-full max-w-md rounded-3xl p-8 border border-orange-500 shadow-2xl">
        <h1 className="text-4xl font-bold text-center mb-3">
          BMI <span className="text-orange-500">Calculator</span>
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Check whether your body weight is healthy.
        </p>

        
        <div className="mb-5">
          <label className="block mb-2 font-semibold">Height</label>
          <div className="flex gap-3">
            <input
              type="number"
              placeholder={`Enter Height (${unit})`}
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="flex-1 p-3 rounded-lg bg-black border border-gray-700 outline-none focus:border-orange-500"
            />
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="p-3 rounded-lg bg-black border border-gray-700 outline-none focus:border-orange-500"
            >
              <option value="cm">cm</option>
              <option value="feet">feet</option>
            </select>
          </div>
        </div>

        
        <div className="mb-8">
          <label className="block mb-2 font-semibold">Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter Weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full p-3 rounded-lg bg-black border border-gray-700 outline-none focus:border-orange-500"
          />
        </div>

        
        <div className="flex gap-4">
          <button
            onClick={calculateBMI}
            className="flex-1 bg-orange-500 py-3 rounded-lg font-bold hover:bg-orange-600 transition"
          >
            Calculate
          </button>
          <button
            onClick={reset}
            className="flex-1 border border-orange-500 py-3 rounded-lg font-bold hover:bg-orange-500 hover:text-white transition"
          >
            Reset
          </button>
        </div>

    
        {bmi && (
          <div className="mt-8 bg-black rounded-xl p-5 border border-gray-700 text-center">
            <h2 className="text-2xl font-bold text-orange-500">Your BMI</h2>
            <p className="text-5xl font-bold my-3">{bmi}</p>
            <p className="text-xl font-semibold mb-3">{result}</p>
            <p className="text-gray-300 mb-5">{advice}</p>

            {trainer && (
              <div className="flex items-center gap-4 bg-zinc-800 p-4 rounded-xl border border-gray-700">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-16 h-16 rounded-full object-cover border border-orange-500"
                />
                <div className="text-left">
                  <p className="font-bold text-lg">{trainer.name}</p>
                  <p className="text-sm text-orange-500">{trainer.specialty}</p>
                  <p className="text-sm text-gray-400">{trainer.experience}</p>
                  <p className="text-sm text-yellow-400 flex items-center gap-1">
                    <FaStar /> {trainer.rating}
                  </p>
                  <p className="text-sm text-green-400">{trainer.status}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BMI;
