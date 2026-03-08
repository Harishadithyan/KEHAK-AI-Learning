import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send data to Flask backend
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const result = await response.json();

      if (result.status === "success") {
        alert(result.message);
        // Clear form fields
        setName("");
        setEmail("");
        setMessage("");
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong! Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden">
      <Navbar />
      <div className="relative max-w-3xl mx-auto p-10">
        <h1 className="text-4xl font-bold text-center mb-12 text-sky-400">
          Contact Us
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-6 bg-white/10 border border-white/20 rounded-2xl p-8 backdrop-blur-xl"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-sky-400"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-sky-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-sky-400"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button
            type="submit"
            className="px-6 py-3 bg-sky-400 rounded-xl hover:bg-sky-500 font-semibold text-white"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}