// // const Contact = () => {
//   return (
//     <div className="bg-gray-100 min-h-screen py-12">

//       <h1 className="text-4xl font-bold text-center text-orange-500 mb-10">
//         Contact Us
//       </h1>

//       <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-10">

//         {/* Contact Information */}
//         <div className="bg-white w-96 p-8 rounded-xl shadow-lg">
//           <h2 className="text-2xl font-bold mb-6 text-gray-800">
//             Get In Touch
//           </h2>

//           <p className="mb-4">
//             <span className="font-bold">📍 Address:</span><br />
//             123 Fitness Street, New York
//           </p>

//           <p className="mb-4">
//             <span className="font-bold">📞 Phone:</span><br />
//             +1 234 567 890
//           </p>

//           <p className="mb-4">
//             <span className="font-bold">📧 Email:</span><br />
//             fitlife@gmail.com
//           </p>

//           <p>
//             <span className="font-bold">🕒 Working Hours:</span><br />
//             Monday - Saturday<br />
//             6:00 AM - 10:00 PM
//           </p>
//         </div>

//         {/* Contact Form */}
//         <div className="bg-white w-96 p-8 rounded-xl shadow-lg">

//           <h2 className="text-2xl font-bold mb-6 text-gray-800">
//             Send Message
//           </h2>

//           <input
//             type="text"
//             placeholder="Your Name"
//             className="w-full border p-3 rounded-lg mb-4"
//           />

//           <input
//             type="email"
//             placeholder="Your Email"
//             className="w-full border p-3 rounded-lg mb-4"
//           />

//           <input
//             type="text"
//             placeholder="Subject"
//             className="w-full border p-3 rounded-lg mb-4"
//           />

//           <textarea
//             rows="5"
//             placeholder="Your Message"
//             className="w-full border p-3 rounded-lg mb-4"
//           ></textarea>

//           <button className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition">
//             Send Message
//           </button>

//         </div>

//       </div>
//     </div>
//   );
// };

// export default Contact;




// const Contact=()=>{
//   return (
//     <div className="bg-gray-900 min-h-screen text-white">

//       {/* Hero Section */}
//       <div className="text-center py-16">
//         <h1 className="text-5xl font-bold text-orange-500">
//           Contact Us
//         </h1>
//         <p className="mt-4 text-xl text-gray-300">
//           We'd love to hear from you. Start your fitness journey today!
//         </p>
//       </div>

//       <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 pb-16">

//         {/* Left Side */}
//         <div>

//           <div className="bg-gray-800 p-6 rounded-xl shadow-lg mb-6 hover:scale-105 transition">
//             <h2 className="text-2xl font-bold text-orange-500 mb-3">
//               📍 Visit Our Gym
//             </h2>
//             <p>123 Fitness Street</p>
//             <p>New York, USA</p>
//           </div>

//           <div className="bg-gray-800 p-6 rounded-xl shadow-lg mb-6 hover:scale-105 transition">
//             <h2 className="text-2xl font-bold text-orange-500 mb-3">
//               📞 Call Us
//             </h2>
//             <p>+1 234 567 890</p>
//           </div>

//           <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition">
//             <h2 className="text-2xl font-bold text-orange-500 mb-3">
//               🕒 Working Hours
//             </h2>
//             <p>Monday - Saturday</p>
//             <p>6:00 AM - 10:00 PM</p>
//           </div>

//         </div>

//         {/* Right Side */}
//         <div className="bg-white rounded-xl shadow-xl p-8 text-black">

//           <h2 className="text-3xl font-bold text-center text-orange-500 mb-6">
//             Send a Message
//           </h2>

//           <input
//             type="text"
//             placeholder="Your Name"
//             className="w-full border p-3 rounded-lg mb-4"
//           />

//           <input
//             type="email"
//             placeholder="Your Email"
//             className="w-full border p-3 rounded-lg mb-4"
//           />

//           <input
//             type="text"
//             placeholder="Subject"
//             className="w-full border p-3 rounded-lg mb-4"
//           />

//           <textarea
//             rows="5"
//             placeholder="Your Message"
//             className="w-full border p-3 rounded-lg mb-6"
//           ></textarea>

//           <button className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition duration-300">
//             Send Message
//           </button>

//         </div>

//       </div>
//     </div>
//   );
// };

// export default Contact;




import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-black text-white">

     

      <section
        className="h-[50vh] bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative text-center px-5">
          <h1 className="text-5xl md:text-6xl font-bold mb-5">
            Contact <span className="text-orange-500">AARISE</span>
          </h1>

          <p className="text-gray-300 text-lg">
            We're here to help you begin your fitness journey.
          </p>
        </div>
      </section>

    

      <section className="max-w-7xl mx-auto py-20 px-6 grid lg:grid-cols-2 gap-12">

        

        <div>

          <h2 className="text-4xl font-bold mb-8">
            Get In Touch
          </h2>

          <div className="space-y-6">

            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-orange-500 transition">

              <div className="flex items-center gap-4">

                <FaMapMarkerAlt className="text-3xl text-orange-500" />

                <div>

                  <h3 className="font-bold text-xl">
                    Visit Us
                  </h3>

                  <p className="text-gray-400">
                   Mohali, Punjab
                  </p>

                </div>

              </div>

            </div>

            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-orange-500 transition">

              <div className="flex items-center gap-4">

                <FaPhoneAlt className="text-3xl text-orange-500" />

                <div>

                  <h3 className="font-bold text-xl">
                    Phone
                  </h3>

                  <p className="text-gray-400">
                    +91 1151234578
                  </p>

                </div>

              </div>

            </div>

            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-orange-500 transition">

              <div className="flex items-center gap-4">

                <FaEnvelope className="text-3xl text-orange-500" />

                <div>

                  <h3 className="font-bold text-xl">
                    Email
                  </h3>

                  <p className="text-gray-400">
                    aarise51@gmail.com
                  </p>

                </div>

              </div>

            </div>

            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-orange-500 transition">

              <div className="flex items-center gap-4">

                <FaClock className="text-3xl text-orange-500" />

                <div>

                  <h3 className="font-bold text-xl">
                    Working Hours
                  </h3>

                  <p className="text-gray-400">
                    Monday - Saturday
                  </p>

                  <p className="text-gray-400">
                    5:00 AM - 11:00 PM
                  </p>

                </div>

              </div>

            </div>

            

            <div className="flex gap-5 mt-8">

              <button className="bg-orange-500 p-4 rounded-full hover:scale-110 duration-300">
                <FaInstagram />
              </button>

              <button className="bg-orange-500 p-4 rounded-full hover:scale-110 duration-300">
                <FaFacebookF />
              </button>

              <button className="bg-orange-500 p-4 rounded-full hover:scale-110 duration-300">
                <FaLinkedinIn />
              </button>

            </div>

          </div>

        </div>

        

        <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 shadow-2xl">

          <h2 className="text-3xl font-bold mb-8 text-center">
            Send Us A Message
          </h2>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-orange-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-orange-500"
          />

          <input
            type="text"
            placeholder="Subject"
            className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-orange-500"
          />

          <textarea
            rows="6"
            placeholder="Your Message..."
            className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-6 outline-none focus:border-orange-500"
          ></textarea>

          <button className="w-full bg-orange-500 py-4 rounded-lg font-bold hover:bg-orange-600 flex justify-center items-center gap-3 transition">

            <FaPaperPlane />

            Send Message

          </button>

        </div>

      </section>

      

      {/* <section className="px-6 pb-20">

        <h2 className="text-4xl font-bold text-center mb-8">
          Find Us
        </h2>

        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden border border-zinc-700">

          <iframe
            title="map"
            src="https://www.google.com/maps?q=New+York&output=embed"
            className="w-full h-[450px]"
          ></iframe>

        </div>

      </section> */}

     

      <section className="bg-zinc-900 py-20">

        <h2 className="text-4xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h2>

        <div className="max-w-4xl mx-auto space-y-6 px-6">

          <div className="bg-black p-6 rounded-xl">
            <h3 className="text-orange-500 font-bold">
              Do I need gym experience?
            </h3>

            <p className="text-gray-400 mt-2">
              No. Our trainers will guide beginners from day one.
            </p>
          </div>

          <div className="bg-black p-6 rounded-xl">
            <h3 className="text-orange-500 font-bold">
              Do you provide diet plans?
            </h3>

            <p className="text-gray-400 mt-2">
              Yes, personalized nutrition guidance is available.
            </p>
          </div>

          <div className="bg-black p-6 rounded-xl">
            <h3 className="text-orange-500 font-bold">
              Can I book a free consultation?
            </h3>

            <p className="text-gray-400 mt-2">
              Yes. Book your first consultation with our coaches.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
};

export default Contact;