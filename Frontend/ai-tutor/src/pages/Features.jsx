import React from "react";
import Navbar from "../components/Navbar";
export default function Features() {
  const features = [
    { title: "Personalized Learning", desc: "AI recommends topics based on your performance." },
    { title: "Quiz & Practice", desc: "Take quizzes to test understanding and track progress." },
    { title: "Performance Analysis", desc: "AI highlights weak areas and suggests improvements." },
    { title: "AI Tutor Chat", desc: "Interact with AI to clarify doubts instantly." },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden">
        <Navbar />
      <div className="relative max-w-6xl mx-auto p-10">
        <h1 className="text-4xl font-bold text-center mb-12 text-sky-400">Features</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="p-6 bg-white/10 border border-white/20 rounded-2xl backdrop-blur-lg hover:scale-105 transition transform">
              <h2 className="text-2xl font-semibold text-sky-300 mb-3">{feature.title}</h2>
              <p className="text-gray-200">{feature.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}