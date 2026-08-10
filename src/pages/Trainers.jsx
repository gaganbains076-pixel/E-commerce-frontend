// import "./about1.css"
// const Trainers=()=>{
//     return(
//         <div>
//             <h2>Our Expert Trainers</h2>
//         <div className="trainers-container">
        
//         <div className="fly">
//             <h2>John Fitness</h2>
//             <p>Strength & Conditioning</p>
//             <p>10+ years of experience in bodybuilding and fitness training.</p>
//             <p>Instagram
// Facebook</p>
//  </div>
//  <div className="fly">
//     <h2>Sarah Yoga</h2>
//     <p>Yoga & Flexibility</p>
//     <p>Certified yoga instructor with 8 years of teaching experience.</p>
//     <p>Instagram
// Facebook</p>
//  </div>
//   <div className="fly">
//     <h2>Mike Cardio</h2>
//     <p>Cardio & HIIT</p>
//     <p>Marathon runner and certified personal trainer specializing in cardio.</p>
//     <p>Instagram
// Facebook</p>
//   </div>

//         </div>

//       </div> 
//     )
// }
// export default Trainers


// const trainers = [
//   {
//     id: 1,
//     name: "John Fitness",
//     specialty: "Strength & Conditioning",
//     experience: "10+ years of experience in bodybuilding and fitness training.",
//     image: "https://randomuser.me/api/portraits/men/32.jpg",
//   },
//   {
//     id: 2,
//     name: "Sarah Yoga",
//     specialty: "Yoga & Flexibility",
//     experience: "Certified yoga instructor with 8 years of teaching experience.",
//     image: "https://randomuser.me/api/portraits/women/44.jpg",
//   },
//   {
//     id: 3,
//     name: "Mike Cardio",
//     specialty: "Cardio & HIIT",
//     experience: "Marathon runner and certified personal trainer specializing in cardio.",
//     image: "https://randomuser.me/api/portraits/men/55.jpg",
//   },

// {
//     id:4,
//     name:"Emma Wilson",
//     specialty:"Weight Loss Coach",
//     experience:"Helping clients achieve healthy weight loss for over 7 years.",
//     image:"https://randomuser.me/api/portraits/women/65.jpg",
// },

// {
//     id:5,
//     name:"David Brown",
//     specialty:"CrossFit Trainer",
//     experience:"Certified CrossFit coach with 9 years of experience.",
//     image:"https://randomuser.me/api/portraits/men/75.jpg",
// },
// {
//     id: 6,
//     name: "Sophia Lee",
//     specialty: "Zumba Instructor",
//     experience: "Professional Zumba instructor passionate about dance fitness.",
//     image: "https://randomuser.me/api/portraits/women/28.jpg",
//   },
//   {
//     id: 7,
//     name: "James Carter",
//     specialty: "Nutrition Expert",
//     experience: "Sports nutrition specialist helping athletes perform better.",
//     image: "https://randomuser.me/api/portraits/men/81.jpg",
//   },
//   {
//     id: 8,
//     name: "Olivia Martin",
//     specialty: "Pilates Instructor",
//     experience: "Certified Pilates trainer with 6 years of teaching experience.",
//     image: "https://randomuser.me/api/portraits/women/53.jpg",
//   },


// ];

// const Trainers = () => {
//   return (
//     <div className="py-12 bg-gray-100 min-h-screen">
//       <h1 className="text-4xl font-bold text-center text-orange-500 mb-10">
//         Our Expert Trainers
//       </h1>

//       <div className="flex flex-wrap justify-center gap-8">
//         {trainers.map((trainer) => (
//           <div
//             key={trainer.id}
//             className="w-72 bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 hover:shadow-2xl transition duration-300"
//           >
//             <img
//               src={trainer.image}
//               className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-orange-500"
//             />

//             <h2 className="text-2xl font-bold">{trainer.name}</h2>

//             <p className="text-orange-500 font-semibold my-2">
//               {trainer.specialty}
//             </p>

//             <p className="text-gray-600 text-sm">
//               {trainer.experience}
//             </p>

//             <div className="mt-5 flex justify-center gap-4">
//               <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
//                 Instagram
//               </button>

//               <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
//                 Facebook
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Trainers;





import { Link } from "react-router-dom";
import { FaStar, FaCalendarAlt, FaUserCircle } from "react-icons/fa";

import navdeep from "../assets/navdeep-kaur.png"
import sukhman from "../assets/sukhman-singh.png"
import harsimran from "../assets/harsimran-kaur.png"
import ravneet from "../assets/ravneet-singh.png"
import karanveer from "../assets/karanveer-singh.png"
import aditya from "../assets/Aditya-Deshmukh.png"
import siddharth from "../assets/Siddharth-Mehta.png"
import riya from "../assets/Riya-Chatterjee.png"
import karthick from "../assets/karthick-rao.png"
import michael from "../assets/Michael-Anderson.png"
import Sophie from "../assets/Sophie-Williams.png"
const trainers = [
  {
     
    id: 1,
    name: "Navdeep Kaur",
    specialty: "Women's Fitness Coach",
    experience: "5+ Years Experience",
    rating: "5.1",
    status: "Available Today",
    image: navdeep,
    
  },
    
  {
    id: 2,
    name: "Sukhman Singh",
    specialty: "Functional Training Coach",
    experience: "3+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: sukhman,
  },
  {
    id: 3,
    name: "Harsimran Kaur",
    specialty: "Yoga & Mindfulness Coach",
    experience: "6+ Years Experience",
    rating: "4.9",
    status: "Available Today",
    image: harsimran,
  },
   {
    id: 4,
    name: "Ravneet Singh",
    specialty: "Body Transformation Coach",
    experience: "7+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: ravneet,
  },
  {
    id: 5,
    name: "Karanveer Singh",
    specialty: "Athletic Performance Coach",
    experience: "8+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: karanveer,
  },
  
  {
    id: 6,
    name: "Aditya Deshmukh",
    specialty: "Sports Performance Coach",
    experience: "11+ Years Experience",
    rating: "4.9",
    status: "Available Today",
    image: aditya,
  },
  {
    id: 7,
    name: "Siddharth Mehta",
    specialty: "Strength & Conditioning Coach",
    experience: "15+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: siddharth,
  },
  {
    id: 8,
    name: "Riya Chatterjee",
    specialty: "Nutrition Specialist",
    experience: "7+ Years Experience",
    rating: "4.9",
    status: "Available Today",
    image: riya,
  },
  {
    id: 9,
    name: "Karthik Rao",
    specialty: "CrossFit Coach",
    experience: "20+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: karthick, 
  },
  {
    id: 10,
    name: "Michael Anderson",
    specialty: "Performance & Endurance Coach",
    experience: "18+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: michael,
  },
  {
    id: 11,
    name: "Sophie Williams",
    specialty: "Functional Fitness Coach",
    experience: "11+ Years Experience",
    rating: "5.1",
    status: "Available Today",
    image: Sophie,
  },

];

const Trainers=()=>{
  return (
    <div className="bg-black min-h-screen text-white">
      
      
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative text-center px-5">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Meet Our <span className="text-orange-500">Coaches & Experts</span>
          </h1>

          <p className="text-gray-300 text-xl max-w-3xl mx-auto mb-8">
            Dedicated professionals committed to helping you become
            stronger, healthier, and more confident every single day.
          </p>

          <Link
            to="/membership"
            className="bg-orange-500 px-8 py-3 rounded-full text-lg font-semibold hover:bg-orange-600 duration-300"
          >
            Join AARISE
          </Link>
        </div>
      </section>

      
      <section className="py-20 px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          Our Professional Team
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

          {trainers.map((trainer) => (

            <div
              key={trainer.id}
              className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500 hover:-translate-y-2 transition-all duration-300 shadow-xl"
            >

              <img
                src={trainer.image}
                alt={trainer.name}
                // className="w-full h-72 object-cover"
                className="w-full h-auto"
              />

              <div className="p-6">

                <div className="flex justify-between items-center mb-3">

                  <span className="bg-green-600 px-3 py-1 rounded-full text-xs">
                    🟢 {trainer.status}
                  </span>

                  <div className="flex items-center gap-1 text-yellow-400">
                    <FaStar />
                    {trainer.rating}
                  </div>

                </div>

                <h3 className="text-2xl font-bold mb-2">
                  {trainer.name}
                </h3>

                <p className="text-orange-500 font-semibold mb-2">
                  {trainer.specialty}
                </p>

                <p className="text-gray-400 mb-5">
                  {trainer.experience}
                </p>

                <div className="flex gap-3">

                  <button className="flex-1 flex justify-center items-center gap-2 bg-orange-500 hover:bg-orange-600 py-2 rounded-lg font-semibold duration-300">
                    <FaCalendarAlt />
                    Book
                  </button>

                  

                  <button className="flex-1 flex justify-center items-center gap-2 border border-orange-500 hover:bg-orange-500 py-2 rounded-lg font-semibold duration-300">
                    <FaUserCircle />
                    Profile
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="bg-zinc-900 py-20 text-center px-6">

        <h2 className="text-4xl font-bold mb-6">
          Ready to Start Your Fitness Journey?
        </h2>

        <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
          Our certified coaches are here to guide you every step of
          the way. Choose your coach and begin transforming your life
          with AARISE today.
        </p>

        <Link
          to="/membership"
          className="bg-orange-500 px-8 py-3 rounded-full text-lg font-semibold hover:bg-orange-600 duration-300"
        >
          Become a Member
        </Link>

      </section>

    </div>
  );
};

export default Trainers;