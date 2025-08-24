import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import ProblemLogger from "./components/ProblemLogger";
import TopicsTracker from "./components/TopicsTracker";
import GoalsManager from "./components/GoalsManager";
import Navbar from "./components/Navbar";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <BrowserRouter>
        <Navbar />
        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/log-problem" element={<ProblemLogger />} />
            <Route path="/topics" element={<TopicsTracker />} />
            <Route path="/goals" element={<GoalsManager />} />
          </Routes>
        </main>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;