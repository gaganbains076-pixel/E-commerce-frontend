// import { useState } from "react";

// const Water = () => {
//   // User inputs
//   const [age, setAge] = useState("");
//   const [gender, setGender] = useState("male");
//   const [weight, setWeight] = useState("");
//   const [feet, setFeet] = useState("");
//   const [inches, setInches] = useState("");
//   const [activity, setActivity] = useState("1.2");
//   const [weather, setWeather] = useState("normal");

//   // Results
//   const [dailyGoal, setDailyGoal] = useState(null);
//   const [bottleSize, setBottleSize] = useState(500);
//   const [drank, setDrank] = useState(0);

//   // Smart calculation
//   const calculateWater = () => {
//     if (!age || !weight || !feet) {
//       alert("Please fill all required fields.");
//       return;
//     }

//     const height = Number(feet) * 30.48 + Number(inches || 0) * 2.54;

//     // Base water intake: 35 ml per kg
//     let waterMl = Number(weight) * 35;

//     // Adjust for activity
//     waterMl *= Number(activity);

//     // Adjust for weather
//     if (weather === "hot") waterMl += 1000;
//     if (weather === "cold") waterMl -= 500;

//     setDailyGoal(Math.round(waterMl));
//     setDrank(0);
//   };

//   // Progress
//   const progress = dailyGoal ? Math.min((drank / dailyGoal) * 100, 100) : 0;

//   // Add bottle
//   const drinkBottle = () => {
//     setDrank((prev) => Math.min(prev + bottleSize, dailyGoal));
//   };

//   return (
//     <div className="min-h-screen bg-black text-white p-6 flex justify-center">
//       <div className="bg-zinc-900 w-full max-w-2xl rounded-3xl p-8">
//         <h1 className="text-4xl font-bold text-center mb-8">
//           AARISE <span className="text-blue-400">Smart Water</span> Calculator
//         </h1>

//         {/* Personal Details */}
//         <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} className="w-full p-3 mb-4 rounded-lg bg-black border border-gray-700"/>
//         <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full p-3 mb-4 rounded-lg bg-black border border-gray-700">
//           <option value="male">Male</option>
//           <option value="female">Female</option>
//         </select>
//         <input type="number" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full p-3 mb-4 rounded-lg bg-black border border-gray-700"/>
//         <div className="grid grid-cols-2 gap-4 mb-4">
//           <input type="number" placeholder="Feet" value={feet} onChange={(e) => setFeet(e.target.value)} className="p-3 rounded-lg bg-black border border-gray-700"/>
//           <input type="number" placeholder="Inches" value={inches} onChange={(e) => setInches(e.target.value)} className="p-3 rounded-lg bg-black border border-gray-700"/>
//         </div>
//         <select value={activity} onChange={(e) => setActivity(e.target.value)} className="w-full p-3 mb-4 rounded-lg bg-black border border-gray-700">
//           <option value="1.2">Little/No Exercise</option>
//           <option value="1.375">Light Exercise</option>
//           <option value="1.55">Moderate Exercise</option>
//           <option value="1.725">Heavy Exercise</option>
//           <option value="1.9">Athlete</option>
//         </select>
//         <select value={weather} onChange={(e) => setWeather(e.target.value)} className="w-full p-3 mb-6 rounded-lg bg-black border border-gray-700">
//           <option value="cold">Cold ❄️</option>
//           <option value="normal">Normal 🌤</option>
//           <option value="hot">Hot ☀️</option>
//         </select>

//         <button onClick={calculateWater} className="w-full bg-blue-500 py-3 rounded-lg font-bold hover:bg-blue-600">
//           Calculate
//         </button>

//         {dailyGoal && (
//           <div className="mt-8">
//             {/* Daily Goal */}
//             <h2 className="text-2xl font-bold text-blue-400 mb-4">Daily Water Goal</h2>
//             <p className="text-lg">💧 {dailyGoal / 1000} Litres</p>

//             {/* Bottle Size */}
//             <h3 className="text-xl font-bold text-blue-400 mt-6">Bottle Size</h3>
//             <select value={bottleSize} onChange={(e) => setBottleSize(Number(e.target.value))} className="w-full p-3 rounded-lg bg-black border border-gray-700 mt-2">
//               <option value={250}>250 ml</option>
//               <option value={500}>500 ml</option>
//               <option value={750}>750 ml</option>
//               <option value={1000}>1 Litre</option>
//             </select>

//             {/* Bottles Needed */}
//             <p className="mt-4">Need: {Math.ceil(dailyGoal / bottleSize)} Bottles Today</p>

//             {/* Progress Bar */}
//             <div className="mt-6">
//               <div className="w-full bg-gray-700 rounded-full h-6">
//                 <div className="bg-blue-500 h-6 rounded-full" style={{ width: `${progress}%` }}></div>
//               </div>
//               <p className="mt-2">{Math.round(progress)}% Complete</p>
//             </div>

//             {/* Drink One Bottle */}
//             <button onClick={drinkBottle} className="mt-6 w-full bg-green-500 py-3 rounded-lg font-bold hover:bg-green-600">
//               + Drink One Bottle
//             </button>

//             {/* Remaining Water */}
//             <h3 className="text-xl font-bold text-blue-400 mt-6">Remaining Water</h3>
//             <p>Goal: {dailyGoal} ml</p>
//             <p>Drank: {drank} ml</p>
//             <p>Remaining: {dailyGoal - drank} ml</p>

//             {/* Hydration Score */}
//             <h3 className="text-xl font-bold text-blue-400 mt-6">Hydration Score</h3>
//             <p>⭐⭐⭐⭐☆</p>
//             <p>82/100 - Good</p>

//             {/* Smart Tips */}
//             <h3 className="text-xl font-bold text-blue-400 mt-6">Smart Health Tips</h3>
//             <ul className="list-disc ml-6">
//               <li>Drink water before meals.</li>
//               <li>Carry a bottle.</li>
//               <li>Reduce sugary drinks.</li>
//               <li>Drink after exercise.</li>
//             </ul>

//             {/* Dehydration Warning */}
//             <h3 className="text-xl font-bold text-red-400 mt-6">⚠ Dehydration Warning</h3>
//             <ul className="list-disc ml-6">
//               <li>Headache</li>
//               <li>Dry Lips</li>
//               <li>Dark Urine</li>
//               <li>Fatigue</li>
//               <li>Dizziness</li>
//             </ul>

//             {/* Hydrating Foods */}
//             <h3 className="text-xl font-bold text-blue-400 mt-6">🍉 Hydrating Foods</h3>
//             <p>Watermelon, Cucumber, Strawberry, Orange, Lettuce</p>

//             {/* Daily Challenge */}
//             <h3 className="text-xl font-bold text-blue-400 mt-6">Daily Challenge</h3>
//             <p>Finish your first litre before 12 PM. Reward: +20 AARISE Points</p>

//             {/* Motivation */}
//             <h3 className="text-xl font-bold text-blue-400 mt-6">Motivation</h3>
//             <p>Small sips throughout the day create big health improvements.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Water;


import { useState } from "react";

const Water = () => {
  // User inputs
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [activity, setActivity] = useState("1.2");
  const [weather, setWeather] = useState("normal");

  // Results
  const [dailyGoal, setDailyGoal] = useState(null);
  const [bottleSize, setBottleSize] = useState(500);
  const [drank, setDrank] = useState(0);

  // Smart calculation
  const calculateWater = () => {
    if (!age || !weight || !feet) {
      alert("Please fill all required fields.");
      return;
    }

    // Height (kept for future use)
    Number(feet) * 30.48 + Number(inches || 0) * 2.54;

    // Base water intake
    let waterMl = Number(weight) * 35;

    // Activity adjustment
    waterMl *= Number(activity);

    // Weather adjustment
    if (weather === "hot") waterMl += 1000;
    if (weather === "cold") waterMl -= 500;

    setDailyGoal(Math.round(waterMl));
    setDrank(0);
  };

  const progress = dailyGoal
    ? Math.min((drank / dailyGoal) * 100, 100)
    : 0;

  const drinkBottle = () => {
    setDrank((prev) => Math.min(prev + bottleSize, dailyGoal));
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-6">
      <div className="w-full max-w-3xl bg-[#111111] border border-orange-500/30 rounded-3xl shadow-2xl shadow-orange-500/20 p-8">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-8">
          AARISE{" "}
          <span className="text-orange-500">
            Smart Water Calculator
          </span>
        </h1>

        {/* Personal Details */}
        <h2 className="text-2xl text-orange-500 font-bold mb-5">
          Personal Details
        </h2>

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-[#1a1a1a] border border-orange-500/30 focus:border-orange-500 focus:outline-none"
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-[#1a1a1a] border border-orange-500/30 focus:border-orange-500 focus:outline-none"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-[#1a1a1a] border border-orange-500/30 focus:border-orange-500 focus:outline-none"
        />

        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="number"
            placeholder="Feet"
            value={feet}
            onChange={(e) => setFeet(e.target.value)}
            className="p-3 rounded-xl bg-[#1a1a1a] border border-orange-500/30 focus:border-orange-500 focus:outline-none"
          />

          <input
            type="number"
            placeholder="Inches"
            value={inches}
            onChange={(e) => setInches(e.target.value)}
            className="p-3 rounded-xl bg-[#1a1a1a] border border-orange-500/30 focus:border-orange-500 focus:outline-none"
          />
        </div>

        <select
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-[#1a1a1a] border border-orange-500/30 focus:border-orange-500 focus:outline-none"
        >
          <option value="1.2">Little / No Exercise</option>
          <option value="1.375">Light Exercise</option>
          <option value="1.55">Moderate Exercise</option>
          <option value="1.725">Heavy Exercise</option>
          <option value="1.9">Athlete</option>
        </select>

        <select
          value={weather}
          onChange={(e) => setWeather(e.target.value)}
          className="w-full p-3 mb-6 rounded-xl bg-[#1a1a1a] border border-orange-500/30 focus:border-orange-500 focus:outline-none"
        >
          <option value="cold">Cold ❄️</option>
          <option value="normal">Normal 🌤</option>
          <option value="hot">Hot ☀️</option>
        </select>

        <button
          onClick={calculateWater}
          className="w-full bg-orange-500 hover:bg-orange-600 transition duration-300 py-3 rounded-xl font-bold text-lg"
        >
          Calculate Water Intake
        </button>

        {dailyGoal && (
          <div className="mt-10">

            {/* Daily Goal */}
            <h2 className="text-2xl font-bold text-orange-500 mb-3">
              Daily Water Goal
            </h2>

            <p className="text-3xl font-bold text-white">
              💧 {(dailyGoal / 1000).toFixed(1)} Litres
            </p>

            {/* Bottle Size */}
            <h2 className="text-2xl font-bold text-orange-500 mt-8 mb-3">
              Bottle Size
            </h2>

            <select
              value={bottleSize}
              onChange={(e) => setBottleSize(Number(e.target.value))}
              className="w-full p-3 rounded-xl bg-[#1a1a1a] border border-orange-500/30"
            >
              <option value={250}>250 ml</option>
              <option value={500}>500 ml</option>
              <option value={750}>750 ml</option>
              <option value={1000}>1 Litre</option>
            </select>

            <p className="mt-4 text-lg">
              🍼 Bottles Needed Today:{" "}
              <span className="text-orange-400 font-bold">
                {Math.ceil(dailyGoal / bottleSize)}
              </span>
            </p>

            {/* Progress */}
            <h2 className="text-2xl font-bold text-orange-500 mt-8 mb-3">
              Today's Progress
            </h2>

            <div className="w-full h-6 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-500 to-amber-400 h-6 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <p className="mt-3 text-center text-lg font-semibold">
              {Math.round(progress)}% Complete
            </p>

            <button
              onClick={drinkBottle}
              className="mt-6 w-full bg-orange-500 hover:bg-orange-600 transition duration-300 py-3 rounded-xl font-bold"
            >
              + Drink One Bottle
            </button>

            {/* Remaining */}
            <h2 className="text-2xl font-bold text-orange-500 mt-8 mb-3">
              Remaining Water
            </h2>

            <div className="space-y-2 text-lg">
              <p>Goal : {dailyGoal} ml</p>
              <p>Drank : {drank} ml</p>
              <p className="text-orange-400 font-bold">
                Remaining : {dailyGoal - drank} ml
              </p>
            </div>

            {/* Hydration Score */}
            <div className="mt-8 bg-[#1a1a1a] border border-orange-500/30 rounded-xl p-5">
              <h2 className="text-2xl font-bold text-orange-500">
                Hydration Score
              </h2>

              <div className="text-4xl text-yellow-400 mt-2">
                ★★★★☆
              </div>

              <p className="text-2xl text-orange-400 font-bold mt-2">
                82 / 100
              </p>

              <p className="text-gray-300">
                Good Hydration
              </p>
            </div>

            {/* Tips */}
            <div className="mt-8 bg-[#1a1a1a] border border-orange-500/30 rounded-xl p-5">
              <h2 className="text-2xl font-bold text-orange-500">
                Smart Health Tips
              </h2>

              <ul className="list-disc ml-6 mt-3 space-y-2 text-gray-300">
                <li>Drink water before every meal.</li>
                <li>Always carry a water bottle.</li>
                <li>Reduce sugary drinks.</li>
                <li>Drink water after workouts.</li>
                <li>Take small sips throughout the day.</li>
              </ul>
            </div>

            {/* Warning */}
            <div className="mt-8 bg-red-900/20 border border-red-500 rounded-xl p-5">
              <h2 className="text-2xl font-bold text-red-400">
                ⚠ Dehydration Warning
              </h2>

              <ul className="list-disc ml-6 mt-3 space-y-2">
                <li>Headache</li>
                <li>Dry Lips</li>
                <li>Dark Urine</li>
                <li>Fatigue</li>
                <li>Dizziness</li>
              </ul>
            </div>

            {/* Foods */}
            <div className="mt-8 bg-[#1a1a1a] border border-orange-500/30 rounded-xl p-5">
              <h2 className="text-2xl font-bold text-orange-500">
                🍉 Hydrating Foods
              </h2>

              <p className="mt-3 text-gray-300">
                Watermelon, Cucumber, Orange, Strawberry,
                Lettuce, Tomato, Coconut Water.
              </p>
            </div>

            {/* Challenge */}
            <div className="mt-8 bg-orange-500/10 border border-orange-500 rounded-xl p-5">
              <h2 className="text-2xl font-bold text-orange-500">
                Daily Challenge
              </h2>

              <p className="mt-3 text-gray-300">
                Finish your first litre before 12 PM.
              </p>

              <p className="text-orange-400 font-bold mt-2">
                🎁 Reward: +20 AARISE Points
              </p>
            </div>

            {/* Motivation */}
            <div className="mt-8 bg-orange-500/10 border border-orange-500 rounded-xl p-5">
              <h2 className="text-2xl font-bold text-orange-500">
                Motivation
              </h2>

              <p className="mt-3 text-gray-300 italic">
                "Every sip brings you closer to a healthier, stronger version of yourself."
              </p>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Water;