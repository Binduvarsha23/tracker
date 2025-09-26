import React from "react";
import axios from "axios";

function HabitList({ habits, setHabits }) {

  const toggleCompletion = async (habit, date) => {
    const updatedLogs = habit.logs.map(log =>
      log.date === date ? { ...log, completed: !Boolean(log.completed) } : log
    );

    const res = await axios.put(`http://localhost:5000/habits/${habit._id}`, {
      ...habit,
      logs: updatedLogs
    });

    // Update the shared state in App.js
    setHabits(habits.map(h => h._id === habit._id ? res.data : h));
  };

  return (
    <div>
      <h2>Habits</h2>
      {habits.map(habit => (
        <div key={habit._id} className="habit-item">
          <span>{habit.title}</span>
          {habit.logs.map(log => (
            <input
              key={log.date}
              type="checkbox"
              className="checkbox"
              checked={Boolean(log.completed)}
              onChange={() => toggleCompletion(habit, log.date)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default HabitList;
