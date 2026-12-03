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






// import { Link, NavLink } from "react-router-dom";
// import { FaSearch } from "react-icons/fa";
// import logo from "../assets/aarise-logo2.png";
// import { useContext } from "react";
// import { SearchContext } from "../context/SearchProvider";

// const Page = () => {
//   const { search, setSearch } = useContext(SearchContext);

//   return (
//     <nav className="sticky top-0 z-50 bg-black border-b border-orange-500 shadow-lg">
//       <div className="w-full flex items-center justify-between px-4 py-4">
//         {/* Logo */}
//         <div className="flex items-center mr-10">
//           <img
//     src={logo}
//     alt="AARISE Logo"
//     // className="h-24 w-auto cursor-pointer hover:scale-105 transition duration-300"
//     className="h-12 sm:h-16 md:h-24 w-auto cursor-pointer hover:scale-105 transition duration-300"
// />
//         </div>

//         {/* Navigation */}
//         {/* <ul className="flex flex-1 justify-center items-center gap-10 text-white font-semibold text-[17px]"> */}
//         <ul className="hidden md:flex flex-1 justify-center items-center gap-6 sm:gap-10 text-white font-semibold text-[15px] sm:text-[17px]">

//           <li>
//             <NavLink
//               to="/"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                   : "hover:text-orange-500 transition-all duration-300"
//               }
//             >
//               Home
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="/about"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                   : "hover:text-orange-500 transition-all duration-300"
//               }
//             >
//               About
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="/trainers"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                   : "hover:text-orange-500 transition-all duration-300"
//               }
//             >
//               Trainers
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="/membership"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                   : "hover:text-orange-500 transition-all duration-300"
//               }
//             >
//               Membership
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="/contact"
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                   : "hover:text-orange-500 transition-all duration-300"
//               }
//             >
//               Contact
//             </NavLink>
//           </li>

//         </ul>

//         {/* Right Side */}
//        {/* <div className="flex items-center gap-5 ml-10"> */}
//        <div className="hidden md:flex items-center gap-3 sm:gap-5 ml-0 sm:ml-10">


//           {/* Search */}
//           <div className="flex items-center bg-zinc-900 border border-gray-700 rounded-full px-4 py-2 focus-within:border-orange-500 transition">

//             <FaSearch className="text-gray-400" />

//             {/* <input
//               type="text"
//               placeholder="Search..."
//               className="bg-transparent outline-none text-white placeholder-gray-400 px-3 w-40"
//             /> */}
//             <input
//             type="text"
//             placeholder="Search..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//            className="bg-transparent outline-none text-white placeholder-gray-400 px-3 w-40"
//             />


//           </div>

//           {/* Login */}
//           <Link to="/loginnav">
//           <button className="border border-orange-500 text-orange-500 px-5 py-2 rounded-full font-medium transition-all duration-300 hover:bg-orange-500 hover:text-white">
//             Login
//           </button>
//           </Link>

//           {/* Join */}
//           <button className="bg-orange-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg transition-all duration-300 hover:bg-orange-600 hover:scale-105">
//             Join Now
//           </button>

//         </div>

//       </div>
//     </nav>
//   );
// };

// export default Page;




// import { Link, NavLink } from "react-router-dom";
// import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
// import logo from "../assets/aarise-logo2.png";
// import { useContext, useState } from "react";
// import { SearchContext } from "../context/SearchProvider";

// const Page = () => {
//   const { search, setSearch } = useContext(SearchContext);
//   const [menuOpen, setMenuOpen] = useState(false);

//   const closeMenu = () => {
//     setMenuOpen(false);
//   };

//   return (
//     <nav className="sticky top-0 z-50 bg-black border-b border-orange-500 shadow-lg">
      
//       <div className="w-full px-4 sm:px-6 lg:px-8 py-3">

//         {/* ================= TOP NAVBAR ================= */}
//         <div className="flex items-center justify-between">

//           {/* Logo */}
//           <Link to="/" onClick={closeMenu}>
//             <img
//               src={logo}
//               alt="AARISE Logo"
//               className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto cursor-pointer hover:scale-105 transition duration-300"
//             />
//           </Link>

//           {/* ================= DESKTOP NAVIGATION ================= */}
//           <ul className="hidden lg:flex flex-1 justify-center items-center gap-6 xl:gap-10 text-white font-semibold text-[15px] xl:text-[17px]">

//             <li>
//               <NavLink
//                 to="/"
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                     : "hover:text-orange-500 transition-all duration-300"
//                 }
//               >
//                 Home
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 to="/about"
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                     : "hover:text-orange-500 transition-all duration-300"
//                 }
//               >
//                 About
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 to="/trainers"
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                     : "hover:text-orange-500 transition-all duration-300"
//                 }
//               >
//                 Trainers
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 to="/membership"
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                     : "hover:text-orange-500 transition-all duration-300"
//                 }
//               >
//                 Membership
//               </NavLink>
//             </li>

//             <li>
//               <NavLink
//                 to="/contact"
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-orange-500 border-b-2 border-orange-500 pb-1"
//                     : "hover:text-orange-500 transition-all duration-300"
//                 }
//               >
//                 Contact
//               </NavLink>
//             </li>

//           </ul>

//           {/* ================= DESKTOP RIGHT SIDE ================= */}
//           <div className="hidden lg:flex items-center gap-3 xl:gap-5">

//             {/* Search */}
//             <div className="flex items-center bg-zinc-900 border border-gray-700 rounded-full px-3 xl:px-4 py-2 focus-within:border-orange-500 transition">

//               <FaSearch className="text-gray-400" />

//               <input
//                 type="text"
//                 placeholder="Search..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="bg-transparent outline-none text-white placeholder-gray-400 px-3 w-32 xl:w-40"
//               />

//             </div>

//             {/* Login */}
//             <Link to="/loginnav">
//               <button className="border border-orange-500 text-orange-500 px-4 xl:px-5 py-2 rounded-full font-medium transition-all duration-300 hover:bg-orange-500 hover:text-white">
//                 Login
//               </button>
//             </Link>

//             {/* Join */}
//             <Link
//             to="/products"
//             className="bg-orange-500 text-white px-5 xl:px-6 py-2 rounded-full font-semibold shadow-lg transition-all duration-300 hover:bg-orange-600 hover:scale-105"
//               >
//              Our Products
//             </Link>

//           </div>

//           {/* ================= MOBILE MENU BUTTON ================= */}
//           {/* <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="lg:hidden text-white text-2xl sm:text-3xl p-2"
//           >
//             {menuOpen ? <FaTimes /> : <FaBars />}
//           </button> */}
         
// <button
//   onClick={() => setMenuOpen(!menuOpen)}
//   className="lg:hidden text-white text-2xl sm:text-3xl p-2"
//   aria-label={menuOpen ? "Close menu" : "Open menu"}
// >
//   {menuOpen ? <FaTimes /> : <FaBars />}
// </button>
//         </div>

//         {/* ================= MOBILE MENU ================= */}
//         {menuOpen && (
//           <div className="lg:hidden mt-4 pb-4 border-t border-gray-800 pt-4">

//             <ul className="flex flex-col items-center gap-5 text-white font-semibold">

//               <li>
//                 <NavLink
//                   to="/"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-orange-500"
//                       : "hover:text-orange-500 transition"
//                   }
//                 >
//                   Home
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink
//                   to="/about"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-orange-500"
//                       : "hover:text-orange-500 transition"
//                   }
//                 >
//                   About
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink
//                   to="/trainers"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-orange-500"
//                       : "hover:text-orange-500 transition"
//                   }
//                 >
//                   Trainers
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink
//                   to="/membership"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-orange-500"
//                       : "hover:text-orange-500 transition"
//                   }
//                 >
//                   Membership
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink
//                   to="/contact"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-orange-500"
//                       : "hover:text-orange-500 transition"
//                   }
//                 >
//                   Contact
//                 </NavLink>
//               </li>

//               {/* Mobile Search */}
//               <li className="w-full max-w-sm">
//                 <div className="flex items-center bg-zinc-900 border border-gray-700 rounded-full px-4 py-2 focus-within:border-orange-500 transition">

//                   <FaSearch className="text-gray-400" />

//                   <input
//                     type="text"
//                     placeholder="Search..."
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     className="bg-transparent outline-none text-white placeholder-gray-400 px-3 w-full"
//                   />

//                 </div>
//               </li>

//               {/* Mobile Login */}
//               <li>
//                 <Link to="/loginnav" onClick={closeMenu}>
//                   <button className="border border-orange-500 text-orange-500 px-8 py-2 rounded-full font-medium hover:bg-orange-500 hover:text-white transition">
//                     Login
//                   </button>
//                 </Link>
//               </li>

//               {/* Mobile Join */}
//               <li>
//                 <button
//                   onClick={closeMenu}
//                   className="bg-orange-500 text-white px-8 py-2 rounded-full font-semibold shadow-lg hover:bg-orange-600 transition"
//                 >
//                   Our Products
//                 </button>
//               </li>

//             </ul>

//           </div>
//         )}

//       </div>
//     </nav>
//   );
// };

// export default Page;







import { useContext, useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/aarise-logo2.png";
import { SearchContext } from "../context/SearchProvider";

//const API_URL = "http://localhost:3000/api/products";
const API_URL = "https://aarise5-backend.onrender.com/api/products";

const websitePages = [
  {
    title: "Home",
    description: "AARISE 5 gym homepage and fitness highlights",
    path: "/",
    keywords: "home gym fitness aarise welcome",
  },
  {
    title: "About Us",
    description: "Learn about AARISE 5 and our fitness mission",
    path: "/about",
    keywords: "about us company gym mission story",
  },
  {
    title: "Personal Trainers",
    description: "Explore trainers, coaching and fitness guidance",
    path: "/trainers",
    keywords: "trainer trainers personal training coach coaching",
  },
  {
    title: "Membership Plans",
    description: "Explore gym memberships and fitness plans",
    path: "/membership",
    keywords: "membership plans join pricing fees subscription",
  },
  {
    title: "Contact Us",
    description: "Contact AARISE 5 for help and enquiries",
    path: "/contact",
    keywords: "contact support help location enquiry phone",
  },
  {
    title: "BMI Calculator",
    description: "Calculate your body mass index",
    path: "/BMI",
    keywords: "bmi body mass index weight height calculator",
  },
  {
    title: "Calorie Calculator",
    description: "Explore calories and fitness nutrition",
    path: "/calories",
    keywords: "calories calorie nutrition food diet energy",
  },
  {
    title: "Water Intake",
    description: "Check your daily hydration needs",
    path: "/water",
    keywords: "water hydration drink daily intake",
  },
  {
    title: "Body Information",
    description: "Explore body measurements and fitness information",
    path: "/bodyinfo",
    keywords: "body information measurements health fitness",
  },
  {
    title: "Mind Trainer",
    description: "Explore mind training and wellness",
    path: "/Mindtrainer",
    keywords: "mind trainer meditation mental wellness relaxation",
  },
  {
    title: "Fitness Products",
    description: "Shop equipment, sports essentials and protein",
    path: "/products",
    keywords: "products shop store shopping equipment sports protein",
  },
];

const trainerSearchItems = [
  { id: 1, name: "Navdeep Kaur", specialty: "Women's Fitness Coach" },
  { id: 2, name: "Sukhman Singh", specialty: "Functional Training Coach" },
  { id: 3, name: "Harsimran Kaur", specialty: "Yoga & Mindfulness Coach" },
  { id: 4, name: "Ravneet Singh", specialty: "Body Transformation Coach" },
  { id: 5, name: "Karanveer Singh", specialty: "Athletic Performance Coach" },
  { id: 6, name: "Aditya Deshmukh", specialty: "Sports Performance Coach" },
  { id: 7, name: "Siddharth Mehta", specialty: "Strength & Conditioning Coach" },
  { id: 8, name: "Riya Chatterjee", specialty: "Nutrition Specialist" },
  { id: 9, name: "Karthik Rao", specialty: "CrossFit Coach" },
  { id: 10, name: "Michael Anderson", specialty: "Performance & Endurance Coach" },
  { id: 11, name: "Sophie Williams", specialty: "Functional Fitness Coach" },
];

const relatedSearches = [
  {
    title: "Home exercise equipment",
    description: "Weights and equipment for home workouts",
    keywords: "home exercise equipment dumbbells weights workout",
    path: "/products",
    searchTerm: "home-exercise",
  },
  {
    title: "Sports essentials",
    description: "Sports gear and training accessories",
    keywords: "sports essentials accessories sporting gear",
    path: "/products",
    searchTerm: "sports",
  },
  {
    title: "Protein and nutrition",
    description: "Browse protein products and nutrition essentials",
    keywords: "protein nutrition supplements fitness food",
    path: "/products",
    searchTerm: "protein",
  },
  {
    title: "Weight loss and fat burning",
    description: "Explore calorie information and fitness guidance",
    keywords: "weight loss fat burning calorie diet",
    path: "/calories",
  },
  {
    title: "Yoga and flexibility",
    description: "Find trainer guidance for yoga and mobility",
    keywords: "yoga flexibility stretching mobility",
    path: "/trainers",
  },
  {
    title: "Beginner fitness",
    description: "Start your fitness journey with trainer support",
    keywords: "beginner fitness starting workout personal trainer",
    path: "/trainers",
  },
  {
    title: "Black fitness equipment",
    description: "Search the catalogue for black fitness gear",
    keywords: "black black-colored dark equipment",
    path: "/products",
    searchTerm: "black",
  },
];

const normalize = (value) =>
  String(value ?? "").toLowerCase().trim();

function SearchBox({
  value,
  onChange,
  onFocus,
  onKeyDown,
  onSelect,
  suggestions,
  open,
  mobile = false,
}) {
  // Protect the input if context accidentally contains a non-string value.
  const safeValue = typeof value === "string" ? value : "";

  return (
    <div className={`relative ${mobile ? "w-full" : "w-56 xl:w-64"}`}>
      <div className="flex items-center rounded-full border border-zinc-700 bg-zinc-900 px-3 py-2 focus-within:border-orange-500">
        <FaSearch className="shrink-0 text-gray-400" />

        <input
          type="search"
          value={safeValue}
          onChange={(event) => onChange(event.target.value)}
          onFocus={onFocus}
          onKeyDown={onKeyDown}
          placeholder="Search products, trainers..."
          aria-label="Search all AARISE 5 website content"
          aria-expanded={open && Boolean(safeValue.trim())}
          className="w-full min-w-0 bg-transparent px-3 text-sm text-white outline-none placeholder:text-gray-400"
        />

        {safeValue && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="px-1 text-gray-400 hover:text-orange-500"
          >
            <FaTimes />
          </button>
        )}
      </div>

      {open && safeValue.trim() && (
        <div className="absolute left-0 top-full z-[70] mt-2 max-h-[70vh] w-full min-w-[280px] overflow-y-auto rounded-xl border border-zinc-200 bg-white py-2 text-zinc-900 shadow-2xl sm:min-w-[340px]">
          <p className="px-4 pb-2 pt-1 text-xs font-bold uppercase tracking-wider text-zinc-500">
            Search suggestions
          </p>

          {suggestions.length > 0 ? (
            suggestions.map((item) => (
              <button
                type="button"
                key={`${item.type}-${item.title}-${item.path}`}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => onSelect(item)}
                className="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-orange-50"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <FaSearch size={12} />
                </span>

                <span className="min-w-0">
                  <span className="block text-sm font-semibold">
                    {item.title}
                  </span>

                  <span className="mt-0.5 block text-xs leading-5 text-zinc-500">
                    {item.description}
                  </span>

                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-orange-600">
                    {item.type === "product"
                      ? "Product"
                      : item.type === "trainer"
                        ? "Personal Trainer"
                        : item.type === "page"
                          ? "Website Page"
                          : "Related Search"}
                  </span>
                </span>
              </button>
            ))
          ) : (
            <p className="px-4 py-5 text-sm text-zinc-500">
              No related results found. Try another keyword.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

const Page = () => {
  const context = useContext(SearchContext);

  // Always keep the search value as a string.
  const search =
    typeof context?.search === "string" ? context.search : "";

  const setSearch = context?.setSearch ?? (() => {});

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    async function loadSearchProducts() {
      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) return;

        const result = await response.json();

        const list = Array.isArray(result)
          ? result
          : Array.isArray(result.products)
            ? result.products
            : [];

        setProducts(
          list.filter(
            (product) => product.name !== "AARISE Test Dumbbell Set"
          )
        );
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Search product loading failed:", error);
        }
      }
    }

    loadSearchProducts();

    return () => controller.abort();
  }, []);

  const suggestions = useMemo(() => {
    const term = normalize(search);

    if (!term) return [];

    const trainerResults = trainerSearchItems
      .filter((trainer) =>
        normalize(`${trainer.name} ${trainer.specialty}`).includes(term)
      )
      .map((trainer) => ({
        title: trainer.name,
        description: trainer.specialty,
        path: `/trainers#trainer-${trainer.id}`,
        trainerId: trainer.id,
        type: "trainer",
      }));

    const productResults = products
      .filter((product) =>
        normalize(
          `${product.name} ${product.category} ${product.description}`
        ).includes(term)
      )
      .map((product) => ({
        title: product.name,
        description:
          product.description || `Browse ${product.category} products`,
        path: "/products",
        searchTerm: product.name,
        type: "product",
      }));

    const pageResults = websitePages
      .filter((page) =>
        normalize(
          `${page.title} ${page.description} ${page.keywords}`
        ).includes(term)
      )
      .map((page) => ({ ...page, type: "page" }));

    const relatedResults = relatedSearches
      .filter((item) =>
        normalize(
          `${item.title} ${item.description} ${item.keywords}`
        ).includes(term)
      )
      .map((item) => ({ ...item, type: "related" }));

    const combined = [
      ...trainerResults,
      ...productResults,
      ...pageResults,
      ...relatedResults,
    ];

    const seen = new Set();

    return combined
      .filter((item) => {
        const key = `${item.type}-${item.title}-${item.path}`;

        if (seen.has(key)) return false;

        seen.add(key);
        return true;
      })
      .slice(0, 8);
  }, [search, products]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function chooseSuggestion(item) {
    setSearchOpen(false);
    setMenuOpen(false);

    if (item.type === "trainer") {
      setSearch("");
      navigate(item.path);

      // Wait for the trainer page to render before scrolling.
      window.setTimeout(() => {
        document
          .getElementById(`trainer-${item.trainerId}`)
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 200);

      return;
    }

    if (item.type === "product" || item.path === "/products") {
      const term = item.searchTerm ?? item.title;

      setSearch(term);
      navigate(`/products?search=${encodeURIComponent(term)}`);

      return;
    }

    setSearch("");
    navigate(item.path);
  }

  function handleSearchKeyDown(event) {
    if (event.key === "Escape") {
      setSearchOpen(false);
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();

      // Only act when there is a genuine matching suggestion.
      // No fallback redirect to Products.
      if (suggestions.length > 0) {
        chooseSuggestion(suggestions[0]);
      }
    }
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-orange-500 bg-black shadow-lg">
      <div className="w-full px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" onClick={closeMenu} className="shrink-0">
            <img
              src={logo}
              alt="AARISE 5 Logo"
              className="h-12 w-auto cursor-pointer transition duration-300 hover:scale-105 sm:h-16 md:h-20 lg:h-24"
            />
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden flex-1 items-center justify-center gap-5 text-[15px] font-semibold text-white lg:flex xl:gap-8 xl:text-[16px]">
            {[
              ["/", "Home"],
              ["/about", "About"],
              ["/trainers", "Trainers"],
              ["/membership", "Membership"],
              ["/contact", "Contact"],
            ].map(([path, label]) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    isActive
                      ? "border-b-2 border-orange-500 pb-1 text-orange-500"
                      : "transition hover:text-orange-500"
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop search and actions */}
          <div className="hidden items-center gap-3 lg:flex xl:gap-4">
            <SearchBox
              value={search}
              onChange={setSearch}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={handleSearchKeyDown}
              onSelect={chooseSuggestion}
              suggestions={suggestions}
              open={searchOpen}
            />

            <Link
              to="/loginnav"
              className="rounded-full border border-orange-500 px-4 py-2 font-medium text-orange-500 transition hover:bg-orange-500 hover:text-white"
            >
              Login
            </Link>

            <Link
              to="/products"
              className="whitespace-nowrap rounded-full bg-orange-500 px-4 py-2 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-orange-600 xl:px-5"
            >
              Our Products
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 text-2xl text-white sm:text-3xl lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="mt-4 border-t border-zinc-800 pb-4 pt-4 lg:hidden">
            <div className="mb-5 px-1">
              <SearchBox
                mobile
                value={search}
                onChange={setSearch}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={handleSearchKeyDown}
                onSelect={chooseSuggestion}
                suggestions={suggestions}
                open={searchOpen}
              />
            </div>

            <ul className="flex flex-col items-center gap-5 font-semibold text-white">
              {[
                ["/", "Home"],
                ["/about", "About"],
                ["/trainers", "Trainers"],
                ["/membership", "Membership"],
                ["/contact", "Contact"],
              ].map(([path, label]) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive
                        ? "text-orange-500"
                        : "transition hover:text-orange-500"
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}

              <li>
                <Link
                  to="/loginnav"
                  onClick={closeMenu}
                  className="inline-block rounded-full border border-orange-500 px-8 py-2 text-orange-500 transition hover:bg-orange-500 hover:text-white"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  onClick={closeMenu}
                  className="inline-block rounded-full bg-orange-500 px-8 py-2 font-semibold text-white transition hover:bg-orange-600"
                >
                  Our Products
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Page;
