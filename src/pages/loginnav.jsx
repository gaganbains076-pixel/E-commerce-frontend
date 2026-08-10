import { useState } from "react";
import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaPhone,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const Loginnav = () => {
  const [login, setLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-5"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600')",
      }}
    >
      <div className="absolute inset-0 bg-black/80"></div>

      <form className="relative bg-zinc-900/90 backdrop-blur-lg border border-orange-500 rounded-3xl shadow-2xl w-full max-w-md p-8">

        {/* Logo */}

        {/* <div className="flex justify-center mb-4">
          <img
            src="/logo."
            alt="logo"
            className="w-20 h-20 rounded-full border-2 border-orange-500"
          />
        </div> */}

        <h1 className="text-4xl font-bold text-center text-white">
          AARISE <span className="text-orange-500">5</span>
        </h1>

        <p className="text-center text-gray-400 mt-2 mb-8">
          {login ? "Create Your Account" : "Welcome Back"}
        </p>

        {/* Name */}

        {login && (
          <div className="mb-4">
            <label className="text-gray-300">Full Name</label>

            <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
              <FaUser className="text-orange-500" />

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-transparent px-3 py-3 outline-none text-white"
              />
            </div>
          </div>
        )}

        {/* Email */}

        <div className="mb-4">
          <label className="text-gray-300">Email</label>

          <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
            <FaEnvelope className="text-orange-500" />

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent px-3 py-3 outline-none text-white"
            />
          </div>
        </div>

        {/* Phone */}

        {login && (
          <div className="mb-4">
            <label className="text-gray-300">Phone Number</label>

            <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
              <FaPhone className="text-orange-500" />

              <input
                type="tel"
                placeholder="Enter phone number"
                className="w-full bg-transparent px-3 py-3 outline-none text-white"
              />
            </div>
          </div>
        )}

        {/* Password */}

        <div className="mb-4">
          <label className="text-gray-300">Password</label>

          <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
            <FaLock className="text-orange-500" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              className="w-full bg-transparent px-3 py-3 outline-none text-white"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <FaEyeSlash className="text-orange-500" />
              ) : (
                <FaEye className="text-orange-500" />
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password */}

        {login && (
          <div className="mb-6">
            <label className="text-gray-300">Confirm Password</label>

            <div className="flex items-center bg-zinc-800 rounded-xl mt-2 px-3">
              <FaLock className="text-orange-500" />

              <input
                type="password"
                placeholder="Confirm password"
                className="w-full bg-transparent px-3 py-3 outline-none text-white"
              />
            </div>
          </div>
        )}

        {/* Button */}

        <button
          className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-xl text-white font-bold text-lg transition duration-300"
        >
          {login ? "Create Account" : "Login"}
        </button>

        {/* Toggle */}

        <p className="text-center text-gray-400 mt-6">
          {login
            ? "Already have an account?"
            : "Don't have an account?"}

          <span
            onClick={() => setLogin(!login)}
            className="text-orange-500 font-semibold cursor-pointer ml-2 hover:underline"
          >
            {login ? "Login" : "Sign Up"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Loginnav