import React from 'react';
import { Link } from 'react-router-dom';

const tasks = [
  { id: 1, taskName: "Design Homepage", description: "Create UI for homepage", status: "In Progress", dueDate: "2025-10-05" },
  { id: 2, taskName: "API Integration", description: "Connect with REST API", status: "Pending", dueDate: "2025-10-15" },
  { id: 3, taskName: "Testing", description: "Perform unit testing", status: "Completed", dueDate: "2025-09-30" },
];

const ViewTasks = () => {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2>View Tasks</h2>
        <Link to="/add-task" style={styles.addTaskLink}>Add Task</Link>
      </header>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Task Name</th>
            <th>Description</th>
            <th>Status</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.id} style={styles.row}>
              <td>{task.taskName}</td>
              <td>{task.description}</td>
              <td>{task.status}</td>
              <td>{task.dueDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "20px auto",
    padding: "0 15px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },
  addTaskLink: {
    textDecoration: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "4px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  row: {
    borderBottom: "1px solid #ddd",
  },
};

export default ViewTasks;
