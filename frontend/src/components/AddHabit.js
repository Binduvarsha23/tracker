import React, { useState } from "react";
import axios from "axios";

function AddHabit() {
  const [title, setTitle] = useState("");
  const [frequency, setFrequency] = useState("daily");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const today = new Date().toISOString().split("T")[0];
    const newHabit = {
      title,
      frequency,
      logs: [{ date: today, completed: false }]
    };
    await axios.post("http://localhost:5000/habits", newHabit);
    setTitle("");
    alert("Habit added!");
    window.location.reload(); // simple way to refresh list
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Habit</h2>
      <input 
        type="text" 
        placeholder="Habit Name" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        required
      />
      <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
      </select>
      <button type="submit">Add Habit</button>
    </form>
  );
}

export default AddHabit;
