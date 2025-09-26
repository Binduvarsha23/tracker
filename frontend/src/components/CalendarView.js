// File: src/components/CalendarView.js
import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import axios from "axios";

function CalendarView({ habits }) {
  const [date, setDate] = React.useState(new Date());

  const tileContent = ({ date, view }) => {
    if (view === "month") {
      const formatted = date.toISOString().split("T")[0];
      const completed = habits.some(h => 
        h.logs.some(log => log.date === formatted && log.completed === true)
      );
      return completed ? <span style={{color: "green"}}>●</span> : null;
    }
  };

  return (
    <div>
      <h2>Calendar View</h2>
      <Calendar value={date} onChange={setDate} tileContent={tileContent}/>
    </div>
  );
}


export default CalendarView;
