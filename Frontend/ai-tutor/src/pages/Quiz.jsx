import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import Navbar from "../components/Navbar";

export default function Quiz() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [startTime] = useState(Date.now());
  const [loading, setLoading] = useState(true);

  // Check Firebase Auth
  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        alert("Please log in to attend the quiz!");
        navigate("/login");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // Fetch quiz questions
  useEffect(() => {
    if (!user) return;

    const fetchQuestions = async () => {
      try {
        const querySnapshot = await getDocs(
          collection(db, "courses", courseId, "quizzes")
        );
        const quizList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setQuestions(quizList);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [courseId, user]);

  const handleAnswer = async (option) => {
    if (!user) return;

    let newScore = score;
    if (questions[currentQ].answer === option) newScore += 1;
    setScore(newScore);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const timeTaken = Math.floor((Date.now() - startTime) / 1000);

      // Save result under logged-in user
      try {
        const docRef = await addDoc(
          collection(db, "users", user.uid, "results"),
          {
            topic: courseId,
            correct: newScore,
            wrong: questions.length - newScore,
            totalQuestions: questions.length,
            timeTaken,
            createdAt: serverTimestamp()
          }
        );

        navigate("/result", {
          state: {
            correct: newScore,
            wrong: questions.length - newScore,
            totalQuestions: questions.length,
            topic: courseId,
            timeTaken
          }
        });
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) return <p className="text-white text-center mt-20">Loading quiz...</p>;
  if (!questions.length) return <p className="text-white text-center mt-20">No questions available.</p>;

  const currentQuestion = questions[currentQ];

  return (
    <div>
      <Navbar />
      <div className="max-w-3xl mx-auto mt-20 p-6 bg-white/10 rounded-xl text-white">
        <h2 className="text-2xl font-semibold mb-6">{currentQuestion.question}</h2>
        <div className="grid gap-4">
          {currentQuestion.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(opt)}
              className="bg-sky-400 p-3 rounded-lg hover:bg-sky-500"
            >
              {opt}
            </button>
          ))}
        </div>
        <p className="mt-4 text-gray-300">
          Question {currentQ + 1} of {questions.length}
        </p>
      </div>
    </div>
  );
}