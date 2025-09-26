function ProgressSummary({ habits }) {
  const totalLogs = habits.reduce((sum, habit) => sum + (habit.logs ? habit.logs.length : 0), 0);
  const completedLogs = habits.reduce(
    (sum, habit) => sum + (habit.logs ? habit.logs.filter(log => log.completed === true).length : 0),
    0
  );

  const progress = totalLogs > 0 ? Math.round((completedLogs / totalLogs) * 100) : 0;

  return (
    <div>
      <h2>Progress Report</h2>
      
      <p className="summary-detail">Total Habits Tracked: {habits.length}</p>
      <p className="summary-detail">Total Completion Opportunities: {totalLogs}</p>
      
      <span className="summary-progress">{progress}%</span>
      <p className="summary-detail" style={{ fontSize: '1.2em', fontWeight: '500' }}>Overall Success Rate</p>
    </div>
  );
}

export default ProgressSummary;