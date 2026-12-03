// import "./about1.css"
// const About=()=>{
//     return(
       
//         <div>
//             <h2>About FitnesHub</h2>
//             <p>Welcome to FitnesHub, your ultimate fitness destination.
//                  We provide state-of-the-art facilities, expert trainers,
//                  and a supportive community to help you achieve your fitness goals.</p>
//                  <ul className="ab">
//                   <li>Modern Equipment</li>
//                     <li> Flexible Classes</li>
//                     <li>Community Support</li>
//                     <li> Professional Trainers</li>
//                     <li>Personalized Plans</li>
//                     <li>Nutrition Guidance</li>
//                  </ul>

//         </div>
//     )
// }
// export default About


//  

import "./about1.css";
import { Link } from "react-router-dom";


const About = () => {
  return (
    <div className="about bg-black text-white">

      {/* Hero */}
      <section className="about-hero">
        <h1>
          Welcome to <span>AARISE 5</span>
        </h1>

        <p>
          Rise Stronger. Live Healthier. Inspired by
          <span> "ਚੜ੍ਹਦੀ ਕਲਾ"</span>
        </p>
      </section>

      {/* Story */}
      <section className="about-content">

        <div className="left">

          <h2>Our Story</h2>

          <p>
            AARISE 5 was created with one vision—to build a fitness
            community where everyone can achieve their best version.
            Inspired by the Punjabi spirit of
            <span> "ਚੜ੍ਹਦੀ ਕਲਾ"</span>,
            our gym motivates members to stay positive,
            disciplined, and committed every single day.
          </p>

          <p>
            We believe fitness is not only about lifting weights.
            It is about improving your physical health,
            mental strength, confidence, and lifestyle.
            Whether you are a beginner or an experienced athlete,
            AARISE provides everything you need under one roof.
          </p>

        </div>

        <div className="right">

          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900"
            alt="AARISE Gym"
          />

        </div>

      </section>

      {/* Features */}

      <section className="why">

        <h2>Why Choose AARISE?</h2>

        <div className="features">

          <div className="card">
            <h3>🏋 Premium Equipment</h3>
            <p>
              Modern strength, cardio and functional training equipment.
            </p>
          </div>

          <div className="card">
            <h3>👨‍🏫 Expert Trainers</h3>
            <p>
              11 experienced fitness coaches dedicated to helping you succeed.
            </p>
          </div>

          <div className="card">
            <h3>🥗 Nutrition Guidance</h3>
            <p>
              Customized meal plans for muscle gain, fat loss and healthy living.
            </p>
          </div>

          <div className="card">
            <h3>🧘 Group Classes</h3>
            <p>
              Yoga, CrossFit, HIIT, Functional Training and Zumba sessions.
            </p>
          </div>

          <div className="card">
            <h3>💧 Smart Health Tools</h3>
            <p>
              BMI Calculator, Water Intake Tracker and Fitness Progress Monitoring.
            </p>
          </div>

          <div className="card">
            <h3>👨‍👩‍👧 AARISE Community</h3>
            <p>
              Train with passionate people in a motivating and supportive environment.
            </p>
          </div>

        </div>

      </section>

      {/* Facilities */}

      <section className="mission">

        <h2>Our Facilities</h2>

        <p>
          ✔ Luxury Gym Interior <br />
          ✔ Separate Changing Rooms for Men & Women <br />
          ✔ Cardio Zone <br />
          ✔ Strength Training Area <br />
          ✔ CrossFit Zone <br />
          ✔ Yoga Studio <br />
          ✔ Personal Training <br />
          ✔ Nutrition Consultation <br />
          ✔ Locker Facility <br />
          ✔ Clean Washrooms <br />
          ✔ Safe & Hygienic Environment
        </p>

      </section>

      {/* Mission */}

      <section className="mission">

        <h2>Our Mission</h2>

        <p>
          At AARISE, our mission is to inspire every individual to
          become healthier, stronger, and more confident.
          We combine world-class facilities, expert coaching,
          personalized fitness plans, and continuous motivation
          to help our members achieve long-term success.
        </p>

      </section>

      {/* Join */}

      <section className="join">

        <h2>Become Part of AARISE Family</h2>

        <p>
          Every workout is a step toward a stronger future.
          Join AARISE today and begin your transformation with
          expert trainers, premium facilities and the spirit of
          <span> "ਚੜ੍ਹਦੀ ਕਲਾ"</span>.
        </p>

      
        {/* <button>Join AARISE</button> */}
         <Link to="/Membership">
    <button>Join AARISE</button>
  </Link>

      </section>

    </div>
  );
};

export default About;