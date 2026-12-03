
// import { Link } from "react-router-dom";
// import { FaStar, FaCalendarAlt, FaUserCircle } from "react-icons/fa";

// import navdeep from "../assets/navdeep-kaur.png"
// import sukhman from "../assets/sukhman-singh.png"
// import harsimran from "../assets/harsimran-kaur.png"
// import ravneet from "../assets/ravneet-singh.png"
// import karanveer from "../assets/karanveer-singh.png"
// import aditya from "../assets/Aditya-Deshmukh.png"
// import siddharth from "../assets/Siddharth-Mehta.png"
// import riya from "../assets/Riya-Chatterjee.png"
// import karthick from "../assets/karthick-rao.png"
// import michael from "../assets/Michael-Anderson.png"
// import Sophie from "../assets/Sophie-Williams.png"
// const trainers = [
//   {
     
//     id: 1,
//     name: "Navdeep Kaur",
//     specialty: "Women's Fitness Coach",
//     experience: "5+ Years Experience",
//     rating: "5.0",
//     status: "Available Today",
//     image: navdeep,
    
//   },
    
//   {
//     id: 2,
//     name: "Sukhman Singh",
//     specialty: "Functional Training Coach",
//     experience: "3+ Years Experience",
//     rating: "4.0",
//     status: "Available Today",
//     image: sukhman,
//   },
//   {
//     id: 3,
//     name: "Harsimran Kaur",
//     specialty: "Yoga & Mindfulness Coach",
//     experience: "6+ Years Experience",
//     rating: "4.9",
//     status: "Available Today",
//     image: harsimran,
//   },
//    {
//     id: 4,
//     name: "Ravneet Singh",
//     specialty: "Body Transformation Coach",
//     experience: "7+ Years Experience",
//     rating: "5.0",
//     status: "Available Today",
//     image: ravneet,
//   },
//   {
//     id: 5,
//     name: "Karanveer Singh",
//     specialty: "Athletic Performance Coach",
//     experience: "8+ Years Experience",
//     rating: "5.0",
//     status: "Available Today",
//     image: karanveer,
//   },
  
//   {
//     id: 6,
//     name: "Aditya Deshmukh",
//     specialty: "Sports Performance Coach",
//     experience: "11+ Years Experience",
//     rating: "5.0",
//     status: "Available Today",
//     image: aditya,
//   },
//   {
//     id: 7,
//     name: "Siddharth Mehta",
//     specialty: "Strength & Conditioning Coach",
//     experience: "15+ Years Experience",
//     rating: "5.0",
//     status: "Available Today",
//     image: siddharth,
//   },
//   {
//     id: 8,
//     name: "Riya Chatterjee",
//     specialty: "Nutrition Specialist",
//     experience: "7+ Years Experience",
//     rating: "4.8",
//     status: "Available Today",
//     image: riya,
//   },
//   {
//     id: 9,
//     name: "Karthik Rao",
//     specialty: "CrossFit Coach",
//     experience: "20+ Years Experience",
//     rating: "5.0",
//     status: "Available Today",
//     image: karthick, 
//   },
//   {
//     id: 10,
//     name: "Michael Anderson",
//     specialty: "Performance & Endurance Coach",
//     experience: "18+ Years Experience",
//     rating: "5.0",
//     status: "Available Today",
//     image: michael,
//   },
//   {
//     id: 11,
//     name: "Sophie Williams",
//     specialty: "Functional Fitness Coach",
//     experience: "11+ Years Experience",
//     rating: "5.0",
//     status: "Available Today",
//     image: Sophie,
//   },

// ];

// const Trainers=()=>{
//   return (
//     <div className="bg-black min-h-screen text-white">
      
      
//       <section className="relative h-[60vh] flex items-center justify-center">
//         <img
//           src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600"
//           className="absolute inset-0 w-full h-full object-cover"
//         />

//         <div className="absolute inset-0 bg-black/70"></div>

//         <div className="relative text-center px-5">
//           <h1 className="text-5xl md:text-6xl font-bold mb-6">
//             Meet Our <span className="text-orange-500">Coaches & Experts</span>
//           </h1>

//           <p className="text-gray-300 text-xl max-w-3xl mx-auto mb-8">
//             Dedicated professionals committed to helping you become
//             stronger, healthier, and more confident every single day.
//           </p>

//           <Link
//             to="/membership"
//             className="bg-orange-500 px-8 py-3 rounded-full text-lg font-semibold hover:bg-orange-600 duration-300"
//           >
//             Join AARISE
//           </Link>
//         </div>
//       </section>

      
//       <section className="py-20 px-6">

//         <h2 className="text-4xl font-bold text-center mb-14">
//           Our Professional Team
//         </h2>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

//           {trainers.map((trainer) => (

//             // <div
//             //   key={trainer.id}
//             //   className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500 hover:-translate-y-2 transition-all duration-300 shadow-xl"
//             // >
            
//             <div
//   key={trainer.id}
//   id={`trainer-${trainer.id}`}
//   className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500 hover:-translate-y-2 transition-all duration-300 shadow-xl scroll-mt-32"
// >

//               <img
//                 src={trainer.image}
//                 alt={trainer.name}
//                 // className="w-full h-72 object-cover"
//                 className="w-full h-auto"
//               />

//               <div className="p-6">

//                 <div className="flex justify-between items-center mb-3">

//                   <span className="bg-green-600 px-3 py-1 rounded-full text-xs">
//                     🟢 {trainer.status}
//                   </span>

//                   <div className="flex items-center gap-1 text-yellow-400">
//                     <FaStar />
//                     {trainer.rating}
//                   </div>

//                 </div>

//                 <h3 className="text-2xl font-bold mb-2">
//                   {trainer.name}
//                 </h3>

//                 <p className="text-orange-500 font-semibold mb-2">
//                   {trainer.specialty}
//                 </p>

//                 <p className="text-gray-400 mb-5">
//                   {trainer.experience}
//                 </p>

//                 <div className="flex gap-3">

//                   <button className="flex-1 flex justify-center items-center gap-2 bg-orange-500 hover:bg-orange-600 py-2 rounded-lg font-semibold duration-300">
//                     <FaCalendarAlt />
//                     Book
//                   </button>

                  

//                   {/* <button className="flex-1 flex justify-center items-center gap-2 border border-orange-500 hover:bg-orange-500 py-2 rounded-lg font-semibold duration-300">
//                     <FaUserCircle />
//                     Profile
//                   </button> */}

//                   <Link
//   to={`/trainers#trainer-${trainer.id}`}
//   className="flex-1 flex justify-center items-center gap-2 border border-orange-500 hover:bg-orange-500 py-2 rounded-lg font-semibold duration-300"
// >
//   <FaUserCircle />
//   Profile
// </Link>

//                 </div>

//               </div>

//             </div>

//           ))}

//         </div>

//       </section>

//       {/* CTA */}

//       <section className="bg-zinc-900 py-20 text-center px-6">

//         <h2 className="text-4xl font-bold mb-6">
//           Ready to Start Your Fitness Journey?
//         </h2>

//         <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
//           Our certified coaches are here to guide you every step of
//           the way. Choose your coach and begin transforming your life
//           with AARISE today.
//         </p>

//         <Link
//           to="/membership"
//           className="bg-orange-500 px-8 py-3 rounded-full text-lg font-semibold hover:bg-orange-600 duration-300"
//         >
//           Become a Member
//         </Link>

//       </section>

//     </div>
//   );
// };

// export default Trainers;



import { Link } from "react-router-dom";
import { FaStar, FaCalendarAlt, FaUserCircle } from "react-icons/fa";

import navdeep from "../assets/navdeep-kaur.png";
import sukhman from "../assets/sukhman-singh.png";
import harsimran from "../assets/harsimran-kaur.png";
import ravneet from "../assets/ravneet-singh.png";
import karanveer from "../assets/karanveer-singh.png";
import aditya from "../assets/Aditya-Deshmukh.png";
import siddharth from "../assets/Siddharth-Mehta.png";
import riya from "../assets/Riya-Chatterjee.png";
import karthick from "../assets/karthick-rao.png";
import michael from "../assets/Michael-Anderson.png";
import Sophie from "../assets/Sophie-Williams.png";

const trainers = [
  {
    id: 1,
    name: "Navdeep Kaur",
    specialty: "Women's Fitness Coach",
    experience: "5+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: navdeep,
  },
  {
    id: 2,
    name: "Sukhman Singh",
    specialty: "Functional Training Coach",
    experience: "3+ Years Experience",
    rating: "4.0",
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
    rating: "5.0",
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
    rating: "4.8",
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
    rating: "5.0",
    status: "Available Today",
    image: Sophie,
  },
];

const getTrainerSlug = (name) =>
  name.toLowerCase().trim().replace(/\s+/g, "-");

const Trainers = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO SECTION */}
      <section className="relative flex h-[60vh] items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600"
          alt="AARISE 5 fitness training"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="relative px-5 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
            AARISE 5 · Your Fitness Journey
          </p>

          <h1 className="mb-6 text-4xl font-bold sm:text-5xl md:text-6xl">
            Meet Our{" "}
            <span className="text-orange-500">Coaches & Experts</span>
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-300 sm:text-xl">
            Dedicated professionals committed to helping you become stronger,
            healthier, and more confident every single day.
          </p>

          <Link
            to="/membership"
            className="inline-flex rounded-full bg-orange-500 px-8 py-3 text-lg font-semibold transition duration-300 hover:bg-orange-600"
          >
            Join AARISE
          </Link>
        </div>
      </section>

      {/* TRAINER CARDS */}
      <section className="px-6 py-20">
        <h2 className="mb-5 text-center text-3xl font-bold sm:text-4xl">
          Our Professional Team
        </h2>

        <p className="mx-auto mb-14 max-w-2xl text-center leading-7 text-gray-400">
          Explore each trainer's profile, learn about their specialty, and
          prepare an appointment request tailored to your fitness goals.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {trainers.map((trainer) => {
            const profileUrl = `/trainers/${getTrainerSlug(trainer.name)}`;

            return (
              <div
                key={trainer.id}
                id={`trainer-${trainer.id}`}
                className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-orange-500"
              >
                <Link
                  to={profileUrl}
                  aria-label={`View ${trainer.name}'s profile`}
                  className="block overflow-hidden bg-black"
                >
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    loading="lazy"
                    className="h-72 w-full object-contain transition duration-500 hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-6">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-green-900/60 px-3 py-1 text-xs text-green-300">
                      ● {trainer.status}
                    </span>

                    <span className="flex items-center gap-1 text-yellow-400">
                      <FaStar />
                      {trainer.rating}
                    </span>
                  </div>

                  <h3 className="mb-2 text-xl font-bold sm:text-2xl">
                    {trainer.name}
                  </h3>

                  <p className="mb-2 font-semibold text-orange-500">
                    {trainer.specialty}
                  </p>

                  <p className="mb-6 text-sm text-gray-400">
                    {trainer.experience}
                  </p>

                  <div className="flex gap-3">
                    <Link
                      to={`${profileUrl}#book-session`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-orange-600"
                    >
                      <FaCalendarAlt />
                      Book
                    </Link>

                    <Link
                      to={profileUrl}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-orange-500 py-3 text-sm font-semibold transition duration-300 hover:bg-orange-500"
                    >
                      <FaUserCircle />
                      Profile
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-zinc-900 px-6 py-20 text-center">
        <h2 className="mb-6 text-3xl font-bold sm:text-4xl">
          Ready to Start Your Fitness Journey?
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-lg leading-7 text-gray-300">
          Choose your coach, explore their profile, and take the next step
          toward your personal fitness goals with AARISE 5.
        </p>

        <Link
          to="/membership"
          className="inline-flex rounded-full bg-orange-500 px-8 py-3 text-lg font-semibold transition duration-300 hover:bg-orange-600"
        >
          Become a Member
        </Link>
      </section>
    </div>
  );
};

export default Trainers;
