// import { Link } from "react-router-dom"
// import "./Nav.css"
// import { useContext } from "react"
// import { SearchContext } from "../Searchprovider"
// const Nav=()=>{
//     const {search,setSearch}=useContext(SearchContext)
//     return(

// <div>
//     <ul className="a">
//     <Link to="/">   <img src="" alt="uguj" /></Link> 
//       <Link to="effect"> <li>effect</li></Link>
//       <Link to="/about"><li>About</li></Link>  
//         <input type="search" placeholder="serach" value={search} onChange={(e)=>setSearch(e.target.value)}  />
//       <Link to="/product">  <li>Products</li></Link>
//        <Link to="/reg">  <li>Register</li></Link>
//     </ul>
// </div>

//     )
// }
// export default Nav


// import { Link } from "react-router-dom";
// import { useContext } from "react";
// import { SearchContext } from "../Searchprovider";

// const Nav = () => {
//   const { search, setSearch } = useContext(SearchContext);

//   return (
//     <nav className="bg-gradient-to-r from-blue-700 to-indigo-900 shadow-lg">
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

//         {/* Logo */}
//         <Link to="/">
//           <img
//             src="https://cdn-icons-png.flaticon.com/512/25/25694.png"
//             alt="logo"
//             className="w-12 h-12 rounded-full hover:scale-110 transition duration-300"
//           />
//         </Link>

//         {/* Menu */}
//         <ul className="flex items-center gap-8 text-white font-semibold text-lg">
//           <li>
//             <Link to="/" className="hover:text-yellow-300 transition duration-300">
//               Home
//             </Link>
//           </li>

//           <li>
//             <Link to="/effect" className="hover:text-yellow-300 transition duration-300">
//               Effect
//             </Link>
//           </li>

//           <li>
//             <Link to="/about" className="hover:text-yellow-300 transition duration-300">
//               About
//             </Link>
//           </li>

//           <li>
//             <Link to="/product" className="hover:text-yellow-300 transition duration-300">
//               Products
//             </Link>
//           </li>

//           <li>
//             <Link
//               to="/reg"
//               className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-300 transition duration-300"
//             >
//               Register
//             </Link>
//           </li>
//         </ul>

//         {/* Search */}
//         <input
//           type="search"
//           placeholder="Search..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-60 px-4 py-2 rounded-full text-black bg-white outline-none focus:ring-2 focus:ring-yellow-300"
//         />
//       </div>
//     </nav>
//   );
// };

// export default Nav;



import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { SearchContext } from "../Searchprovider";

const Nav = () => {
  const { search, setSearch } = useContext(SearchContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-indigo-900 shadow-lg">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">

        {/* Top */}
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={closeMenu}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/25/25694.png"
              alt="logo"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full hover:scale-110 transition duration-300"
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-5 lg:gap-8 text-white font-semibold text-sm lg:text-lg">

            <li>
              <Link
                to="/"
                className="hover:text-yellow-300 transition duration-300"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/effect"
                className="hover:text-yellow-300 transition duration-300"
              >
                Effect
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="hover:text-yellow-300 transition duration-300"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/product"
                className="hover:text-yellow-300 transition duration-300"
              >
                Products
              </Link>
            </li>

            <li>
              <Link
                to="/reg"
                className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-300 transition duration-300"
              >
                Register
              </Link>
            </li>

          </ul>

          {/* Desktop Search */}
          <input
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="hidden md:block w-40 lg:w-60 px-4 py-2 rounded-full text-black bg-white outline-none focus:ring-2 focus:ring-yellow-300"
          />

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-3xl"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-5">

            <ul className="flex flex-col items-center gap-5 text-white font-semibold">

              <li>
                <Link to="/" onClick={closeMenu}>
                  Home
                </Link>
              </li>

              <li>
                <Link to="/effect" onClick={closeMenu}>
                  Effect
                </Link>
              </li>

              <li>
                <Link to="/about" onClick={closeMenu}>
                  About
                </Link>
              </li>

              <li>
                <Link to="/product" onClick={closeMenu}>
                  Products
                </Link>
              </li>

              <li>
                <Link
                  to="/reg"
                  onClick={closeMenu}
                  className="bg-yellow-400 text-black px-5 py-2 rounded-lg"
                >
                  Register
                </Link>
              </li>

              {/* Mobile Search */}
              <li className="w-full max-w-sm">
                <input
                  type="search"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full px-4 py-2 rounded-full text-black bg-white outline-none focus:ring-2 focus:ring-yellow-300"
                />
              </li>

            </ul>

          </div>
        )}

      </div>
    </nav>
  );
};

export default Nav;