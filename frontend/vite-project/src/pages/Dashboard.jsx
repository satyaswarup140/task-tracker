import React, { useEffect, useState } from "react";
import { getTasks, getInsights } from "../services/api";
import TaskList from "../components/TaskList";
import InsightCard from "../components/InsightCard";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [insights, setInsights] = useState({});

  useEffect(() => {
    (async () => {
      const t = await getTasks();
      setTasks(t.data);
      const i = await getInsights();
      setInsights(i.data);
    })();
  }, []);

  return (
    <div className="pt-24 pb-12 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-blue-50 to-blue-100 min-h-screen">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 flex items-center justify-center gap-3">
          🚗 Vehicle Tracker Dashboard
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          Track your task progress and performance in one place
        </p>
      </header>

      {/* Insights Section */}
      <section className="bg-white shadow-lg rounded-2xl p-8 mb-10 w-full max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          📊 Insights
        </h2>
        <InsightCard data={insights} />
      </section>

      {/* Task List Section */}
      <section className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          🗂️ Task List
        </h2>
        <TaskList tasks={tasks} />
      </section>
    </div>
  );
}

export default Dashboard;
