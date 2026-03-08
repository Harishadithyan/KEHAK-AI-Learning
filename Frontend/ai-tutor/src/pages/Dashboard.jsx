import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getAuth } from "firebase/auth";
import { db } from "../firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  getDocs
} from "firebase/firestore";
import { Line, Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [topicsMap, setTopicsMap] = useState({}); // topicId -> topicName

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return;

    // Fetch topics collection once to map IDs to names
    const fetchTopics = async () => {
      try {
        const snapshot = await getDocs(collection(db, "topics"));
        const map = {};
        snapshot.forEach((doc) => {
          map[doc.id] = doc.data().name;
        });
        setTopicsMap(map);
      } catch (err) {
        console.error("Error fetching topics:", err);
      }
    };

    fetchTopics();

    // Listen for user's results
    const resultsRef = collection(db, "users", user.uid, "results");
    const q = query(resultsRef, orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setResults(data);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading)
    return <p className="text-white text-center mt-20">Loading dashboard...</p>;
  if (!results.length)
    return <p className="text-white text-center mt-20">No results found</p>;

  const lastResult = results[results.length - 1];
  const totalQuizzes = results.length;
  const avgAccuracy =
    results.reduce((acc, r) => acc + r.correct / (r.correct + r.wrong), 0) /
    totalQuizzes;

  // Chart Data
  const lineData = {
    labels: results.map((r, i) => topicsMap[r.topic] || `Quiz ${i + 1}`),
    datasets: [
      {
        label: "Correct",
        data: results.map((r) => r.correct),
        borderColor: "#38BDF8",
        backgroundColor: "rgba(56,189,248,0.2)",
        tension: 0.4,
      },
      {
        label: "Wrong",
        data: results.map((r) => r.wrong),
        borderColor: "#EF4444",
        backgroundColor: "rgba(239,68,68,0.2)",
        tension: 0.4,
      },
    ],
  };

  const doughnutData = {
    labels: ["Correct", "Wrong"],
    datasets: [
      {
        data: [lastResult.correct, lastResult.wrong],
        backgroundColor: ["#38BDF8", "#EF4444"],
      },
    ],
  };

  const barData = {
    labels: results.map((r, i) => topicsMap[r.topic] || `Quiz ${i + 1}`),
    datasets: [
      {
        label: "Time Taken (s)",
        data: results.map((r) => r.timeTaken),
        backgroundColor: "#FACC15",
      },
    ],
  };

  return (
    <div>
         <Navbar />
          <div className="bg-gradient-to-br from-[#020617] to-[#0f172a] min-h-screen text-white p-6">
      <h1 className="text-3xl font-bold mb-6">
        Welcome back <span className="text-sky-400">Student</span>
      </h1>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white/10 p-5 rounded-xl border border-white/20 hover:scale-105 transition">
          <h2 className="text-sm text-gray-300">Total Quizzes</h2>
          <p className="text-2xl font-bold text-sky-400">{totalQuizzes}</p>
        </div>
        <div className="bg-white/10 p-5 rounded-xl border border-white/20 hover:scale-105 transition">
          <h2 className="text-sm text-gray-300">Last Accuracy</h2>
          <p className="text-2xl font-bold text-green-400">
            {((lastResult.correct / (lastResult.correct + lastResult.wrong)) * 100).toFixed(1)}%
          </p>
        </div>
        <div className="bg-white/10 p-5 rounded-xl border border-white/20 hover:scale-105 transition">
          <h2 className="text-sm text-gray-300">Average Accuracy</h2>
          <p className="text-2xl font-bold text-sky-400">{(avgAccuracy * 100).toFixed(1)}%</p>
        </div>
        {lastResult.aiScore && (
          <div className="bg-white/10 p-5 rounded-xl border border-white/20 hover:scale-105 transition">
            <h2 className="text-sm text-gray-300">AI Score</h2>
            <p className="text-2xl font-bold text-green-400">{(lastResult.aiScore * 100).toFixed(2)}%</p>
          </div>
        )}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/10 p-5 rounded-xl border border-white/20">
          <h2 className="text-lg text-sky-400 mb-4">Performance Over Time</h2>
          <Line data={lineData} />
        </div>
        <div className="bg-white/10 p-5 rounded-xl border border-white/20">
          <h2 className="text-lg text-sky-400 mb-4">Last Quiz Accuracy</h2>
          <Doughnut data={doughnutData} />
        </div>
        <div className="bg-white/10 p-5 rounded-xl border border-white/20">
          <h2 className="text-lg text-sky-400 mb-4">Time Taken per Quiz</h2>
          <Bar data={barData} />
        </div>
      </div>

      {/* Quiz History Table */}
      <div className="bg-white/10 p-5 rounded-xl border border-white/20 overflow-x-auto">
        <h2 className="text-lg text-sky-400 mb-4">Quiz History</h2>
        <table className="w-full text-white border-collapse">
          <thead>
            <tr className="border-b border-gray-400">
              <th className="p-2 text-left">#</th>
              <th className="p-2 text-left">Topic</th>
              <th className="p-2 text-left">Correct</th>
              <th className="p-2 text-left">Wrong</th>
              <th className="p-2 text-left">Time (s)</th>
              <th className="p-2 text-left">AI Score</th>
              <th className="p-2 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, index) => (
              <tr key={r.id} className="border-b border-gray-700 hover:bg-white/10">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{topicsMap[r.topic] || r.topic}</td>
                <td className="p-2">{r.correct}</td>
                <td className="p-2">{r.wrong}</td>
                <td className="p-2">{r.timeTaken}</td>
                <td className="p-2">{r.aiScore ? (r.aiScore * 100).toFixed(2) : "-"}</td>
                <td className="p-2">{r.createdAt?.toDate ? r.createdAt.toDate().toLocaleString() : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </div>
   
  );
}

export default Dashboard;