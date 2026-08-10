
import { useState } from "react";

const quizData = [
  { category: "Organs", question: "Which organ pumps blood?", options: ["Heart", "Liver", "Kidney", "Lungs"], answer: "Heart" },
  { category: "Organs", question: "Which organ controls the body?", options: ["Lungs", "Brain", "Heart", "Liver"], answer: "Brain" },
  { category: "Muscles", question: "Which is the largest muscle?", options: ["Biceps", "Gluteus Maximus", "Triceps", "Quadriceps"], answer: "Gluteus Maximus" },
  { category: "Bones", question: "Which is the longest bone?", options: ["Femur", "Tibia", "Radius", "Fibula"], answer: "Femur" },
  { category: "Nutrition", question: "Which nutrient builds muscles?", options: ["Protein", "Sugar", "Fat", "Salt"], answer: "Protein" },
  { category: "Gym Equipment", question: "Which equipment is used for cardio?", options: ["Dumbbell", "Barbell", "Treadmill", "Bench"], answer: "Treadmill" },
  { category: "Water", question: "How much water should you drink daily?", options: ["1L", "2L", "3L", "5L"], answer: "2L" },
  { category: "Calories", question: "Which helps in weight loss?", options: ["Calorie Deficit", "Calorie Surplus", "High Sugar", "High Fat"], answer: "Calorie Deficit" },
  { category: "Exercise", question: "Which improves heart health?", options: ["Cardio", "Strength Training", "Yoga", "Stretching"], answer: "Cardio" },
  { category: "Exercise", question: "Which builds muscle strength?", options: ["Cardio", "Strength Training", "Meditation", "Walking"], answer: "Strength Training" },
  // Add more until 20 questions...
];

const gradeSystem = (percentage) => {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 40) return "D";
  return "F";
};

const Bodyinfo= () => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [completed, setCompleted] = useState(false);

  const q = quizData[current];
  const progress = ((current + 1) / quizData.length) * 100;

  const checkAnswer = () => {
    if (!selected) {
      alert("Please choose an answer.");
      return;
    }
    setSubmitted(true);
    if (selected === q.answer) {
      setScore(score + 10);
      setCorrect(correct + 1);
    } else {
      setWrong(wrong + 1);
    }
  };

  const nextQuestion = () => {
    if (current === quizData.length - 1) {
      setCompleted(true);
      return;
    }
    setCurrent(current + 1);
    setSelected("");
    setSubmitted(false);
  };

  if (completed) {
    const percentage = Math.round((score / (quizData.length * 10)) * 100);
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-10">
        <h1 className="text-5xl font-bold text-orange-500 mb-4">🎉 Quiz Completed!</h1>
        <p className="text-2xl">Score: {score}</p>
        <p className="text-xl">Correct: {correct} | Wrong: {wrong}</p>
        <p className="text-xl">Percentage: {percentage}%</p>
        <p className="text-2xl font-bold text-orange-500">Grade: {gradeSystem(percentage)}</p>
        <div className="flex gap-4 mt-6">
          <button onClick={() => window.location.reload()} className="bg-orange-500 px-6 py-3 rounded-xl font-bold hover:bg-orange-600">Restart Quiz</button>
          <button onClick={() => setCompleted(false)} className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200">Back Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white py-10 px-5">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold">AARISE <span className="text-orange-500">Fitness IQ</span></h1>
        <p className="text-gray-400 mt-2">Test your fitness knowledge and earn points!</p>
        <div className="text-6xl mt-4">🧠</div>
      </div>

      {/* Dashboard */}
      <div className="grid md:grid-cols-4 gap-5 mb-8">
        <div className="bg-zinc-900 rounded-xl p-5 text-center"><h2 className="text-orange-500 font-bold">Score</h2><p className="text-2xl">{score}</p></div>
        <div className="bg-zinc-900 rounded-xl p-5 text-center"><h2 className="text-orange-500 font-bold">Correct</h2><p className="text-2xl">{correct}</p></div>
        <div className="bg-zinc-900 rounded-xl p-5 text-center"><h2 className="text-orange-500 font-bold">Wrong</h2><p className="text-2xl">{wrong}</p></div>
        <div className="bg-zinc-900 rounded-xl p-5 text-center"><h2 className="text-orange-500 font-bold">Question</h2><p className="text-2xl">{current + 1}/{quizData.length}</p></div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-zinc-800 rounded-full h-4 mb-8">
        <div className="bg-orange-500 h-4 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>

      {/* Quiz Section */}
      <div className="bg-zinc-900 rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-8">{q.question}</h2>
        <div className="grid gap-4">
          {q.options.map((option) => (
            <button
              key={option}
              onClick={() => !submitted && setSelected(option)}
              className={`p-4 rounded-xl border text-left transition ${
                selected === option ? "bg-orange-500 border-orange-500" : "bg-black border-zinc-700 hover:border-orange-500"
              }`}
              disabled={submitted}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="flex gap-5 mt-8">
          <button
            onClick={checkAnswer}
            disabled={submitted}
            className={`px-8 py-3 rounded-xl font-bold ${submitted ? "bg-gray-600 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600"}`}
          >
            Submit
          </button>
          <button
            onClick={nextQuestion}
            disabled={!submitted}
            className={`px-8 py-3 rounded-xl font-bold ${!submitted ? "bg-gray-600 cursor-not-allowed" : "bg-white text-black hover:bg-gray-200"}`}
          >
            Next
          </button>
        </div>

        {submitted && (
          <div className="mt-8 bg-black rounded-xl p-5 border border-orange-500">
            {selected === q.answer ? (
              <h2 className="text-2xl font-bold text-green-400">✅ Correct! +10 Points</h2>
            ) : (
              <h2 className="text-2xl font-bold text-red-400">❌ Wrong! Correct Answer: {q.answer}</h2>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bodyinfo;
