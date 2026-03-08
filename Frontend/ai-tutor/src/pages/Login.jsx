import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "../firebase"; // Make sure you export app from firebase.js

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const auth = getAuth(app);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home"); // Successful login
    } catch (error) {
      console.error("Firebase Login Error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen bg-[#020617] overflow-hidden">

      {/* blue glow */}
      <div className="absolute w-[700px] h-[700px] bg-blue-600/30 rounded-full blur-[200px] top-[-200px] left-[-200px]"></div>

      {/* white glow */}
      <div className="absolute w-[600px] h-[600px] bg-white/20 rounded-full blur-[180px] bottom-[-200px] right-[-200px]"></div>

      {/* secondary glow */}
      <div className="absolute w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[160px] top-[40%] left-[40%]"></div>

      <form
        onSubmit={handleLogin}
        className="relative backdrop-blur-xl bg-white/10 border border-white/20 p-10 rounded-2xl w-[450px] shadow-2xl"
      >
        <h1 className="text-white text-3xl font-semibold text-center mb-8">
          AI Tutor
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-5 p-3 rounded-lg bg-white/10 text-white border border-gray-400 focus:border-white outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 p-3 rounded-lg bg-white/10 text-white border border-gray-400 focus:border-white outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-white text-black p-3 rounded-lg font-semibold hover:bg-gray-200 transition">
          Login
        </button>

        <p className="text-gray-300 text-sm text-center mt-6">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-white cursor-pointer hover:underline"
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}