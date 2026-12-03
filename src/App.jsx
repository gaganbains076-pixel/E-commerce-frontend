// import {BrowserRouter,Routes,Route} from "react-router-dom"
// import Home from "./component/Home"
// import About from "./component/About"
// import Login from "./component/Login"
// import Nav from "./component/Nav"
// import Effcet from "./component/effect"
// // import Deatil from "./component/Detail"
// import Logindetail from "./component/logindetail"
// // import Prop2 from "./props/Prop2"
// import Prop1 from "./props/Prop1"
// import Register from "./component/register"
// const App=()=>{
//   return(
//     <BrowserRouter>
//     <Nav/>
//     <Routes>



//       <Route path="/" element={<Home/>}/>
//       <Route path="/about" element={<About/>}/>
//         <Route path="/product" element={<Login/>}/>
//          <Route path="/prop" element={<Prop1/>}/>
//         {/* <Route path="/detail/:id" element={<Deatil/>}/> */}
//         <Route path="/effect" element={<Effcet/>}/>
//         <Route path="/logindetail/:id" element={<Logindetail/>}/>

//         <Route path="/reg" element={<Register/>}/>
//     </Routes>
    
//     </BrowserRouter>
//   )
// }
// export default App

// import {BrowserRouter,Routes,Route} from "react-router-dom"

// import {BrowserRouter, Routes, Route} from "react-router-dom"

// import Page from "./pages/page";
// import Home from "./pages/home";
// import About from "./pages/About";
// import Services from "./pages/Services";

// function App() {
//   return(
//     <>
//     <BrowserRouter>
    
//       <Page />
      
//       <Routes>
//         <Route path="/" element={<h1> Welcome to my Content Writer Website</h1>}/>
//         <Route path="/home" element={<Home />}/> 
//         <Route path="/about" element={<About />}/>
//         <Route path="/services" element={<Services />}/>

//     </Routes>
//     </BrowserRouter>
//     </>
//   )
// }
// export default App



// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Page from "./pages/page";
// import Home1 from "./pages/Home2";
// import About from "./pages/About";
// import Trainers from "./pages/Trainers";
// import Membership from "./pages/Membership";
// import Contact from "./pages/Contact";
// import BMI from "./pages/BMI";
// import Loginnav from "./pages/loginnav";
// import Calories from "./pages/calories";
// import Water from "./pages/water";
// import Bodyinfo from "./pages/Bodyinfo";
// import Mindtrainer from "./pages/Mindtrainer";
// // import Products from "./pages/Products";



// // import Shop from "./component/Shop";
// // import State from "./component/State";

// const App=()=>{
//   return(
//    <>
//    <BrowserRouter>
//    <Page/>
//    <Routes>
//   <Route path="/" element={<Home1 />}/>
//   <Route path="BMI" element={<BMI/>}/>
//   <Route path="calories" element={<Calories/>}/>
//   <Route path="water" element={<Water/>}/>
//   <Route path="bodyinfo" element={<Bodyinfo/>}/>
//   <Route path="Mindtrainer" element={<Mindtrainer/>}/>
//   <Route path="/about" element={<About/>}/>
//    {/* <Route path="/state" element={<State/>}/> */}
  
//   <Route path="/trainers" element={<Trainers/>}/>
  
//   <Route path="/membership" element={<Membership/>}/>
//   <Route path="/loginnav"  element={<Loginnav/>}/>
//     {/* <Route path="/shop" element={<Shop/>}/> */}
//     <Route path="/contact" element={<Contact/>}/>
//     {/* //<Route path="/products" element={<Products />} />
//     <Route path="/products/:id" element={<Products />} /> */}
//    </Routes>
   
  
//    </BrowserRouter>
//    </>
//   )
// }
// export default App





import { BrowserRouter, Routes, Route } from "react-router-dom";

import Page from "./pages/page";
import Home1 from "./pages/Home2";
import About from "./pages/About";
import Trainers from "./pages/Trainers";
import Membership from "./pages/Membership";
import Contact from "./pages/Contact";
import BMI from "./pages/BMI";
import Loginnav from "./pages/loginnav";
import Calories from "./pages/calories";
import Water from "./pages/water";
import Bodyinfo from "./pages/Bodyinfo";
import Mindtrainer from "./pages/Mindtrainer";
import Products from "./pages/Products";
import TrainerProfile from "./pages/TrainerProfile";

const App = () => {
  return (
    <BrowserRouter>
      <Page />

      <Routes>
        <Route path="/" element={<Home1 />} />
        <Route path="/about" element={<About />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/BMI" element={<BMI />} />
        <Route path="/calories" element={<Calories />} />
        <Route path="/water" element={<Water />} />
        <Route path="/bodyinfo" element={<Bodyinfo />} />
        <Route path="/Mindtrainer" element={<Mindtrainer />} />
        <Route path="/loginnav" element={<Loginnav />} />
         <Route path="/products" element={<Products />} />
        <Route path="/trainers/:slug" element={<TrainerProfile />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
