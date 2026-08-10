import { FaCheckCircle, FaCrown, FaFire } from "react-icons/fa";

const Membership = () => {
  return (
    <div className="bg-black text-white min-h-screen">

      
      <section className="h-[45vh] bg-gradient-to-r from-black via-zinc-900 to-black flex flex-col justify-center items-center text-center px-5">

        <h1 className="text-5xl font-bold mb-5">
          Choose Your <span className="text-orange-500">Membership</span>
        </h1>

        <p className="text-gray-300 max-w-2xl text-lg">
          Every journey begins with one step. Select the membership
          that matches your goals and start transforming your life today.
        </p>

      </section>

      
      <section className="py-20 px-6">

        <div className="grid lg:grid-cols-3 gap-10 max-w-7xl mx-auto">

          

          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-700 hover:border-orange-500 hover:-translate-y-3 transition duration-300">

            <h2 className="text-3xl font-bold mb-3">
              Basic
            </h2>

            <h1 className="text-5xl font-bold text-orange-500 mb-6">
              $29
              <span className="text-lg text-gray-400"> /month</span>
            </h1>

            <div className="space-y-4">

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> Gym Access</p>

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> Equipment Use</p>

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> Locker Room</p>

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> Basic Fitness Support</p>

            </div>

            <button className="mt-10 w-full bg-orange-500 py-3 rounded-xl font-bold hover:bg-orange-600">
              Join Basic
            </button>

          </div>

         

          <div className="bg-orange-500 rounded-3xl p-8 text-black relative scale-105 shadow-2xl">

            <div className="absolute -top-4 right-5 bg-white text-orange-600 px-4 py-1 rounded-full text-sm font-bold">
              MOST POPULAR
            </div>

            <FaFire className="text-4xl mb-4" />

            <h2 className="text-3xl font-bold mb-3">
              Pro
            </h2>

            <h1 className="text-5xl font-bold mb-6">
              $59
              <span className="text-lg"> /month</span>
            </h1>

            <div className="space-y-4">

              <p><FaCheckCircle className="inline mr-2" /> Unlimited Gym Access</p>

              <p><FaCheckCircle className="inline mr-2" /> All Group Classes</p>

              <p><FaCheckCircle className="inline mr-2" /> Personal Trainer (2 Sessions)</p>

              <p><FaCheckCircle className="inline mr-2" /> Nutrition Guidance</p>

              <p><FaCheckCircle className="inline mr-2" /> Progress Tracking</p>

            </div>

            <button className="mt-10 w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-zinc-900">
              Choose Pro
            </button>

          </div>

          

          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-700 hover:border-orange-500 hover:-translate-y-3 transition duration-300">

            <FaCrown className="text-orange-500 text-4xl mb-4" />

            <h2 className="text-3xl font-bold mb-3">
              Elite
            </h2>

            <h1 className="text-5xl font-bold text-orange-500 mb-6">
              $99
              <span className="text-lg text-gray-400"> /month</span>
            </h1>

            <div className="space-y-4">

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> Unlimited Everything</p>

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> Personal Trainer (4 Sessions)</p>

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> Nutrition Coaching</p>

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> Body Analysis</p>

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> VIP Priority Support</p>

              <p><FaCheckCircle className="inline text-orange-500 mr-2" /> Free Fitness Assessment</p>

            </div>

            <button className="mt-10 w-full bg-orange-500 py-3 rounded-xl font-bold hover:bg-orange-600">
              Go Elite
            </button>

          </div>

        </div>

      </section>

     

      <section className="py-20 text-center bg-zinc-900">

        <h2 className="text-4xl font-bold mb-5">
          Ready to Become Your Best?
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
          Join AARISE today and enjoy expert coaching,
          premium facilities, and a community that keeps you motivated.
        </p>

        <button className="bg-orange-500 px-10 py-4 rounded-full text-lg font-bold hover:bg-orange-600">
          Start Your Journey
        </button>

      </section>

    </div>
  );
};

export default Membership;




// const Membership=()=>{
//     return(
//         <>

//         <div className="headings">
//     <h1>Membership Plans</h1>
// </div>

//         <div className="container">
//             <div className="m">
               
//                 <h2>Basic</h2>
//                 <p>$29/month</p>
//                 <hr />
//                 <p>Gym Access</p>
//                 <hr />
//  <p>Equipment Use</p>
//  <hr />
//  <p>Locker Room</p>
//  <hr />
//  <p>Personal Trainer</p>
//  <hr />
//  <p>Classes</p>
//  <hr />
//  <button>Subscribe Now</button>
            
//             </div>

           
//             <div className="m">
//                <h2>Pro</h2>
//                 <p>$59/month</p>
//                 <hr />
//                 <p>Gym Access</p>
//                 <hr />
//  <p>All Classes</p>
//  <hr />
//  <p>Personal Trainer (2x/month)</p>
//  <hr />
//  <p>Nutrition Plan</p>
//  <hr />
//  <p>Priority Support</p>
//  <hr />
//  <button>Subscribe Now</button>

       
//         </div>

//           <div className="m">
//                <h2>Elite</h2>
//                 <p>$99/month</p>
//                 <hr />
//                 <p>Unlimited Everything</p>
//                 <hr />
//  <p>Personal Trainer (4x/month)</p>
//  <hr />
//  <p> Nutrition Coaching</p>
//  <hr />
//  <p>Body Composition Analysis</p>
//  <hr />
//  <p> VIP Support</p>
//  <hr />
//  <button>Subscribe Now</button>

//        </div>
//         </div>
//         </>
//     )
// }
// export default Membership



// const plans = [
//   {
//     id: 1,
//     name: "Basic",
//     price: "$29/month",
//     features: [
//       "Gym Access",
//       "Equipment Use",
//       "Locker Room",
//       "Personal Trainer",
//       "Classes",
//     ],
//   },
//   {
//     id: 2,
//     name: "Pro",
//     price: "$59/month",
//     features: [
//       "Gym Access",
//       "All Classes",
//       "Personal Trainer (2x/month)",
//       "Nutrition Plan",
//       "Priority Support",
//     ],
//   },
//   {
//     id: 3,
//     name: "Elite",
//     price: "$99/month",
//     features: [
//       "Unlimited Everything",
//       "Personal Trainer (4x/month)",
//       "Nutrition Coaching",
//       "Body Composition Analysis",
//       "VIP Support",
//     ],
//   },
// ];

// const Membership = () => {
//   return (
//     <div className="bg-gray-100 min-h-screen py-12">

//       <h1 className="text-4xl font-bold text-center text-orange-500 mb-12">
//         Membership Plans
//       </h1>

//       <div className="flex flex-wrap justify-center gap-8">

//         {plans.map((plan) => (
//           <div
//             key={plan.id}
//             className="bg-white w-80 rounded-xl shadow-lg p-6 text-center hover:scale-105 hover:shadow-2xl transition duration-300"
//           >
//             <h2 className="text-3xl font-bold text-gray-800">
//               {plan.name}
//             </h2>

//             <p className="text-2xl text-orange-500 font-semibold my-4">
//               {plan.price}
//             </p>

//             <hr className="mb-4" />

//             {plan.features.map((feature, index) => (
//               <div key={index}>
//                 <p className="py-2 text-gray-600">
//                   {feature}
//                 </p>
//                 <hr />
//               </div>
//             ))}

//             <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
//               Subscribe Now
//             </button>
//           </div>
//         ))}

//       </div>
//     </div>
//   );
// };

// export default Membership;



// const Membership=[
//   {
//    id: 1,
//      name: "Basic",
//      price: "$29/month",
//      features: [
//        "Gym Access",
//        "Equipment Use",
//        "Locker Room",
//        "Personal Trainer",
//        "Classes",
  
// ],
//   },

//   {
//     id:2,
//     name:"Pro",
//     price:"$59/month",
//     features:[
//   "Gym Access",
//        "All Classes",
//        "Personal Trainer (2x/month)",
//        "Nutrition Plan",
//        "Priority Support",
//     ],
//   },

//   {
//      id: 3,
//     name: "Elite",
//      price: "$99/month",
//      features: [
//        "Unlimited Everything",
//        "Personal Trainer (4x/month)",
//        "Nutrition Coaching",
//        "Body Composition Analysis",
//        "VIP Support",
//      ],
//   },
// ];

// <div>
//   <h1> Membership Plans</h1>
//   <div>
//     {Membership.map((Memberships)=>{
//     <div key={Memberships.id}>
//    <h2> {Memberships.name}</h2>
//    <p>{Membership.price} </p>   
//    <hr />
//     {/* {plan.features.map((feature, index) => ( */}
// //               <div key={index}>
// //                 <p className="py-2 text-gray-600">
// //                   {feature}
// //                 </p>
// //                 <hr />
// //               </div>
// //             ))}

// {
//   {Membership.features.map((feature,index)=>(
//     <div key={index}>
//     <p>{feature</p>
//       <hr/>
//       </div>
//   ))}

//   </div>
// </div>


// export default Membership