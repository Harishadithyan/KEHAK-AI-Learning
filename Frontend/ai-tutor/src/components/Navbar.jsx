import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/kehak-logo.png"; // Logo
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div
          className="cursor-pointer flex items-center"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="Kehak Logo" className="h-12 w-auto mr-2" />
        </div>

        {/* Links */}
        <ul className="hidden md:flex space-x-8 text-sm font-medium">
          <li onClick={() => navigate("/")} className="hover:text-sky-400 cursor-pointer">
            Home
          </li>

          {user && (
            <li onClick={() => navigate("/dashboard")} className="hover:text-sky-400 cursor-pointer">
              Dashboard
            </li>
          )}

          <li onClick={() => navigate("/ai-assistant")} className="hover:text-sky-400 cursor-pointer">
            AI Assistant
          </li>

          <li onClick={() => navigate("/features")} className="hover:text-sky-400 cursor-pointer">
            Features
          </li>

          <li onClick={() => navigate("/contact")} className="hover:text-sky-400 cursor-pointer">
            Contact
          </li>
        </ul>

        {/* Buttons */}
        <div className="space-x-3">
          {!user ? (
            <>
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 bg-white text-slate-900 rounded-lg hover:bg-gray-200"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="px-4 py-2 bg-sky-400 rounded-lg hover:bg-sky-500"
              >
                Register
              </button>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;