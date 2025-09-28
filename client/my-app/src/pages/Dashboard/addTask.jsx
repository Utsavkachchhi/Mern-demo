import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddTask = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    taskName: '',
    description: '',
    status: 'Pending',
    dueDate: '',
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert(`Task Added\n\n${JSON.stringify(form, null, 2)}`);
    navigate('/viewtask');
  };

  return (
    <div style={styles.container}>
      <h2>Add Task</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>
          Task Name:
          <input
            style={styles.input}
            type="text"
            name="taskName"
            value={form.taskName}
            onChange={handleChange}
            required
          />
        </label>
        <label style={styles.label}>
          Description:
          <textarea
            style={{ ...styles.input, height: "80px" }}
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </label>
        <label style={styles.label}>
          Status:
          <select
            style={styles.input}
            name="status"
            value={form.status}
            onChange={handleChange}
            required
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </label>
        <label style={styles.label}>
          Due Date:
          <input
            style={styles.input}
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit" style={styles.submitBtn}>Add Task</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "500px",
    margin: "20px auto",
    padding: "15px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    borderRadius: "8px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "15px",
    fontWeight: "600",
  },
  input: {
    marginTop: "5px",
    padding: "8px 10px",
    fontSize: "1em",
    borderRadius: "4px",
    border: "1px solid #ccc",
    width: "100%",
  },
  submitBtn: {
    marginTop: "10px",
    backgroundColor: "#28a745",
    color: "white",
    padding: "10px 15px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default AddTask;
