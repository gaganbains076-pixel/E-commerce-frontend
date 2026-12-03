
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaStar,
  FaCalendarAlt,
  FaClock,
  FaDumbbell,
  FaArrowLeft,
  FaCheckCircle,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBullseye,
  FaChevronRight,
} from "react-icons/fa";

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
    slug: "navdeep-kaur",
    name: "Navdeep Kaur",
    specialty: "Women's Fitness Coach",
    experience: "5+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: navdeep,
    focus: ["Women's Fitness", "Strength Training", "Fitness Fundamentals"],
    about:
      "Build strength, confidence, and a consistent fitness routine with personalized training guidance. Navdeep focuses on helping women work toward their individual fitness goals in a supportive environment.",
  },
  {
    id: 2,
    slug: "sukhman-singh",
    name: "Sukhman Singh",
    specialty: "Functional Training Coach",
    experience: "3+ Years Experience",
    rating: "4.0",
    status: "Available Today",
    image: sukhman,
    focus: ["Functional Training", "Mobility", "Full-Body Workouts"],
    about:
      "Improve everyday movement, coordination, mobility, and strength through functional training tailored to your current fitness level and goals.",
  },
  {
    id: 3,
    slug: "harsimran-kaur",
    name: "Harsimran Kaur",
    specialty: "Yoga & Mindfulness Coach",
    experience: "6+ Years Experience",
    rating: "4.9",
    status: "Available Today",
    image: harsimran,
    focus: ["Yoga", "Flexibility", "Mindfulness"],
    about:
      "Explore a balanced approach to movement and wellbeing through yoga, flexibility practice, breathing exercises, and mindfulness.",
  },
  {
    id: 4,
    slug: "ravneet-singh",
    name: "Ravneet Singh",
    specialty: "Body Transformation Coach",
    experience: "7+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: ravneet,
    focus: ["Body Transformation", "Strength", "Fitness Planning"],
    about:
      "Work toward your personal transformation goals with structured workouts, progressive training, and practical guidance for building consistent habits.",
  },
  {
    id: 5,
    slug: "karanveer-singh",
    name: "Karanveer Singh",
    specialty: "Athletic Performance Coach",
    experience: "8+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: karanveer,
    focus: ["Athletic Conditioning", "Power", "Performance Training"],
    about:
      "Develop athletic strength, conditioning, coordination, and movement skills through training designed around your performance goals.",
  },
  {
    id: 6,
    slug: "aditya-deshmukh",
    name: "Aditya Deshmukh",
    specialty: "Sports Performance Coach",
    experience: "11+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: aditya,
    focus: ["Sports Conditioning", "Speed", "Performance"],
    about:
      "Improve sports-related conditioning, movement quality, and physical performance with a training approach tailored to your sport and experience.",
  },
  {
    id: 7,
    slug: "siddharth-mehta",
    name: "Siddharth Mehta",
    specialty: "Strength & Conditioning Coach",
    experience: "15+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: siddharth,
    focus: ["Strength Training", "Conditioning", "Progressive Training"],
    about:
      "Build a structured approach to strength and conditioning with workouts adapted to your experience, goals, and training progression.",
  },
  {
    id: 8,
    slug: "riya-chatterjee",
    name: "Riya Chatterjee",
    specialty: "Nutrition Specialist",
    experience: "7+ Years Experience",
    rating: "4.8",
    status: "Available Today",
    image: riya,
    focus: ["Nutrition Education", "Healthy Habits", "Fitness Goals"],
    about:
      "Explore practical nutrition education and sustainable food habits that complement your fitness routine and personal wellbeing goals.",
  },
  {
    id: 9,
    slug: "karthik-rao",
    name: "Karthik Rao",
    specialty: "CrossFit Coach",
    experience: "20+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: karthick,
    focus: ["CrossFit", "Functional Workouts", "Conditioning"],
    about:
      "Build work capacity, functional strength, and conditioning through varied training sessions adapted to your ability and experience.",
  },
  {
    id: 10,
    slug: "michael-anderson",
    name: "Michael Anderson",
    specialty: "Performance & Endurance Coach",
    experience: "18+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: michael,
    focus: ["Endurance", "Conditioning", "Performance"],
    about:
      "Develop endurance and conditioning through structured training that supports your personal performance targets and current fitness level.",
  },
  {
    id: 11,
    slug: "sophie-williams",
    name: "Sophie Williams",
    specialty: "Functional Fitness Coach",
    experience: "11+ Years Experience",
    rating: "5.0",
    status: "Available Today",
    image: Sophie,
    focus: ["Functional Fitness", "Mobility", "Full-Body Training"],
    about:
      "Improve functional movement, mobility, and overall fitness with a balanced approach to full-body training and consistent exercise.",
  },
];

const sessionTypes = [
  "Personal Training",
  "Fitness Assessment",
  "Strength Training",
  "Weight Management",
  "Yoga & Mindfulness",
  "Nutrition Consultation",
];

const timeSlots = [
  "07:00 AM",
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
];

function getLocalDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function makeBookingReference() {
  return `AAR-${Date.now().toString().slice(-8)}`;
}

export default function TrainerProfile() {
  const { slug } = useParams();

  const trainer = trainers.find((item) => item.slug === slug);
  const today = useMemo(() => getLocalDateString(), []);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [sessionType, setSessionType] = useState("Personal Training");
  const [duration, setDuration] = useState("60 minutes");
  const [fitnessGoal, setFitnessGoal] = useState("Build strength");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  if (!trainer) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-5 text-center text-white">
        <div>
          <p className="mb-3 font-bold uppercase tracking-[0.3em] text-orange-500">
            AARISE 5
          </p>
          <h1 className="mb-4 text-4xl font-black">Trainer Not Found</h1>
          <p className="mb-8 text-gray-400">
            This trainer profile does not exist or the URL is incorrect.
          </p>
          <Link
            to="/trainers"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-bold text-white"
          >
            <FaArrowLeft /> View All Trainers
          </Link>
        </div>
      </main>
    );
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    setError("");
    setConfirmation(null);

    if (!selectedDate || !selectedTime) {
      setError("Please select an appointment date and preferred time.");
      return;
    }

    if (selectedDate < getLocalDateString()) {
      setError("Please select today or a future date.");
      return;
    }

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError("Please complete your name, email, and phone number.");
      return;
    }

    const booking = {
      reference: makeBookingReference(),
      trainer: trainer.name,
      trainerSlug: trainer.slug,
      date: selectedDate,
      time: selectedTime,
      sessionType,
      duration,
      fitnessGoal,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
    };

    // This is a local preview, not a saved or confirmed appointment.
    setConfirmation(booking);

    window.setTimeout(() => {
      document.getElementById("booking-confirmation")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 0);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      {/* HERO */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-950 via-zinc-950 to-black" />

        <div className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pb-20 lg:px-12">
          <Link
            to="/trainers"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-gray-300 transition hover:text-orange-400"
          >
            <FaArrowLeft /> All Trainers
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="order-2 lg:order-1">
              <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-orange-500 sm:text-sm">
                <span className="h-px w-8 bg-orange-500" />
                AARISE 5 · Expert Coaching
              </p>

              <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
                Meet Your
                <span className="block text-orange-500">
                  Next-Level Coach.
                </span>
              </h1>

              <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
                {trainer.name}
              </h2>

              <p className="mt-2 text-lg font-semibold text-gray-300 sm:text-xl">
                {trainer.specialty}
              </p>

              <p className="mt-5 max-w-xl leading-8 text-gray-400">
                Your fitness journey is personal. Find the guidance,
                structure, and motivation to work toward your goals.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/80 px-4 py-2 text-sm">
                  <FaDumbbell className="text-orange-500" />
                  {trainer.experience}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/80 px-4 py-2 text-sm">
                  <FaStar className="text-orange-400" />
                  {trainer.rating} Rating
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#book-session"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-4 font-bold text-white shadow-lg shadow-orange-950/40 transition hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <FaCalendarAlt /> Book an Appointment
                </a>

                <a
                  href="#about-trainer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 px-7 py-4 font-bold transition hover:border-orange-500 hover:text-orange-400"
                >
                  Explore Profile <FaChevronRight />
                </a>
              </div>

              <p className="mt-4 text-xs leading-5 text-gray-500">
                Appointment times are preferences until real availability is
                connected to the booking system.
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative mx-auto max-w-lg">
                <div className="absolute -inset-3 rounded-[2rem] bg-orange-500/10 blur-2xl" />

                <div className="relative overflow-hidden rounded-[2rem] border border-orange-500/40 bg-zinc-900 shadow-2xl shadow-orange-950/30">
                  <img
                    src={trainer.image}
                    alt={`${trainer.name} — ${trainer.specialty}`}
                    className="block max-h-[650px] w-full object-contain"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent px-6 pb-6 pt-24 sm:px-8">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                      Your Coach
                    </p>
                    <p className="mt-2 text-2xl font-black sm:text-3xl">
                      {trainer.name}
                    </p>
                    <p className="mt-1 text-sm text-gray-300">
                      {trainer.specialty}
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-5 -left-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 shadow-xl sm:-left-5">
                  <p className="text-xs text-gray-400">Experience</p>
                  <p className="mt-1 font-bold">{trainer.experience}</p>
                </div>

                <div className="absolute -right-2 top-5 rounded-xl border border-orange-500/40 bg-zinc-950/95 px-4 py-3 shadow-xl sm:-right-5">
                  <p className="flex items-center gap-2 text-sm font-bold">
                    <FaStar className="text-orange-400" />
                    {trainer.rating}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">Profile rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about-trainer"
        className="border-y border-zinc-800 bg-zinc-950 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">
              Get to know your coach
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              A training approach built around you.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              {trainer.about}
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-xl text-orange-500">
                <FaBullseye />
              </span>

              <div>
                <h3 className="font-bold">Personalized direction</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Discuss your experience, preferences, and goals with your
                  chosen coach before beginning your training plan.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold sm:text-2xl">Areas of focus</h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Explore the training areas associated with this coach.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {trainer.focus.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-orange-500/60"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 font-bold text-orange-500">
                    0{index + 1}
                  </span>
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-zinc-800 p-5">
              <p className="text-sm text-gray-400">Specialty</p>
              <p className="mt-2 text-lg font-bold text-orange-400">
                {trainer.specialty}
              </p>
              <p className="mt-2 text-sm text-gray-400">
                Experience: {trainer.experience}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* APPOINTMENT BOOKING */}
      <section id="book-session" className="relative py-16 sm:py-24">
        <div className="pointer-events-none absolute left-0 top-20 h-64 w-64 rounded-full bg-orange-600/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">
              Take the next step
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              Book Your <span className="text-orange-500">Session.</span>
            </h2>

            <p className="mt-4 leading-7 text-gray-400">
              Choose your preferred date and time, tell us about yourself,
              and prepare to discuss your fitness goals.
            </p>
          </div>

          {confirmation ? (
            <div
              id="booking-confirmation"
              className="max-w-3xl rounded-3xl border border-green-500/40 bg-zinc-900 p-6 sm:p-10"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-3xl text-green-400">
                <FaCheckCircle />
              </div>

              <h3 className="mt-6 text-2xl font-black sm:text-3xl">
                Booking details prepared!
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                This is a local booking preview, not a confirmed appointment.
                The request has not been sent to or saved in the AARISE 5
                backend.
              </p>

              <div className="mt-6 grid gap-4 rounded-2xl border border-zinc-700 bg-black p-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-gray-500">Reference</p>
                  <p className="mt-1 break-all font-bold text-orange-400">
                    {confirmation.reference}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Trainer</p>
                  <p className="mt-1 font-semibold">
                    {confirmation.trainer}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Preferred date</p>
                  <p className="mt-1 font-semibold">{confirmation.date}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Preferred time</p>
                  <p className="mt-1 font-semibold">{confirmation.time}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Session</p>
                  <p className="mt-1 font-semibold">
                    {confirmation.sessionType}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Duration preference</p>
                  <p className="mt-1 font-semibold">{confirmation.duration}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setSelectedDate("");
                    setSelectedTime("");
                    setError("");
                  }}
                  className="rounded-xl bg-orange-500 px-6 py-3 font-bold transition hover:bg-orange-600"
                >
                  Prepare Another Booking
                </button>

                <Link
                  to="/trainers"
                  className="rounded-xl border border-zinc-700 px-6 py-3 text-center font-bold transition hover:border-orange-500"
                >
                  Explore Other Trainers
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleBookingSubmit}
              className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]"
            >
              {/* DATE AND TIME */}
              <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 sm:p-7">
                <div className="flex items-center gap-4">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="h-16 w-16 rounded-2xl border border-orange-500/40 object-contain"
                  />

                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                      Selected coach
                    </p>
                    <h3 className="mt-1 text-lg font-bold">{trainer.name}</h3>
                    <p className="mt-1 text-sm text-gray-400">
                      {trainer.specialty}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <label
                    htmlFor="appointment-date"
                    className="mb-3 flex items-center gap-2 font-bold"
                  >
                    <FaCalendarAlt className="text-orange-500" />
                    Choose a date
                  </label>

                  <input
                    id="appointment-date"
                    type="date"
                    min={today}
                    required
                    value={selectedDate}
                    onChange={(event) => {
                      setSelectedDate(event.target.value);
                      setError("");
                    }}
                    className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-4 text-white outline-none focus:border-orange-500"
                  />

                  <p className="mt-2 text-xs leading-5 text-gray-500">
                    Choose today or a future date. Actual availability must
                    be verified by the booking system.
                  </p>
                </div>

                <div className="mt-7">
                  <p className="mb-3 flex items-center gap-2 font-bold">
                    <FaClock className="text-orange-500" />
                    Preferred time
                  </p>

                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => {
                          setSelectedTime(time);
                          setError("");
                        }}
                        aria-pressed={selectedTime === time}
                        className={`rounded-lg border px-2 py-3 text-xs font-semibold transition sm:text-sm ${
                          selectedTime === time
                            ? "border-orange-500 bg-orange-500 text-white"
                            : "border-zinc-700 bg-black text-gray-300 hover:border-orange-500 hover:text-orange-400"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
                  <p className="text-sm font-semibold text-orange-300">
                    Preferred time, not live availability
                  </p>
                  <p className="mt-2 text-xs leading-5 text-gray-400">
                    These are selectable preferences. A slot is not reserved
                    until a connected booking system checks and confirms it.
                  </p>
                </div>
              </div>

              {/* BOOKING FORM */}
              <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 sm:p-8">
                <h3 className="text-xl font-black sm:text-2xl">
                  Your appointment details
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Enter your contact details and tell the trainer what you
                  would like to work on.
                </p>

                {error && (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300"
                  >
                    {error}
                  </div>
                )}

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-name"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Full name *
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-zinc-700 bg-black px-4 focus-within:border-orange-500">
                      <FaUser className="text-gray-500" />
                      <input
                        id="booking-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                        placeholder="Enter your full name"
                        className="w-full bg-transparent py-4 text-white outline-none placeholder:text-gray-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Email address *
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-zinc-700 bg-black px-4 focus-within:border-orange-500">
                      <FaEnvelope className="text-gray-500" />
                      <input
                        id="booking-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-w-0 bg-transparent py-4 text-white outline-none placeholder:text-gray-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Phone number *
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-zinc-700 bg-black px-4 focus-within:border-orange-500">
                      <FaPhone className="text-gray-500" />
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        minLength={7}
                        maxLength={20}
                        autoComplete="tel"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="Your phone number"
                        className="w-full min-w-0 bg-transparent py-4 text-white outline-none placeholder:text-gray-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-session"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Session type
                    </label>

                    <select
                      id="booking-session"
                      value={sessionType}
                      onChange={(event) => setSessionType(event.target.value)}
                      className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-4 text-white outline-none focus:border-orange-500"
                    >
                      {sessionTypes.map((session) => (
                        <option key={session} value={session}>
                          {session}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-duration"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Preferred duration
                    </label>

                    <select
                      id="booking-duration"
                      value={duration}
                      onChange={(event) => setDuration(event.target.value)}
                      className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-4 text-white outline-none focus:border-orange-500"
                    >
                      <option>30 minutes</option>
                      <option>45 minutes</option>
                      <option>60 minutes</option>
                      <option>90 minutes</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-goal"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Primary fitness goal
                    </label>

                    <select
                      id="booking-goal"
                      value={fitnessGoal}
                      onChange={(event) => setFitnessGoal(event.target.value)}
                      className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-4 text-white outline-none focus:border-orange-500"
                    >
                      <option>Build strength</option>
                      <option>Weight management</option>
                      <option>Improve endurance</option>
                      <option>Improve flexibility</option>
                      <option>Sports performance</option>
                      <option>General fitness</option>
                      <option>Nutrition guidance</option>
                      <option>Reduce stress and improve wellbeing</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-notes"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Additional notes (optional)
                    </label>

                    <textarea
                      id="booking-notes"
                      rows={4}
                      maxLength={1000}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="Tell your trainer about your goals or preferred training approach..."
                      className="w-full resize-y rounded-xl border border-zinc-700 bg-black px-4 py-4 text-white outline-none placeholder:text-gray-600 focus:border-orange-500"
                    />

                    <p className="mt-2 text-right text-xs text-gray-500">
                      {notes.length}/1000 characters
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-orange-500 px-6 py-4 font-black text-white shadow-lg shadow-orange-950/30 transition hover:-translate-y-0.5 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
                >
                  <FaCalendarAlt />
                  Prepare Appointment Request
                </button>

                <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                  Your details are currently processed in this page only.
                  Submission does not yet send a request or save data to a
                  server.
                </p>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <section className="border-t border-zinc-800 bg-zinc-950 px-5 py-14 text-center sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">
          AARISE 5
        </p>

        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black sm:text-5xl">
          Your goals. Your effort. Your next level.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
          Explore the coaching team and find the trainer who best matches your
          fitness interests.
        </p>

        <Link
          to="/trainers"
          className="mt-8 inline-flex items-center gap-2 rounded-xl border border-orange-500 px-7 py-3 font-bold text-orange-400 transition hover:bg-orange-500 hover:text-white"
        >
          Meet All Trainers <FaChevronRight />
        </Link>
      </section>
    </main>
  );
}
