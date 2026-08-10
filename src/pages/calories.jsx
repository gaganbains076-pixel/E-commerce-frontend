import { useState } from "react";

const Calories = () => {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState("1.2");

  const [result, setResult] = useState(null);

  const calculateCalories = () => {
    if (!age || !feet || !weight) {
      alert("Please fill all fields.");
      return;
    }

    const height =
      Number(feet) * 30.48 + Number(inches) * 2.54;

    let bmr = 0;

    if (gender === "male") {
      bmr =
        10 * weight +
        6.25 * height -
        5 * age +
        5;
    } else {
      bmr =
        10 * weight +
        6.25 * height -
        5 * age -
        161;
    }

    const maintain = Math.round(
      bmr * Number(activity)
    );

    setResult({
      maintain,
      loss: maintain - 500,
      gain: maintain + 500,
    });
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-6">

      <div className="bg-zinc-900 w-full max-w-xl rounded-3xl p-8">

        <h1 className="text-4xl font-bold text-center mb-8">
          Daily
          <span className="text-orange-500">
            {" "}Calories
          </span>
          {" "}Calculator
        </h1>

        <input
          type="number"
          placeholder="Age"
          className="w-full p-3 rounded-lg bg-black border border-gray-700 mb-4"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <select
          className="w-full p-3 rounded-lg bg-black border border-gray-700 mb-4"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <div className="grid grid-cols-2 gap-4 mb-4">

          <input
            type="number"
            placeholder="Feet"
            className="p-3 rounded-lg bg-black border border-gray-700"
            value={feet}
            onChange={(e) => setFeet(e.target.value)}
          />

          <input
            type="number"
            placeholder="Inches"
            className="p-3 rounded-lg bg-black border border-gray-700"
            value={inches}
            onChange={(e) => setInches(e.target.value)}
          />

        </div>

        <input
          type="number"
          placeholder="Weight (kg)"
          className="w-full p-3 rounded-lg bg-black border border-gray-700 mb-4"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <select
          className="w-full p-3 rounded-lg bg-black border border-gray-700 mb-6"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
        >
          <option value="1.2">Little or No Exercise</option>
          <option value="1.375">Light Exercise</option>
          <option value="1.55">Moderate Exercise</option>
          <option value="1.725">Heavy Exercise</option>
          <option value="1.9">Athlete</option>
        </select>

        <button
          onClick={calculateCalories}
          className="w-full bg-orange-500 py-3 rounded-lg font-bold hover:bg-orange-600"
        >
          Calculate
        </button>

        {result && (
          <div className="mt-8 bg-black rounded-xl p-6">

            <h2 className="text-2xl text-orange-500 font-bold mb-5">
              Your Daily Calories
            </h2>

            <p className="mb-2">
              🔥 Maintain Weight:
              <span className="text-orange-500 font-bold">
                {" "}{result.maintain} kcal
              </span>
            </p>

            <p className="mb-2">
              📉 Weight Loss:
              <span className="text-orange-500 font-bold">
                {" "}{result.loss} kcal
              </span>
            </p>

            <p className="mb-6">
              📈 Weight Gain:
              <span className="text-orange-500 font-bold">
                {" "}{result.gain} kcal
              </span>
            </p>

            <hr className="mb-5"/>

            <h3 className="text-xl font-bold text-orange-500">
              Diet Suggestion
            </h3>

            <p className="text-gray-300">
              • Oats or Eggs for Breakfast
              <br/>
              • Rice + Paneer/Chicken for Lunch
              <br/>
              • Vegetables + Chapati for Dinner
            </p>

            <h3 className="text-xl font-bold text-orange-500 mt-6">
              Workout
            </h3>

            <p className="text-gray-300">
              • 45–60 min Workout
              <br/>
              • 5 Days / Week
              <br/>
              • Cardio + Strength Training
            </p>

            <h3 className="text-xl font-bold text-orange-500 mt-6">
              Recommended Coach
            </h3>

            <p className="text-gray-300">
              General Fitness Coach
            </p>

          </div>
        )}

      </div>

    </div>
  );
};

export default Calories;