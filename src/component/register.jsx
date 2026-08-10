// import { useState } from "react";

// const Register = () => {
//     const [login,setlogin]=useState(false)
//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
//         <h2 className="text-2xl font-bold text-center mb-6">{login ? "Signup" :"Login"}</h2>
// {
//     login &&(

    
//         <div className="mb-2">
//           <label className="block text-gray-700 mb-2">Name</label>
//           <input
//             type="text"
//             placeholder="Enter your name"
//             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
//           />
//         </div>
// )
// }
//         <div className="mb-2">
//           <label className="block text-gray-700 mb-2">Email</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
//           />
//         </div>
// {
//     login && (

//           <div className="mb-2">
//           <label className="block text-gray-700 mb-2">Phone</label>
//           <input
//             type="tel"
//             placeholder="Enter your phone number"
//             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
//           />
//         </div>
// )
// }
  
//         <div className="mb-2">
//           <label className="block text-gray-700 mb-2">Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
//           />
//         </div>

// {
//     login && (

    
//         <div className="mb-6">
//           <label className="block text-gray-700 mb-2">Confirm Password</label>
//           <input
//             type="password"
//             placeholder="Confirm your password"
//             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
//           />
//         </div>
//         )
// }

//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200"
//         >
//          {login ? "Signup" :"Login"}
//         </button>
//       <p className="mx-15">{login ?"Already have an account??":"Create an Account ??"} <span onClick={()=>{
//         setlogin(!login)
//       }} className="text-blue-500">{!login ? "Signup":"Login"}</span></p>  
//       </form>
//     </div>
//   );
// };

// export default Register;


import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [login, setlogin] = useState(false);
  const navigate=useNavigate()
  const [formdata,setFormdata]=useState({
    name:"",
    email:"",
    phone:"",
    password:"",
    confirmpass:""
  })
const handlechnge = (e) => {
  // console.log("name",e.target.name)
  // console.log("value",e.target.value)
  setFormdata({
    ...formdata,
    [e.target.name]: e.target.value
  });
};

const handlesubmit = (e) => {
  e.preventDefault();

  if (login) {
    // REGISTER
    if (
      !formdata.name ||
      !formdata.email ||
      !formdata.phone ||
      !formdata.password ||
      !formdata.confirmpass
    ) {
      alert("Please fill all fields");
      return;
    }

    if (formdata.password !== formdata.confirmpass) {
      alert("Password and Confirm Password do not match");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formdata));

    alert("Registration successful!");
setlogin(!login)
   
  } 
  
  else {
    // LOGIN
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("No user found. Please register first.");
      return;
    }

    if (
      formdata.email === user.email &&
      formdata.password === user.password
    ) {
      alert("Login successful!");
      navigate("/")

      setFormdata({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmpass: ""
      });
    } 
    
    else {
      alert("Invalid email or password");
    }
  }
};
// const handlelogout=()=>{
//   localStorage.removeItem("user")
// }
  return (
    <div className="min-h-screen flex  items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100 px-4 py-10">

      <form className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 " onSubmit={handlesubmit}>


        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
            <span className="text-3xl">
              {login ? "👤" : "🔐"}
            </span>
          </div>

          <h2 className="text-4xl font-bold text-gray-800">
            {login ? "Create Account" : "Welcome Back"}
          </h2>

          <p className="text-gray-500 mt-2 text-lg">
            {login
              ? "Sign up to create your account"
              : "Login to continue to your account"}
          </p>
        </div>

        <div className="space-y-10">
          {login && (
            <div>
              <label className="block ml-4 text-lg font-semibold text-gray-700 mb-2"> Name</label>
              <input onChange={handlechnge} name="name" type="text" placeholder="Enter your name" value={formdata.name} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder-gray-400 h-9" />
            </div>
          )}<br></br>

          <div>
            <label className="block ml-4 text-lg font-semibold text-gray-700 mb-2">Email</label>
            <input onChange={handlechnge} name="email" type="email" placeholder="Enter your email" value={formdata.email} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder-gray-400 h-9" />
          </div><br></br>

          {login && (
            <div>
              <label className="block ml-4 text-lg font-semibold text-gray-700 mb-2">Phone</label>
              <input onChange={handlechnge} name="phone" type="tel" value={formdata.phone} placeholder="Enter your phone number" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder-gray-400 h-9" />
            </div>
          )}<br></br>

          <div>
            <label className="block ml-4 text-lg font-semibold text-gray-700 mb-2">Password </label>
            <input onChange={handlechnge} name="password" type="password" value={formdata.password} placeholder="Enter your password" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder-gray-400 h-9"
            />
          </div><br></br>

          {login && (
            <div>
              <label className="block ml-4 text-lg font-semibold text-gray-700 mb-2">Confirm Password</label>
              <input onChange={handlechnge} name="confirmpass" type="password" value={formdata.confirmpass} placeholder="Confirm your password" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder-gray-400 h-9" />
            </div>
          )}<br></br>

          <button type="submit" className="w-full py-3.5 mt-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-200 hover:from-blue-600 hover:to-purple-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 h-10">
            {login ? "Create Account" : "Login"}
          </button><br></br>

        </div>

        <div className="flex items-center gap-3 my-6">
          <div className="h-px flex-1 bg-gray-200"></div>
          <br></br>
          <span className="text-sm text-gray-400">OR</span>
          <div className="h-px flex-1 bg-gray-200"></div>
        </div>

        <p className="text-center text-lg text-gray-600">
          {login
            ? "Already have an account?"
            : "Don't have an account?"}<br></br>

          <span
            onClick={() => setlogin(!login)}
            className="ml-1 font-semibold text-blue-600 hover:text-purple-600 cursor-pointer transition"
          >
            {login ? "Login" : "Signup"}
          </span>
        </p>
{/* <button onClick={handlelogout}>logout</button> */}
      </form>
    </div>
  );
};

export default Register;
