// import "./page.css"
// import { Link } from "react-router-dom"
// const Page=()=>{
//     return(
//         <div>
//             <ul className="a">
            
//               <Link to="/home"><li>Home</li></Link>  
//               <Link to="/about"> <li>About</li></Link> 
//                <Link to="/services">  <li>Services</li></Link> 
//                 <button className="btn">Login</button>
//             </ul>
//         </div>
//     )
// }
// export default Page






import { Link, NavLink } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import logo from "../assets/aarise-logo2.png";
import { useContext } from "react";
import { SearchContext } from "../context/SearchProvider";
const Page = () => {
  const { search, setSearch } = useContext(SearchContext);

  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-orange-500 shadow-lg">
      <div className="w-full flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="flex items-center mr-10">
          <img
    src={logo}
    alt="AARISE Logo"
    className="h-24 w-auto cursor-pointer hover:scale-105 transition duration-300"
/>
        </div>

        {/* Navigation */}
        <ul className="flex flex-1 justify-center items-center gap-10 text-white font-semibold text-[17px]">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 border-b-2 border-orange-500 pb-1"
                  : "hover:text-orange-500 transition-all duration-300"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 border-b-2 border-orange-500 pb-1"
                  : "hover:text-orange-500 transition-all duration-300"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/trainers"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 border-b-2 border-orange-500 pb-1"
                  : "hover:text-orange-500 transition-all duration-300"
              }
            >
              Trainers
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/membership"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 border-b-2 border-orange-500 pb-1"
                  : "hover:text-orange-500 transition-all duration-300"
              }
            >
              Membership
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-500 border-b-2 border-orange-500 pb-1"
                  : "hover:text-orange-500 transition-all duration-300"
              }
            >
              Contact
            </NavLink>
          </li>

        </ul>

        {/* Right Side */}
       <div className="flex items-center gap-5 ml-10">

          {/* Search */}
          <div className="flex items-center bg-zinc-900 border border-gray-700 rounded-full px-4 py-2 focus-within:border-orange-500 transition">

            <FaSearch className="text-gray-400" />

            {/* <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-white placeholder-gray-400 px-3 w-40"
            /> */}
            <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
           className="bg-transparent outline-none text-white placeholder-gray-400 px-3 w-40"
            />


          </div>

          {/* Login */}
          <Link to="/loginnav">
          <button className="border border-orange-500 text-orange-500 px-5 py-2 rounded-full font-medium transition-all duration-300 hover:bg-orange-500 hover:text-white">
            Login
          </button>
          </Link>

          {/* Join */}
          <button className="bg-orange-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg transition-all duration-300 hover:bg-orange-600 hover:scale-105">
            Join Now
          </button>

        </div>

      </div>
    </nav>
  );
};

export default Page;

