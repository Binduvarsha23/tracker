import React, { useState, useEffect } from "react";
import AddHabit from "./components/AddHabit";
import HabitList from "./components/HabitList";
import CalendarView from "./components/CalendarView";
import ProgressSummary from "./components/ProgressSummary";
import axios from "axios";
import "./App.css"; // The new elegant CSS

function App() {
  const [habits, setHabits] = useState([]);

  const fetchHabits = async () => {
    const res = await axios.get("http://localhost:5000/habits");
    setHabits(res.data);
  };

  useEffect(() => {
    // This function will also need to be passed to AddHabit
    fetchHabits();
  }, []);

  return (
    <div className="app-container">
      <h1>Mini Habit Tracker</h1>
      
      {/* ADD HABIT - Top Card (Full width) */}
      <div className="card">
        {/* NOTE: I assume you updated AddHabit to receive fetchHabits */}
        <AddHabit fetchHabits={fetchHabits} /> 
      </div>

      {/* MAIN CONTENT GRID - 3 Columns on large screens */}
      <div className="main-content-grid">
        
        {/* COLUMN 1: Calendar View */}
        <div className="card">
          <CalendarView habits={habits} />
        </div>

        {/* COLUMN 2: Habit List */}
        <div className="card">
          <HabitList habits={habits} setHabits={setHabits} />
        </div>

        {/* COLUMN 3: Progress Summary */}
        <div className="card">
          <ProgressSummary habits={habits} />
        </div>
      </div>
    </div>
  );
}

export default App;