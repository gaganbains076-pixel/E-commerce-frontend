// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
//  import SerachProvider from './Searchprovider.jsx'
// // import SearchProvider from './context/SearchProvider.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <SerachProvider>
//     <App />
//       </SerachProvider>

// {/* <SearchProvider>
//   <App/>
// </SearchProvider> */}

//   </StrictMode>,
// )


import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import SearchProvider from "./Searchprovider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SearchProvider>
      <App />
    </SearchProvider>
  </StrictMode>
);