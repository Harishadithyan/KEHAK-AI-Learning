// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AIAssistant from "./pages/AIAssistant";
import Features from "./pages/Features";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses"
import Result from "./pages/Results"
import Quiz from "./pages/Quiz";

// Protected Route component


export default function App() {
  return (
    <Router>
      <div className="bg-[#020617] min-h-screen text-white">

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/features" element={<Features />} />
          <Route path="/contact" element={<Contact />} />

          <Route 
            path="/dashboard" 
            element={
            
                <Dashboard />
             
            } 
          />
<Route path="/courses" element={<Courses />} />
<Route path="/quiz/:courseId" element={<Quiz />} />
<Route path="/result" element={<Result />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Fallback to home if route not found */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}