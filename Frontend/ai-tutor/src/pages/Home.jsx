import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import { app } from "../firebase"; // Your Firebase initialization file

function Home() {
  const navigate = useNavigate();
  const db = getFirestore(app);
  const [courses, setCourses] = useState([]);

  // Fetch courses from Firestore
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const courseCol = collection(db, "courses");
        const courseSnapshot = await getDocs(courseCol);
        const courseList = courseSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCourses(courseList);
      } catch (err) {
        console.error("Error fetching courses:", err);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="bg-[#020617] text-white min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28">
        <h1 className="text-5xl font-bold leading-tight">
          Learn Smarter with <span className="text-sky-400">AI Tutor</span>
        </h1>
        <p className="text-gray-400 mt-6 max-w-2xl">
          AI Tutor helps students learn faster using personalized AI assistance,
          smart courses, and real-time explanations.
        </p>
        <div className="mt-8 space-x-4">
          <button
            onClick={() => navigate("/register")}
            className="bg-sky-400 px-6 py-3 rounded-lg font-semibold hover:bg-sky-500"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate("/courses")}
            className="border border-gray-500 px-6 py-3 rounded-lg hover:bg-gray-800"
          >
            Explore Courses
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-8 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-16">
          Powerful Learning Features
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md border border-white/10">
            <h3 className="text-xl font-semibold mb-3 text-sky-400">AI Doubt Solver</h3>
            <p className="text-gray-400">
              Ask any question and get instant explanations powered by AI.
            </p>
          </div>
          <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md border border-white/10">
            <h3 className="text-xl font-semibold mb-3 text-sky-400">Smart Courses</h3>
            <p className="text-gray-400">
              Interactive courses designed with adaptive learning paths.
            </p>
          </div>
          <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md border border-white/10">
            <h3 className="text-xl font-semibold mb-3 text-sky-400">AI Study Assistant</h3>
            <p className="text-gray-400">
              Personalized learning recommendations and study help.
            </p>
          </div>
        </div>
      </section>

      {/* AI ASSISTANT */}
      <section className="px-8 py-20 bg-slate-900 text-center">
        <h2 className="text-3xl font-semibold mb-6">Your Personal AI Teacher</h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Chat with AI Tutor to solve doubts, learn new concepts, and practice problems instantly.
        </p>
        <button
          onClick={() => navigate("/ai-assistant")}
          className="mt-8 bg-sky-400 px-8 py-3 rounded-lg font-semibold hover:bg-sky-500"
        >
          Try AI Assistant
        </button>
      </section>

      {/* COURSES SECTION */}
      <section className="px-8 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-16">Popular Courses</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {courses.slice(0, 6).map((course) => (
            <div
              key={course.id}
              onClick={() => navigate(`/quiz/${course.id}`)}
              className="bg-white/10 p-6 rounded-xl border border-white/10 cursor-pointer hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold mb-2">{course.name}</h3>
              <p className="text-gray-400 text-sm">
                {course.description.length > 80
                  ? course.description.substring(0, 80) + "..."
                  : course.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="text-center py-24 bg-slate-900">
        <h2 className="text-4xl font-bold mb-6">Start Learning with AI Today</h2>
        <button
          onClick={() => navigate("/register")}
          className="bg-sky-400 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-sky-500"
        >
          Join Now
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-gray-500 border-t border-gray-800">
        © 2026 AI Tutor. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;