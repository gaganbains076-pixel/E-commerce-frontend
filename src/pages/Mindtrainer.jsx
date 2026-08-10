// import { useState } from "react";

// const Mindtrainer = () => {
//   const [score, setScore] = useState(0);
//   const [message, setMessage] = useState("");
//   const [numberAnswer, setNumberAnswer] = useState("");
//   const [memoryAnswer, setMemoryAnswer] = useState("");
//   const [showMemory, setShowMemory] = useState(true);

//   const [logicQuestion, setLogicQuestion] = useState(0);
//   const [focusQuestion, setFocusQuestion] = useState(0);

//   const logicQuestions = [
//     {
//       question: "Which number comes next? 2, 4, 6, 8, ?",
//       options: ["9", "10", "12", "14"],
//       answer: "10",
//     },
//     {
//       question: "If you have 3 apples and take 2, how many do you have?",
//       options: ["1", "2", "3", "5"],
//       answer: "2",
//     },
//     {
//       question: "Which one does NOT belong?",
//       options: ["Brain", "Heart", "Lungs", "Dumbbell"],
//       answer: "Dumbbell",
//     },
//   ];

//   const focusQuestions = [
//     {
//       question: "Which word is different?",
//       options: ["TRAIN", "TRAIN", "BRAIN", "TRAIN"],
//       answer: "BRAIN",
//     },
//     {
//       question: "Which number is different?",
//       options: ["7", "7", "7", "9"],
//       answer: "9",
//     },
//     {
//       question: "Which one is a body part?",
//       options: ["Biceps", "Treadmill", "Dumbbell", "Mat"],
//       answer: "Biceps",
//     },
//   ];

//   const checkNumber = () => {
//     if (numberAnswer === "32") {
//       setScore(score + 10);
//       setMessage("🎉 Correct! Great thinking.");
//     } else {
//       setMessage("❌ Not quite. Try the next challenge!");
//     }

//     setNumberAnswer("");
//   };

//   const checkMemory = () => {
//     if (memoryAnswer.toLowerCase() === "brain") {
//       setScore(score + 10);
//       setMessage("🧠 Excellent memory!");
//     } else {
//       setMessage("❌ Incorrect. The answer was Brain.");
//     }

//     setMemoryAnswer("");
//     setShowMemory(false);
//   };

//   const checkLogic = (answer) => {
//     if (answer === logicQuestions[logicQuestion].answer) {
//       setScore(score + 10);
//       setMessage("✅ Correct!");
//     } else {
//       setMessage("❌ Wrong answer. Keep training!");
//     }

//     setTimeout(() => {
//       setLogicQuestion((prev) => (prev + 1) % logicQuestions.length);
//     }, 700);
//   };

//   const checkFocus = (answer) => {
//     if (answer === focusQuestions[focusQuestion].answer) {
//       setScore(score + 10);
//       setMessage("🎯 Excellent focus!");
//     } else {
//       setMessage("❌ Wrong answer. Try again!");
//     }

//     setTimeout(() => {
//       setFocusQuestion((prev) => (prev + 1) % focusQuestions.length);
//     }, 700);
//   };

//   const resetTrainer = () => {
//     setScore(0);
//     setMessage("");
//     setNumberAnswer("");
//     setMemoryAnswer("");
//     setShowMemory(true);
//     setLogicQuestion(0);
//     setFocusQuestion(0);
//   };

//   return (
//     <div className="min-h-screen bg-black text-white">

//       {/* HERO */}
//       <section className="px-6 py-16 text-center bg-gradient-to-b from-zinc-900 to-black">

//         <div className="max-w-4xl mx-auto">

//           <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-orange-500 flex items-center justify-center text-4xl">
//             🧠
//           </div>

//           <h1 className="text-4xl md:text-5xl font-bold mb-4">
//             AARISE{" "}
//             <span className="text-orange-500">
//               Mind Trainer
//             </span>
//           </h1>

//           <p className="text-gray-400 text-lg max-w-2xl mx-auto">
//             Train your memory, focus and logical thinking
//             through quick mental challenges.
//           </p>

//         </div>

//       </section>


//       {/* SCORE */}
//       <section className="px-6 -mt-6">

//         <div className="max-w-4xl mx-auto bg-zinc-900 border border-orange-500 rounded-2xl p-6 text-center shadow-xl">

//           <p className="text-gray-400 mb-2">
//             Your Mind Score
//           </p>

//           <h2 className="text-5xl font-bold text-orange-500">
//             {score}
//           </h2>

//           <p className="text-gray-500 mt-2">
//             Keep training your brain!
//           </p>

//         </div>

//       </section>


//       {/* MESSAGE */}
//       {message && (
//         <div className="max-w-4xl mx-auto px-6 mt-6">

//           <div className="bg-zinc-900 border border-orange-500 rounded-xl p-4 text-center text-lg">
//             {message}
//           </div>

//         </div>
//       )}


//       {/* CHALLENGES */}
//       <section className="max-w-6xl mx-auto px-6 py-12">

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


//           {/* MEMORY */}
//           <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 hover:border-orange-500 transition">

//             <div className="text-4xl mb-4">
//               🧠
//             </div>

//             <h2 className="text-2xl font-bold mb-2">
//               Memory Challenge
//             </h2>

//             <p className="text-gray-400 mb-5">
//               Remember the word and type it after hiding it.
//             </p>

//             {showMemory ? (

//               <div>

//                 <div className="bg-black border border-orange-500 rounded-xl p-5 text-center mb-4">

//                   <p className="text-sm text-gray-500 mb-2">
//                     Remember this word
//                   </p>

//                   <p className="text-3xl font-bold text-orange-500">
//                     BRAIN
//                   </p>

//                 </div>

//                 <button
//                   onClick={() => setShowMemory(false)}
//                   className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-semibold"
//                 >
//                   Hide Word
//                 </button>

//               </div>

//             ) : (

//               <div>

//                 <input
//                   type="text"
//                   value={memoryAnswer}
//                   onChange={(e) => setMemoryAnswer(e.target.value)}
//                   placeholder="Enter the word"
//                   className="w-full bg-black border border-zinc-700 focus:border-orange-500 outline-none rounded-lg px-4 py-3 mb-3"
//                 />

//                 <button
//                   onClick={checkMemory}
//                   className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-semibold"
//                 >
//                   Check Answer
//                 </button>

//               </div>

//             )}

//           </div>


//           {/* NUMBER */}
//           <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 hover:border-orange-500 transition">

//             <div className="text-4xl mb-4">
//               🔢
//             </div>

//             <h2 className="text-2xl font-bold mb-2">
//               Number Challenge
//             </h2>

//             <p className="text-gray-400 mb-5">
//               Find the next number in the sequence.
//             </p>

//             <div className="bg-black rounded-xl p-5 text-center mb-4">

//               <p className="text-3xl font-bold">
//                 2 → 4 → 8 → 16 → ?
//               </p>

//             </div>

//             <input
//               type="number"
//               value={numberAnswer}
//               onChange={(e) => setNumberAnswer(e.target.value)}
//               placeholder="Your answer"
//               className="w-full bg-black border border-zinc-700 focus:border-orange-500 outline-none rounded-lg px-4 py-3 mb-3"
//             />

//             <button
//               onClick={checkNumber}
//               className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-semibold"
//             >
//               Check Answer
//             </button>

//           </div>


//           {/* LOGIC */}
//           <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 hover:border-orange-500 transition">

//             <div className="text-4xl mb-4">
//               🧩
//             </div>

//             <h2 className="text-2xl font-bold mb-2">
//               Logic Challenge
//             </h2>

//             <p className="text-gray-400 mb-5">
//               Test your logical thinking.
//             </p>

//             <div className="bg-black rounded-xl p-5 mb-4">

//               <p className="font-semibold">
//                 {logicQuestions[logicQuestion].question}
//               </p>

//             </div>

//             <div className="grid grid-cols-2 gap-3">

//               {logicQuestions[logicQuestion].options.map((option) => (

//                 <button
//                   key={option}
//                   onClick={() => checkLogic(option)}
//                   className="border border-zinc-700 hover:border-orange-500 hover:bg-orange-500/10 rounded-lg py-3 transition"
//                 >
//                   {option}
//                 </button>

//               ))}

//             </div>

//           </div>


//           {/* FOCUS */}
//           <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 hover:border-orange-500 transition">

//             <div className="text-4xl mb-4">
//               🎯
//             </div>

//             <h2 className="text-2xl font-bold mb-2">
//               Focus Challenge
//             </h2>

//             <p className="text-gray-400 mb-5">
//               Find the different item as quickly as possible.
//             </p>

//             <div className="bg-black rounded-xl p-5 mb-4">

//               <p className="font-semibold">
//                 {focusQuestions[focusQuestion].question}
//               </p>

//             </div>

//             <div className="grid grid-cols-2 gap-3">

//               {focusQuestions[focusQuestion].options.map(
//                 (option, index) => (

//                   <button
//                     key={index}
//                     onClick={() => checkFocus(option)}
//                     className="border border-zinc-700 hover:border-orange-500 hover:bg-orange-500/10 rounded-lg py-3 transition"
//                   >
//                     {option}
//                   </button>

//                 )
//               )}

//             </div>

//           </div>

//         </div>


//         {/* RELAXATION */}
//         <div className="mt-8 bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-800">

//           <div className="text-4xl mb-4">
//             🫁
//           </div>

//           <h2 className="text-2xl font-bold mb-3">
//             Mind Relaxation
//           </h2>

//           <p className="text-gray-400 max-w-xl mx-auto mb-6">
//             Take a short break. Breathe slowly, relax your body
//             and prepare your mind for the next challenge.
//           </p>

//           <div className="flex justify-center gap-4 text-sm text-gray-300">

//             <span className="bg-black px-4 py-2 rounded-full">
//               Breathe In
//             </span>

//             <span className="bg-orange-500 px-4 py-2 rounded-full">
//               Hold
//             </span>

//             <span className="bg-black px-4 py-2 rounded-full">
//               Breathe Out
//             </span>

//           </div>

//         </div>


//         {/* RESET */}
//         <div className="text-center mt-10">

//           <button
//             onClick={resetTrainer}
//             className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-3 rounded-full font-semibold transition"
//           >
//             🔄 Reset Mind Trainer
//           </button>

//         </div>

//       </section>


//       {/* FOOTER MESSAGE */}
//       <section className="text-center px-6 pb-16">

//         <p className="text-gray-500">
//           Train your body. Train your mind.{" "}
//           <span className="text-orange-500 font-semibold">
//             Rise with AARISE.
//           </span>
//         </p>

//       </section>

//     </div>
//   );
// };

// export default Mindtrainer;


import { useEffect, useState } from "react";
import { FaBrain,  FaPuzzlePiece,FaBullseye,FaMemory,FaTh,FaWind } from "react-icons/fa";

const Mindtrainer = () => {
  // =========================================================
  // MAIN STATES
  // =========================================================

  const [score, setScore] = useState(0);
  const [activeGame, setActiveGame] = useState(null);
  const [message, setMessage] = useState("");

  const [challengeScore, setChallengeScore] = useState(0);
  const [challengeCorrect, setChallengeCorrect] = useState(0);
  const [challengeFinished, setChallengeFinished] = useState(false);

  // =========================================================
  // LOGIC - 20 QUESTIONS
  // =========================================================

  const logicQuestions = [
    {
      question: "Which number comes next? 2, 4, 6, 8, ?",
      options: ["9", "10", "12", "14"],
      answer: "10",
    },
    {
      question: "Which one does NOT belong?",
      options: ["Brain", "Heart", "Lungs", "Dumbbell"],
      answer: "Dumbbell",
    },
    {
      question: "If 5 + 5 = 10, then 10 + 10 = ?",
      options: ["15", "20", "25", "30"],
      answer: "20",
    },
    {
      question: "Which number comes next? 5, 10, 15, 20, ?",
      options: ["22", "25", "30", "35"],
      answer: "25",
    },
    {
      question: "Which is the odd one out?",
      options: ["Squat", "Push-up", "Running", "Dumbbell"],
      answer: "Dumbbell",
    },
    {
      question: "If 3 × 4 = 12, then 4 × 5 = ?",
      options: ["15", "18", "20", "25"],
      answer: "20",
    },
    {
      question: "Which number comes next? 1, 3, 5, 7, ?",
      options: ["8", "9", "10", "11"],
      answer: "9",
    },
    {
      question: "Which one is different?",
      options: ["Biceps", "Triceps", "Chest", "Treadmill"],
      answer: "Treadmill",
    },
    {
      question: "What is half of 20?",
      options: ["5", "8", "10", "12"],
      answer: "10",
    },
    {
      question: "Which number is greatest?",
      options: ["12", "18", "15", "9"],
      answer: "18",
    },
    {
      question: "Which comes next? 10, 20, 30, 40, ?",
      options: ["45", "50", "55", "60"],
      answer: "50",
    },
    {
      question: "Which one is NOT gym equipment?",
      options: ["Bench", "Barbell", "Treadmill", "Banana"],
      answer: "Banana",
    },
    {
      question: "If you have 3 sets of 5 reps, how many reps total?",
      options: ["8", "10", "15", "20"],
      answer: "15",
    },
    {
      question: "Which number comes next? 20, 18, 16, 14, ?",
      options: ["12", "11", "10", "8"],
      answer: "12",
    },
    {
      question: "Which one is different?",
      options: ["Yoga", "Meditation", "Stretching", "Dumbbell"],
      answer: "Dumbbell",
    },
    {
      question: "What is 100 - 25?",
      options: ["65", "70", "75", "80"],
      answer: "75",
    },
    {
      question: "Which number is even?",
      options: ["7", "11", "15", "18"],
      answer: "18",
    },
    {
      question: "If one bottle holds 1 litre, how many litres do 3 bottles hold?",
      options: ["2", "3", "4", "5"],
      answer: "3",
    },
    {
      question: "Which comes next? 3, 6, 9, 12, ?",
      options: ["14", "15", "16", "18"],
      answer: "15",
    },
    {
      question: "Which one is related to strength training?",
      options: ["Barbell", "Pillow", "Spoon", "Notebook"],
      answer: "Barbell",
    },
  ];

  const [logicIndex, setLogicIndex] = useState(0);

  // =========================================================
  // FOCUS - 20 QUESTIONS
  // =========================================================

  const focusQuestions = [
    {
      question: "Which word is different?",
      options: ["TRAIN", "TRAIN", "BRAIN", "TRAIN"],
      answer: "BRAIN",
    },
    {
      question: "Which number is different?",
      options: ["7", "7", "7", "9"],
      answer: "9",
    },
    {
      question: "Which one is a body part?",
      options: ["Biceps", "Treadmill", "Dumbbell", "Mat"],
      answer: "Biceps",
    },
    {
      question: "Which word is different?",
      options: ["MUSCLE", "MUSCLE", "MUSCLE", "MUSIC"],
      answer: "MUSIC",
    },
    {
      question: "Which number is different?",
      options: ["4", "4", "6", "4"],
      answer: "6",
    },
    {
      question: "Which one is gym equipment?",
      options: ["Barbell", "Apple", "Water", "Shoes"],
      answer: "Barbell",
    },
    {
      question: "Which word is different?",
      options: ["HEALTH", "HEALTH", "HEART", "HEALTH"],
      answer: "HEART",
    },
    {
      question: "Which number is different?",
      options: ["12", "12", "15", "12"],
      answer: "15",
    },
    {
      question: "Which one is NOT a body part?",
      options: ["Leg", "Arm", "Chest", "Treadmill"],
      answer: "Treadmill",
    },
    {
      question: "Which word is different?",
      options: ["FIT", "FIT", "FAT", "FIT"],
      answer: "FAT",
    },
    {
      question: "Which number is different?",
      options: ["21", "21", "23", "21"],
      answer: "23",
    },
    {
      question: "Which one is related to cardio?",
      options: ["Treadmill", "Barbell", "Dumbbell", "Bench"],
      answer: "Treadmill",
    },
    {
      question: "Which word is different?",
      options: ["YOGA", "YOGA", "YOGA", "YODA"],
      answer: "YODA",
    },
    {
      question: "Which number is different?",
      options: ["30", "30", "30", "35"],
      answer: "35",
    },
    {
      question: "Which one is a muscle?",
      options: ["Biceps", "Mat", "Bike", "Bottle"],
      answer: "Biceps",
    },
    {
      question: "Which word is different?",
      options: ["RUN", "RUN", "FUN", "RUN"],
      answer: "FUN",
    },
    {
      question: "Which number is different?",
      options: ["8", "8", "10", "8"],
      answer: "10",
    },
    {
      question: "Which one is NOT fitness related?",
      options: ["Workout", "Exercise", "Training", "Television"],
      answer: "Television",
    },
    {
      question: "Which word is different?",
      options: ["POWER", "POWER", "POWER", "TOWER"],
      answer: "TOWER",
    },
    {
      question: "Which one is used for running?",
      options: ["Treadmill", "Barbell", "Bench", "Kettlebell"],
      answer: "Treadmill",
    },
  ];

  const [focusIndex, setFocusIndex] = useState(0);

  // =========================================================
  // MEMORY - 20 ROUNDS
  // =========================================================

  const memoryItems = [
    ["💪", "🧠", "🏃", "🥗"],
    ["🏋️", "🧘", "💧", "🥊"],
    ["❤️", "🦵", "💪", "🏃"],
    ["🥗", "💧", "🧠", "🏋️"],
    ["🏃", "❤️", "🧘", "💪"],
    ["🥊", "🦵", "💧", "🧠"],
    ["🏋️", "❤️", "🥗", "🏃"],
    ["🧠", "💪", "💧", "🧘"],
    ["🦵", "🏃", "🥗", "❤️"],
    ["💧", "🏋️", "🧠", "🥊"],
    ["💪", "🥗", "🏃", "🧘"],
    ["❤️", "💧", "🦵", "🏋️"],
    ["🧠", "🥊", "💪", "🥗"],
    ["🏃", "💧", "❤️", "🧘"],
    ["🏋️", "🦵", "🥗", "🧠"],
    ["💪", "❤️", "🥊", "💧"],
    ["🧘", "🏃", "🧠", "🥗"],
    ["🦵", "💪", "🏋️", "❤️"],
    ["🥗", "🧠", "💧", "🏃"],
    ["🥊", "❤️", "🧘", "💪"],
  ];

  const [memoryIndex, setMemoryIndex] = useState(0);
  const [memoryVisible, setMemoryVisible] = useState(false);
  const [memoryQuestion, setMemoryQuestion] = useState(false);

  const startMemory = () => {
    setMemoryVisible(true);
    setMemoryQuestion(false);

    setTimeout(() => {
      setMemoryVisible(false);
      setMemoryQuestion(true);
    }, 3000);
  };

  const checkMemory = (answer) => {
    const correctAnswer = memoryItems[memoryIndex][2];

    handleAnswer(answer === correctAnswer);

    setMemoryQuestion(false);
    setMemoryVisible(false);
  };

  // =========================================================
  // WORD - 20 QUESTIONS
  // =========================================================

  const wordQuestions = [
    {
      letters: "S C I P E B",
      options: ["BICEPS", "SQUAT", "PRESS", "CHEST"],
      answer: "BICEPS",
    },
    {
      letters: "G H T E I W",
      options: ["WEIGHT", "HEIGHT", "FIGHT", "RIGHT"],
      answer: "WEIGHT",
    },
    {
      letters: "G O Y A",
      options: ["YOGA", "GYM", "GOAL", "RUN"],
      answer: "YOGA",
    },
    {
      letters: "C H E S T",
      options: ["CHEST", "CHEAT", "CHEER", "CHESS"],
      answer: "CHEST",
    },
    {
      letters: "S Q U A T",
      options: ["SQUAT", "SWEAT", "SQUAD", "SHEET"],
      answer: "SQUAT",
    },
    {
      letters: "M U S C L E",
      options: ["MUSCLE", "MUSCLEE", "MIDDLE", "MOBILE"],
      answer: "MUSCLE",
    },
    {
      letters: "B R A I N",
      options: ["BRAIN", "BRAND", "BRAINY", "TRAIN"],
      answer: "BRAIN",
    },
    {
      letters: "H E A L T H",
      options: ["HEALTH", "HEAT", "HEALTHY", "HEAL"],
      answer: "HEALTH",
    },
    {
      letters: "E X E R C I S E",
      options: ["EXERCISE", "EXTRA", "EXERCISE", "ENERGY"],
      answer: "EXERCISE",
    },
    {
      letters: "F I T N E S S",
      options: ["FITNESS", "FITNESS", "FIGHT", "FINISH"],
      answer: "FITNESS",
    },
    {
      letters: "T R A I N",
      options: ["TRAIN", "TRAIL", "TRAP", "TRIP"],
      answer: "TRAIN",
    },
    {
      letters: "P L A N K",
      options: ["PLANK", "PLANE", "PLANT", "PLATE"],
      answer: "PLANK",
    },
    {
      letters: "C A R D I O",
      options: ["CARDIO", "CARD", "CARGO", "CAR"],
      answer: "CARDIO",
    },
    {
      letters: "S T R E N G T H",
      options: ["STRENGTH", "STREET", "STRONG", "STRETCH"],
      answer: "STRENGTH",
    },
    {
      letters: "N U T R I T I O N",
      options: ["NUTRITION", "NATURAL", "NUTRIENT", "TRAINING"],
      answer: "NUTRITION",
    },
    {
      letters: "D U M B B E L L",
      options: ["DUMBBELL", "DUMBLE", "DUMB", "BARBELL"],
      answer: "DUMBBELL",
    },
    {
      letters: "B A R B E L L",
      options: ["BARBELL", "BASKET", "BATTLE", "BARS"],
      answer: "BARBELL",
    },
    {
      letters: "S P O R T",
      options: ["SPORT", "SHORT", "START", "SPOON"],
      answer: "SPORT",
    },
    {
      letters: "E N E R G Y",
      options: ["ENERGY", "ENTRY", "ENJOY", "EASY"],
      answer: "ENERGY",
    },
    {
      letters: "W O R K O U T",
      options: ["WORKOUT", "WORKER", "WORK", "WORLD"],
      answer: "WORKOUT",
    },
  ];

  const [wordIndex, setWordIndex] = useState(0);

  // =========================================================
  // VISUAL MEMORY - 20 PATTERNS
  // =========================================================

  const visualPatterns = [
    [1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0],
    [0, 1, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0],
    [1, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0],
    [0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0],
    [1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0],
    [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0],
    [1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0],
    [0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0],
    [1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
    [0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0],
    [1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0],
    [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
    [0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0],
    [1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1],
    [0, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 0],
    [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1],
    [0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
    [1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0],
  ];

  const [visualIndex, setVisualIndex] = useState(0);
  const [visualPattern, setVisualPattern] = useState(
    visualPatterns[0]
  );
  const [showPattern, setShowPattern] = useState(true);
  const [selectedBoxes, setSelectedBoxes] = useState([]);

  const startVisualMemory = () => {
    setVisualPattern(visualPatterns[visualIndex]);
    setShowPattern(true);
    setSelectedBoxes([]);

    setTimeout(() => {
      setShowPattern(false);
    }, 3000);
  };

  const selectBox = (index) => {
    if (showPattern) return;

    if (selectedBoxes.includes(index)) {
      setSelectedBoxes(
        selectedBoxes.filter((item) => item !== index)
      );
    } else {
      setSelectedBoxes([...selectedBoxes, index]);
    }
  };

  const checkVisualMemory = () => {
    const correctBoxes = visualPattern
      .map((value, index) =>
        value === 1 ? index : null
      )
      .filter((value) => value !== null);

    const correct =
      selectedBoxes.length === correctBoxes.length &&
      selectedBoxes.every((item) =>
        correctBoxes.includes(item)
      );

    handleAnswer(correct);

    setSelectedBoxes([]);
  };

  // =========================================================
  // REACTION - 20 ROUNDS
  // =========================================================

  const [reactionIndex, setReactionIndex] = useState(0);
  const [reactionStatus, setReactionStatus] =
    useState("ready");
  const [reactionStart, setReactionStart] =
    useState(null);
  const [reactionTime, setReactionTime] =
    useState(null);
  const [reactionTimeout, setReactionTimeout] =
    useState(null);

  const startReaction = () => {
    setReactionStatus("wait");
    setReactionTime(null);

    const delay =
      Math.floor(Math.random() * 3000) + 1500;

    const timeout = setTimeout(() => {
      setReactionStatus("click");
      setReactionStart(Date.now());
    }, delay);

    setReactionTimeout(timeout);
  };

  const clickReaction = () => {
    if (reactionStatus === "wait") {
      clearTimeout(reactionTimeout);

      setReactionStatus("ready");
      setMessage("❌ Too early! Wait for GO.");
      return;
    }

    if (reactionStatus === "click") {
      const time =
        (Date.now() - reactionStart) / 1000;

      setReactionTime(time.toFixed(2));
      setReactionStatus("result");

      const correct = time <= 1;

      handleAnswer(correct);
    }
  };

  // =========================================================
  // RESET YOUR MIND
  // =========================================================

  const [breathingPhase, setBreathingPhase] =
    useState("ready");

  const [breathingTime, setBreathingTime] =
    useState(0);

  const [inhaleTime, setInhaleTime] =
    useState(0);

  const [holdTime, setHoldTime] =
    useState(0);

  const [breathingStart, setBreathingStart] =
    useState(null);

  const [holdStart, setHoldStart] =
    useState(null);

  const [breathingTimer, setBreathingTimer] =
    useState(null);

  const startBreathing = () => {
    if (breathingPhase !== "ready") return;

    const start = Date.now();

    setBreathingStart(start);
    setBreathingPhase("inhale");

    const timer = setInterval(() => {
      const seconds =
        (Date.now() - start) / 1000;

      setBreathingTime(seconds);
      setInhaleTime(seconds);
    }, 10);

    setBreathingTimer(timer);
  };

  const startHold = () => {
    if (breathingPhase !== "inhale") return;

    clearInterval(breathingTimer);

    const now = Date.now();

    const inhaleDuration =
      (now - breathingStart) / 1000;

    setInhaleTime(inhaleDuration);
    setHoldStart(now);
    setBreathingPhase("hold");

    const timer = setInterval(() => {
      const seconds =
        (Date.now() - now) / 1000;

      setBreathingTime(
        inhaleDuration + seconds
      );

      setHoldTime(seconds);
    }, 10);

    setBreathingTimer(timer);
  };

  const stopBreathing = () => {
    if (breathingPhase !== "hold") return;

    clearInterval(breathingTimer);

    const now = Date.now();

    const holdDuration =
      (now - holdStart) / 1000;

    const total =
      inhaleTime + holdDuration;

    setHoldTime(holdDuration);
    setBreathingTime(total);

    setBreathingPhase("complete");
    setBreathingTimer(null);
  };

  const resetBreathing = () => {
    clearInterval(breathingTimer);

    setBreathingPhase("ready");
    setBreathingTime(0);
    setInhaleTime(0);
    setHoldTime(0);

    setBreathingStart(null);
    setHoldStart(null);
    setBreathingTimer(null);
  };

  // =========================================================
  // GENERIC ANSWER HANDLER
  // =========================================================

  const handleAnswer = (correct) => {
    if (correct) {
      setScore((prev) => prev + 10);
      setChallengeScore((prev) => prev + 10);
      setChallengeCorrect((prev) => prev + 1);
      setMessage("🎉 Correct! +10 points");
    } else {
      setMessage("❌ Wrong answer!");
    }

    setTimeout(() => {
      moveToNextQuestion();
    }, 900);
  };

  // =========================================================
  // MOVE TO NEXT QUESTION
  // =========================================================

  const moveToNextQuestion = () => {
    setMessage("");

    if (activeGame === "logic") {
      if (logicIndex === 19) {
        setChallengeFinished(true);
      } else {
        setLogicIndex((prev) => prev + 1);
      }
    }

    if (activeGame === "focus") {
      if (focusIndex === 19) {
        setChallengeFinished(true);
      } else {
        setFocusIndex((prev) => prev + 1);
      }
    }

    if (activeGame === "memory") {
      if (memoryIndex === 19) {
        setChallengeFinished(true);
      } else {
        setMemoryIndex((prev) => prev + 1);
      }
    }

    if (activeGame === "word") {
      if (wordIndex === 19) {
        setChallengeFinished(true);
      } else {
        setWordIndex((prev) => prev + 1);
      }
    }

    if (activeGame === "visual") {
      if (visualIndex === 19) {
        setChallengeFinished(true);
      } else {
        const nextIndex = visualIndex + 1;

        setVisualIndex(nextIndex);
        setVisualPattern(
          visualPatterns[nextIndex]
        );
        setShowPattern(true);
        setSelectedBoxes([]);
      }
    }

    if (activeGame === "reaction") {
      if (reactionIndex === 19) {
        setChallengeFinished(true);
      } else {
        setReactionIndex((prev) => prev + 1);
        setReactionStatus("ready");
        setReactionTime(null);
      }
    }
  };

  // =========================================================
  // START CHALLENGE
  // =========================================================

  const startGame = (gameId) => {
    setActiveGame(gameId);

    setChallengeScore(0);
    setChallengeCorrect(0);
    setChallengeFinished(false);
    setMessage("");

    setLogicIndex(0);
    setFocusIndex(0);
    setMemoryIndex(0);
    setWordIndex(0);
    setVisualIndex(0);

    setReactionIndex(0);
    setReactionStatus("ready");
    setReactionTime(null);

    setSelectedBoxes([]);
    setShowPattern(true);

    if (gameId === "visual") {
      setVisualPattern(visualPatterns[0]);
    }

    if (gameId === "memory") {
      setMemoryVisible(false);
      setMemoryQuestion(false);
    }
  };

  // =========================================================
  // PLAY AGAIN
  // =========================================================

  const playAgain = () => {
    if (activeGame) {
      startGame(activeGame);
    }
  };

  // =========================================================
  // RESET EVERYTHING
  // =========================================================

  const resetTrainer = () => {
    setScore(0);
    setActiveGame(null);
    setMessage("");

    setChallengeScore(0);
    setChallengeCorrect(0);
    setChallengeFinished(false);

    setLogicIndex(0);
    setFocusIndex(0);
    setMemoryIndex(0);
    setWordIndex(0);
    setVisualIndex(0);

    setReactionIndex(0);
    setReactionStatus("ready");
    setReactionTime(null);

    setSelectedBoxes([]);
    setShowPattern(true);

    resetBreathing();
  };

  // =========================================================
  // CLEAN UP TIMERS
  // =========================================================

  useEffect(() => {
    return () => {
      clearInterval(breathingTimer);
      clearTimeout(reactionTimeout);
    };
  }, [breathingTimer, reactionTimeout]);

  // =========================================================
  // GAME MENU
  // =========================================================

  const games = [
    {
      id: "logic",
      icon: "🧩",
      title: "Logic Challenge",
      description: "Test your reasoning and problem solving.",
    },
    {
      id: "focus",
      icon: "🎯",
      title: "Focus Challenge",
      description: "Find the different item quickly.",
    },
    {
      id: "memory",
      icon: "🧠",
      title: "Memory Challenge",
      description: "Remember objects and test your memory.",
    },
    {
      id: "reaction",
      icon: "⚡",
      title: "Reaction Challenge",
      description: "Test how quickly your mind reacts.",
    },
    {
      id: "word",
      icon: "🔤",
      title: "Word Challenge",
      description: "Unscramble fitness and health words.",
    },
    {
      id: "visual",
      icon: "👀",
      title: "Visual Memory",
      description: "Remember the correct positions.",
    },
  ];

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO */}

      <section className="bg-gradient-to-b from-zinc-900 to-black px-6 py-16 text-center">

        <div className="max-w-4xl mx-auto">

          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-orange-500 flex items-center justify-center text-4xl">
            🧠
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            AARISE{" "}
            <span className="text-orange-500">
              Mind Trainer
            </span>
          </h1>

          <p className="text-gray-400 text-lg">
            Train your mind. Improve your focus.
          </p>

        </div>

      </section>


      {/* SCORE */}

      <section className="px-6 -mt-8">

        <div className="max-w-3xl mx-auto bg-zinc-900 border border-orange-500 rounded-2xl p-6 text-center shadow-xl">

          <p className="text-gray-400">
            YOUR MIND SCORE
          </p>

          <h2 className="text-5xl font-bold text-orange-500 mt-2">
            {score}
          </h2>

          <p className="text-gray-500 mt-2">
            Maximum: 1200 points
          </p>

        </div>

      </section>


      {/* MESSAGE */}

      {message && (

        <div className="max-w-3xl mx-auto px-6 mt-6">

          <div className="bg-zinc-900 border border-orange-500 rounded-xl p-4 text-center">

            {message}

          </div>

        </div>

      )}


      {/* ACTIVE GAME */}

      {activeGame && (

        <section className="max-w-3xl mx-auto px-6 py-10">

          <button
            onClick={() => {
              setActiveGame(null);
              setChallengeFinished(false);
            }}
            className="text-orange-500 hover:text-orange-400 mb-6"
          >
            ← Back to Challenges
          </button>


          {/* PROGRESS */}

          {!challengeFinished && (
            <div className="mb-6">

              <div className="flex justify-between text-sm text-gray-400 mb-2">

                <span>
                  Question{" "}
                  {activeGame === "logic"
                    ? logicIndex + 1
                    : activeGame === "focus"
                    ? focusIndex + 1
                    : activeGame === "memory"
                    ? memoryIndex + 1
                    : activeGame === "word"
                    ? wordIndex + 1
                    : activeGame === "visual"
                    ? visualIndex + 1
                    : reactionIndex + 1}
                  /20
                </span>

                <span>
                  Score: {challengeScore}/200
                </span>

              </div>

              <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">

                <div
                  className="h-full bg-orange-500 transition-all duration-300"
                  style={{
                    width: `${
                      ((activeGame === "logic"
                        ? logicIndex
                        : activeGame === "focus"
                        ? focusIndex
                        : activeGame === "memory"
                        ? memoryIndex
                        : activeGame === "word"
                        ? wordIndex
                        : activeGame === "visual"
                        ? visualIndex
                        : reactionIndex) /
                        20) *
                      100
                    }%`,
                  }}
                />

              </div>

            </div>
          )}


          {/* COMPLETION SCREEN */}

          {challengeFinished ? (

            <div className="bg-zinc-900 border border-orange-500 rounded-2xl p-10 text-center">

              <div className="text-6xl mb-5">
                🏆
              </div>

              <h2 className="text-3xl font-bold mb-4">
                Challenge Complete!
              </h2>

              <p className="text-gray-400 mb-6">
                Great work! You completed all 20 rounds.
              </p>

              <div className="bg-black rounded-2xl p-6 mb-8">

                <p className="text-gray-400">
                  Your Challenge Score
                </p>

                <h3 className="text-5xl font-bold text-orange-500 mt-2">
                  {challengeScore}
                  <span className="text-xl text-gray-400">
                    /200
                  </span>
                </h3>

                <p className="text-gray-500 mt-3">
                  Correct Answers:{" "}
                  {challengeCorrect}/20
                </p>

              </div>

              <div className="flex justify-center gap-4 flex-wrap">

                <button
                  onClick={playAgain}
                  className="bg-orange-500 hover:bg-orange-600 px-7 py-3 rounded-full font-semibold"
                >
                  🔄 Play Again
                </button>

                <button
                  onClick={() => {
                    setActiveGame(null);
                    setChallengeFinished(false);
                  }}
                  className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-7 py-3 rounded-full font-semibold"
                >
                  ← Challenges
                </button>

              </div>

            </div>

          ) : (

            <>
              {/* LOGIC */}

              {activeGame === "logic" && (

                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

                  <h2 className="text-3xl font-bold mb-6">
                    🧩 Logic Challenge
                  </h2>

                  <div className="bg-black p-6 rounded-xl mb-6">

                    <p className="text-xl">
                      {logicQuestions[logicIndex].question}
                    </p>

                  </div>

                  <div className="grid grid-cols-2 gap-4">

                    {logicQuestions[logicIndex].options.map(
                      (option) => (

                        <button
                          key={option}
                          onClick={() =>
                            handleAnswer(
                              option ===
                                logicQuestions[
                                  logicIndex
                                ].answer
                            )
                          }
                          className="border border-zinc-700 hover:border-orange-500 hover:bg-orange-500/10 p-4 rounded-xl transition"
                        >
                          {option}
                        </button>

                      )
                    )}

                  </div>

                </div>

              )}


              {/* FOCUS */}

              {activeGame === "focus" && (

                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

                  <h2 className="text-3xl font-bold mb-6">
                    🎯 Focus Challenge
                  </h2>

                  <div className="bg-black p-6 rounded-xl mb-6">

                    <p className="text-xl">
                      {focusQuestions[focusIndex].question}
                    </p>

                  </div>

                  <div className="grid grid-cols-2 gap-4">

                    {focusQuestions[focusIndex].options.map(
                      (option, index) => (

                        <button
                          key={index}
                          onClick={() =>
                            handleAnswer(
                              option ===
                                focusQuestions[
                                  focusIndex
                                ].answer
                            )
                          }
                          className="border border-zinc-700 hover:border-orange-500 hover:bg-orange-500/10 p-4 rounded-xl transition"
                        >
                          {option}
                        </button>

                      )
                    )}

                  </div>

                </div>

              )}


              {/* MEMORY */}

              {activeGame === "memory" && (

                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">

                  <h2 className="text-3xl font-bold mb-6">
                    🧠 Memory Challenge
                  </h2>

                  {!memoryQuestion &&
                    !memoryVisible && (

                      <button
                        onClick={startMemory}
                        className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full font-semibold"
                      >
                        Start Memory Test
                      </button>

                    )}

                  {memoryVisible && (

                    <div>

                      <p className="text-gray-400 mb-5">
                        Remember these items!
                      </p>

                      <div className="flex justify-center gap-6 text-5xl flex-wrap">

                        {memoryItems[
                          memoryIndex
                        ].map((item, index) => (

                          <span key={index}>
                            {item}
                          </span>

                        ))}

                      </div>

                    </div>

                  )}

                  {memoryQuestion && (

                    <div>

                      <p className="mb-6 text-lg">
                        What was the 3rd item?
                      </p>

                      <div className="grid grid-cols-2 gap-4">

                        {[
                          "💪",
                          "🧠",
                          "🏃",
                          "🥗",
                        ].map((item) => (

                          <button
                            key={item}
                            onClick={() =>
                              checkMemory(item)
                            }
                            className="border border-zinc-700 hover:border-orange-500 text-4xl p-5 rounded-xl"
                          >
                            {item}
                          </button>

                        ))}

                      </div>

                    </div>

                  )}

                </div>

              )}


              {/* REACTION */}

              {activeGame === "reaction" && (

                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">

                  <h2 className="text-3xl font-bold mb-6">
                    ⚡ Reaction Challenge
                  </h2>

                  <p className="text-gray-400 mb-8">
                    Wait for the orange signal and click as quickly as possible.
                  </p>

                  <button
                    onClick={
                      reactionStatus === "ready"
                        ? startReaction
                        : clickReaction
                    }
                    className={`w-52 h-52 mx-auto rounded-full text-2xl font-bold transition
                    ${
                      reactionStatus === "click"
                        ? "bg-orange-500 hover:bg-orange-600"
                        : "bg-zinc-800 border border-zinc-700"
                    }`}
                  >

                    {reactionStatus === "ready" &&
                      "START"}

                    {reactionStatus === "wait" &&
                      "WAIT..."}

                    {reactionStatus === "click" &&
                      "CLICK!"}

                    {reactionStatus === "result" &&
                      `${reactionTime}s`}

                  </button>

                  {reactionStatus === "result" && (

                    <button
                      onClick={() => {
                        setReactionStatus("ready");
                        setReactionTime(null);
                      }}
                      className="mt-6 border border-orange-500 text-orange-500 px-5 py-2 rounded-full"
                    >
                      Next Round
                    </button>

                  )}

                </div>

              )}


              {/* WORD */}

              {activeGame === "word" && (

                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">

                  <h2 className="text-3xl font-bold mb-6">
                    🔤 Word Challenge
                  </h2>

                  <p className="text-gray-400 mb-5">
                    Unscramble this fitness word.
                  </p>

                  <div className="text-4xl font-bold text-orange-500 tracking-widest mb-8">
                    {wordQuestions[wordIndex].letters}
                  </div>

                  <div className="grid grid-cols-2 gap-4">

                    {wordQuestions[wordIndex].options.map(
                      (option) => (

                        <button
                          key={option}
                          onClick={() =>
                            handleAnswer(
                              option ===
                                wordQuestions[
                                  wordIndex
                                ].answer
                            )
                          }
                          className="border border-zinc-700 hover:border-orange-500 hover:bg-orange-500/10 p-4 rounded-xl"
                        >
                          {option}
                        </button>

                      )
                    )}

                  </div>

                </div>

              )}


              {/* VISUAL MEMORY */}

              {activeGame === "visual" && (

                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">

                  <h2 className="text-3xl font-bold mb-4">
                    👀 Visual Memory
                  </h2>

                  <p className="text-gray-400 mb-6">
                    Remember the orange positions.
                  </p>

                  <div className="grid grid-cols-4 gap-3 max-w-xs mx-auto mb-6">

                    {visualPattern.map(
                      (value, index) => (

                        <button
                          key={index}
                          onClick={() =>
                            selectBox(index)
                          }
                          className={`h-14 rounded-lg transition
                          ${
                            showPattern &&
                            value === 1
                              ? "bg-orange-500"
                              : !showPattern &&
                                selectedBoxes.includes(
                                  index
                                )
                              ? "bg-orange-500"
                              : "bg-zinc-800"
                          }`}
                        >
                        </button>

                      )
                    )}

                  </div>

                  {showPattern ? (

                    <button
                      onClick={() =>
                        setShowPattern(false)
                      }
                      className="bg-orange-500 px-7 py-3 rounded-full font-semibold"
                    >
                      Hide Pattern
                    </button>

                  ) : (

                    <button
                      onClick={checkVisualMemory}
                      className="bg-orange-500 px-7 py-3 rounded-full font-semibold"
                    >
                      Check Pattern
                    </button>

                  )}

                </div>

              )}

            </>

          )}

        </section>

      )}


      {/* CHALLENGE MENU */}

      {!activeGame && (

        <section className="max-w-6xl mx-auto px-6 py-12">

          <h2 className="text-3xl font-bold text-center mb-10">
            Choose Your Challenge
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {games.map((game) => (

              <div
                key={game.id}
                className="bg-zinc-900 border border-zinc-800 hover:border-orange-500 rounded-2xl p-7 text-center transition duration-300 hover:-translate-y-2"
              >

                <div className="text-5xl mb-5">
                  {game.icon}
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {game.title}
                </h3>

                <p className="text-gray-400 text-sm mb-6">
                  {game.description}
                </p>

                <button
                  onClick={() =>
                    startGame(game.id)
                  }
                  className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-full font-semibold"
                >
                  Start
                </button>

              </div>

            ))}

          </div>


          {/* =====================================================
              RESET YOUR MIND
          ===================================================== */}

          <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">

            <div className="text-4xl mb-4">
              🧘
            </div>

            <h2 className="text-2xl font-bold mb-3">
              Reset Your Mind
            </h2>

            <p className="text-gray-400 max-w-xl mx-auto">
              Slow down. Breathe. Reset your mind before your next challenge.
            </p>


            {/* TIMER */}

            <div className="bg-black rounded-2xl p-6 max-w-sm mx-auto mt-8 mb-8">

              <p className="text-gray-400 mb-2">

                {breathingPhase === "ready" &&
                  "Ready"}

                {breathingPhase === "inhale" &&
                  "Breathe In"}

                {breathingPhase === "hold" &&
                  "Hold"}

                {breathingPhase === "complete" &&
                  "Breathing Complete"}

              </p>

              <h3 className="text-5xl font-bold text-orange-500">

                {breathingTime.toFixed(2)}

                <span className="text-lg text-gray-400 ml-2">
                  sec
                </span>

              </h3>

            </div>


            {/* BREATHING BUTTONS */}

            <div className="flex flex-wrap justify-center gap-4">

              <button
                onClick={startBreathing}
                disabled={
                  breathingPhase !== "ready"
                }
                className="bg-orange-500 hover:bg-orange-600 disabled:bg-zinc-700 disabled:text-gray-500 px-6 py-3 rounded-full font-semibold transition"
              >
                🌬️ Breathe In
              </button>


              <button
                onClick={startHold}
                disabled={
                  breathingPhase !== "inhale"
                }
                className="bg-zinc-800 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white disabled:border-zinc-700 disabled:text-gray-500 px-6 py-3 rounded-full font-semibold transition"
              >
                Hold
              </button>


              <button
                onClick={stopBreathing}
                disabled={
                  breathingPhase !== "hold"
                }
                className="bg-zinc-800 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white disabled:border-zinc-700 disabled:text-gray-500 px-6 py-3 rounded-full font-semibold transition"
              >
                😮‍💨 Breathe Out
              </button>

            </div>


            {/* BREATHING RESULTS */}

            <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mt-8">

              <div className="bg-black rounded-xl p-4">

                <p className="text-gray-500 text-sm">
                  Breathe In
                </p>

                <p className="text-orange-500 font-bold text-xl">
                  {inhaleTime.toFixed(2)}s
                </p>

              </div>


              <div className="bg-black rounded-xl p-4">

                <p className="text-gray-500 text-sm">
                  Hold
                </p>

                <p className="text-orange-500 font-bold text-xl">
                  {holdTime.toFixed(2)}s
                </p>

              </div>


              <div className="bg-black rounded-xl p-4">

                <p className="text-gray-500 text-sm">
                  Total
                </p>

                <p className="text-orange-500 font-bold text-xl">
                  {breathingTime.toFixed(2)}s
                </p>

              </div>

            </div>


            {/* RESET TIMER */}

            <button
              onClick={resetBreathing}
              className="mt-8 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-2 rounded-full transition"
            >
              🔄 Reset Timer
            </button>

          </div>


          {/* RESET ENTIRE TRAINER */}

          <div className="text-center mt-10">

            <button
              onClick={resetTrainer}
              className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-3 rounded-full font-semibold transition"
            >
              🔄 Reset Mind Trainer
            </button>

          </div>

        </section>

      )}


      {/* FOOTER */}

      <div className="text-center pb-12 text-gray-500">

        Train your body.
        Train your mind.

        <span className="text-orange-500 font-semibold">
          {" "}Rise with AARISE.
        </span>

      </div>

    </div>
  );
};

export default Mindtrainer;