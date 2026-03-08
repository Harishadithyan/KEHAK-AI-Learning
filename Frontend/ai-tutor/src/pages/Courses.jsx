import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import Navbar from "../components/Navbar";
export default function Courses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const querySnapshot = await getDocs(collection(db, "courses"));
      const coursesList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCourses(coursesList);
    };

    fetchCourses();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
       
      <h1 className="text-4xl font-bold mb-6 text-center text-sky-400">Courses</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white/10 p-6 rounded-xl cursor-pointer hover:scale-105 transition"
            onClick={() => navigate(`/quiz/${course.id}`)}
          >
            <h2 className="text-xl font-semibold text-white">{course.name}</h2>
            <p className="text-gray-400">{course.description}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
    
  );
}