// import { useState } from "react";
// import {
//   FaEnvelope,
//   FaLock,
//   FaUser,
//   FaPhone,
//   FaEye,
//   FaEyeSlash,
// } from "react-icons/fa";

// const Loginnav = () => {
//   const [login, setLogin] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div
//       className="min-h-screen flex items-center justify-center bg-cover bg-center px-5"
//       style={{
//         backgroundImage:
//           "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600')",
//       }}
//     >
//       <div className="absolute inset-0 bg-black/80"></div>

//       <form className="relative bg-zinc-900/90 backdrop-blur-lg border border-orange-500 rounded-3xl shadow-2xl w-full max-w-md p-8">

//         {/* Logo */}

//         {/* <div className="flex justify-center mb-4">
//           <img
//             src="/logo."
//             alt="logo"
//             className="w-20 h-20 rounded-full border-2 border-orange-500"
//           />
//         </div> */}

//         <h1 className="text-4xl font-bold text-center text-white">
//           AARISE <span className="text-orange-500">5</span>
//         </h1>

//         <p className="text-center text-gray-400 mt-2 mb-8">
//           {login ? "Create Your Account" : "Welcome Back"}
//         </p>

//         {/* Name */}

//         {login && (
//           <div className="mb-4">
//             <label className="text-gray-300">Full Name</label>

//             <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
//               <FaUser className="text-orange-500" />

//               <input
//                 type="text"
//                 placeholder="Enter your name"
//                 className="w-full bg-transparent px-3 py-3 outline-none text-white"
//               />
//             </div>
//           </div>
//         )}

//         {/* Email */}

//         <div className="mb-4">
//           <label className="text-gray-300">Email</label>

//           <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
//             <FaEnvelope className="text-orange-500" />

//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="w-full bg-transparent px-3 py-3 outline-none text-white"
//             />
//           </div>
//         </div>

//         {/* Phone */}

//         {login && (
//           <div className="mb-4">
//             <label className="text-gray-300">Phone Number</label>

//             <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
//               <FaPhone className="text-orange-500" />

//               <input
//                 type="tel"
//                 placeholder="Enter phone number"
//                 className="w-full bg-transparent px-3 py-3 outline-none text-white"
//               />
//             </div>
//           </div>
//         )}

//         {/* Password */}

//         <div className="mb-4">
//           <label className="text-gray-300">Password</label>

//           <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
//             <FaLock className="text-orange-500" />

//             <input
//               type={showPassword ? "text" : "password"}
//               placeholder="Enter password"
//               className="w-full bg-transparent px-3 py-3 outline-none text-white"
//             />

//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//             >
//               {showPassword ? (
//                 <FaEyeSlash className="text-orange-500" />
//               ) : (
//                 <FaEye className="text-orange-500" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Confirm Password */}

//         {login && (
//           <div className="mb-6">
//             <label className="text-gray-300">Confirm Password</label>

//             <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
//               <FaLock className="text-orange-500" />

//               <input
//                 type="password"
//                 placeholder="Confirm password"
//                 className="w-full bg-transparent px-3 py-3 outline-none text-white"
//               />
//             </div>
//           </div>
//         )}

//         {/* Button */}

//         <button
//           className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-xl text-white font-bold text-lg transition duration-300"
//         >
//           {login ? "Create Account" : "Login"}
//         </button>

//         {/* Toggle */}

//         <p className="text-center text-gray-400 mt-6">
//           {login
//             ? "Already have an account?"
//             : "Don't have an account?"}

//           <span
//             onClick={() => setLogin(!login)}
//             className="text-orange-500 font-semibold cursor-pointer ml-2 hover:underline"
//           >
//             {login ? "Login" : "Sign Up"}
//           </span>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Loginnav


import { useState } from "react";
import axios from "axios";
import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

// const API_URL = "http://localhost:3000/api/users";
const API_URL = "https://aarise5-backend.onrender.com/api/products";

const Loginnav = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (isSignUp && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = isSignUp ? "register" : "login";

      const payload = isSignUp
        ? {
            name: formData.name.trim(),
            email: formData.email.trim(),
            password: formData.password,
          }
        : {
            email: formData.email.trim(),
            password: formData.password,
          };

      const response = await axios.post(`${API_URL}/${endpoint}`, payload);

      if (isSignUp) {
        setMessage(
          response.data.message ||
            "Account created successfully. Please log in."
        );

        setIsSignUp(false);

        setFormData({
          name: "",
          email: formData.email,
          password: "",
          confirmPassword: "",
        });
      } else {
        const token = response.data.token;

        if (token) {
          localStorage.setItem("aariseToken", token);
        }

        if (response.data.user) {
          localStorage.setItem(
            "aariseUser",
            JSON.stringify(response.data.user)
          );
        }

        setMessage(response.data.message || "Login successful!");

        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (err.response
            ? "The request failed. Please check your details and try again."
            : "Cannot connect to the backend. Make sure your server is running on port 3000.")
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp((previous) => !previous);
    setMessage("");
    setError("");
    setShowPassword(false);
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center px-5 py-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600')",
      }}
    >
      <div className="absolute inset-0 bg-black/80" />

      <form
        onSubmit={handleSubmit}
        className="relative bg-zinc-900/90 backdrop-blur-lg border border-orange-500 rounded-3xl shadow-2xl w-full max-w-md p-8"
      >
        <h1 className="text-4xl font-bold text-center text-white">
          AARISE <span className="text-orange-500">5</span>
        </h1>

        <p className="text-center text-gray-400 mt-2 mb-8">
          {isSignUp ? "Create Your Account" : "Welcome Back"}
        </p>

        {message && (
          <div
            role="status"
            className="mb-4 rounded-xl border border-green-700 bg-green-900/30 p-3 text-green-300"
          >
            {message}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-700 bg-red-900/30 p-3 text-red-300"
          >
            {error}
          </div>
        )}

        {isSignUp && (
          <div className="mb-4">
            <label htmlFor="name" className="text-gray-300">
              Full Name
            </label>

            <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
              <FaUser className="text-orange-500" />

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-transparent px-3 py-3 outline-none text-white"
              />
            </div>
          </div>
        )}

        <div className="mb-4">
          <label htmlFor="email" className="text-gray-300">
            Email
          </label>

          <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
            <FaEnvelope className="text-orange-500" />

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-transparent px-3 py-3 outline-none text-white"
            />
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="password" className="text-gray-300">
            Password
          </label>

          <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
            <FaLock className="text-orange-500" />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isSignUp ? "new-password" : "current-password"}
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
              className="w-full bg-transparent px-3 py-3 outline-none text-white"
            />

            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((previous) => !previous)}
              className="text-orange-500 p-1"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        {isSignUp && (
          <div className="mb-6">
            <label htmlFor="confirmPassword" className="text-gray-300">
              Confirm Password
            </label>

            <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
              <FaLock className="text-orange-500" />

              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full bg-transparent px-3 py-3 outline-none text-white"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed py-3 rounded-xl text-white font-bold text-lg transition duration-300"
        >
          {loading ? "Please wait..." : isSignUp ? "Create Account" : "Login"}
        </button>

        <p className="text-center text-gray-400 mt-6">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}

          <button
            type="button"
            onClick={toggleMode}
            className="text-orange-500 font-semibold ml-2 hover:underline"
          >
            {isSignUp ? "Login" : "Sign Up"}
          </button>
        </p>
      </form>
    </div>
  );
};

export default Loginnav;
