import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { collection, addDoc, updateDoc, doc, getDoc, query, orderBy, limit, getDocs, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { db } from "../firebase";
import * as tf from "@tensorflow/tfjs";

function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function analyzeResult() {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        alert("Please log in to view results!");
        setLoading(false);
        return;
      }

      let latestResult;

      if (location.state) {
        const { correct, wrong, totalQuestions, topic, timeTaken } = location.state;

        // Get course name
        let topicName = topic;
        try {
          const courseSnap = await getDoc(doc(db, "courses", topic));
          if (courseSnap.exists()) topicName = courseSnap.data().title || topic;
        } catch (err) {
          console.log("Course fetch error", err);
        }

        // Save result
        const docRef = await addDoc(
          collection(db, "users", user.uid, "results"),
          { topic, topicName, correct, wrong, totalQuestions, timeTaken, createdAt: serverTimestamp() }
        );

        // AI analysis
        const total = correct + wrong || 1;
        const xs = tf.tensor2d([[correct, wrong, timeTaken]]);
        const ys = tf.tensor2d([[correct / total]]);

        const model = tf.sequential();
        model.add(tf.layers.dense({ units: 8, inputShape: [3], activation: "relu" }));
        model.add(tf.layers.dense({ units: 4, activation: "relu" }));
        model.add(tf.layers.dense({ units: 1, activation: "sigmoid" }));
        model.compile({ optimizer: "adam", loss: "meanSquaredError" });

        await model.fit(xs, ys, { epochs: 50 });
        const pred = model.predict(xs);
        const aiScore = (await pred.data())[0];

        await updateDoc(doc(db, "users", user.uid, "results", docRef.id), { aiScore });

        latestResult = { correct, wrong, totalQuestions, topicName, timeTaken, aiScore };
      } else {
        // Page refresh -> fetch latest
        const resultsRef = collection(db, "users", user.uid, "results");
        const q = query(resultsRef, orderBy("createdAt", "desc"), limit(1));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const data = querySnapshot.docs[0].data();
          latestResult = {
            correct: data.correct,
            wrong: data.wrong,
            totalQuestions: data.totalQuestions,
            topicName: data.topicName || data.topic || "Unknown",
            timeTaken: data.timeTaken,
            aiScore: data.aiScore || null
          };
        } else {
          setLoading(false);
          return;
        }
      }

      setResult(latestResult);
      setPrediction(latestResult.aiScore || null);
      setLoading(false);
    }

    analyzeResult();
  }, [location]);

  if (loading) return <h2 className="text-white text-center mt-20">AI is analyzing your quiz performance...</h2>;
  if (!result) return <h2 className="text-white text-center mt-20">No quiz results found.</h2>;

  const total = result.correct + result.wrong || 1;
  const accuracy = ((result.correct / total) * 100).toFixed(1);

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto", color: "white" }}>
      <h1 className="text-center mb-8 text-3xl font-bold">Quiz Performance Dashboard</h1>

      <div className="bg-gray-800 p-6 rounded-xl mb-6">
        <h2>{result.topicName}</h2>
        <p>Correct: {result.correct}</p>
        <p>Wrong: {result.wrong}</p>
        <p>Time Taken: {result.timeTaken}s</p>
        <p>Accuracy: {accuracy}%</p>
      </div>

      {prediction !== null && (
        <div className="bg-gray-900 p-6 rounded-xl text-center mb-6">
          <h2>AI Learning Analysis</h2>
          <h1 className="text-4xl my-4">{(prediction * 100).toFixed(2)}%</h1>
          {prediction > 0.7 ? (
            <p className="text-green-500">Student understands the concepts well.</p>
          ) : prediction > 0.4 ? (
            <p className="text-yellow-400">Student has moderate understanding. Practice recommended.</p>
          ) : (
            <p className="text-orange-500">Student should revise this topic for better understanding.</p>
          )}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-6 mt-6">
        <button
          onClick={() => navigate("/courses")}
          className="bg-sky-400 px-6 py-3 rounded-lg font-semibold hover:bg-sky-500"
        >
          Courses
        </button>
        <button
          onClick={() => navigate("/ai-assistant")}
          className="bg-sky-400 px-6 py-3 rounded-lg font-semibold hover:bg-sky-500"
        >
          AI Assistant
        </button>
        <button
          onClick={() => navigate("/")}
          className="bg-sky-400 px-6 py-3 rounded-lg font-semibold hover:bg-sky-500"
        >
          Dashboard
        </button>
      </div>
    </div>
  );
}

export default Results;