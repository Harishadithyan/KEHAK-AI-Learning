import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";                    // 🔹 Import auth
import { createUserWithEmailAndPassword } from "firebase/auth";  // 🔹 Firebase Auth function

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      // 🔹 Create user with Firebase Auth
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Registered successfully!");
      navigate("/login");  // Redirect to login after successful registration
    } catch (error) {
      console.error("Firebase Registration Error:", error);
      alert(error.message);  // Shows proper Firebase error
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen bg-[#020617] overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute w-[700px] h-[700px] bg-blue-600/30 rounded-full blur-[200px] top-[-200px] left-[-200px]"></div>
      <div className="absolute w-[600px] h-[600px] bg-white/20 rounded-full blur-[180px] bottom-[-200px] right-[-200px]"></div>
      <div className="absolute w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[160px] top-[40%] left-[40%]"></div>

      <form
        onSubmit={handleRegister}
        className="relative backdrop-blur-xl bg-white/10 border border-white/20 p-10 rounded-2xl w-[450px] shadow-2xl"
      >
        <h1 className="text-white text-3xl font-semibold text-center mb-8">Create Account</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-5 p-3 rounded-lg bg-white/10 text-white border border-gray-400 focus:border-white outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-5 p-3 rounded-lg bg-white/10 text-white border border-gray-400 focus:border-white outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full mb-6 p-3 rounded-lg bg-white/10 text-white border border-gray-400 focus:border-white outline-none"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button className="w-full bg-white text-black p-3 rounded-lg font-semibold hover:bg-gray-200 transition">
          Register
        </button>

        <p className="text-gray-300 text-sm text-center mt-6">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-white cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}