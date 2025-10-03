import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  // Fetch items
  useEffect(() => {
    axios.get("http://localhost:5000/items").then((res) => setItems(res.data));
  }, []);

  // Handle input
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Add / Update
  const handleSubmit = () => {
    if (editId) {
      axios.put(`http://localhost:5000/items/${editId}`, form).then((res) => {
        setItems(items.map((item) => (item._id === editId ? res.data : item)));
        setEditId(null);
        setForm({ name: "", email: "" });
      });
    } else {
      axios.post("http://localhost:5000/items", form).then((res) => {
        setItems([...items, res.data]);
        setForm({ name: "", email: "" });
      });
    }
  };

  // Edit
  const handleEdit = (item) => {
    setForm({ name: item.name, email: item.email });
    setEditId(item._id);
  };

  // Delete
  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/items/${id}`).then(() => {
      setItems(items.filter((item) => item._id !== id));
    });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}> CRUD Application</h1>

      <div style={styles.form}>
        <input
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />
        <button onClick={handleSubmit} style={styles.button}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <ul style={styles.list}>
        {items.map((item) => (
          <li key={item._id} style={styles.listItem}>
            <span>
              <strong>{item.name}</strong> – {item.email}
            </span>
            <div>
              <button onClick={() => handleEdit(item)} style={styles.editBtn}>
                 Edit
              </button>
              <button onClick={() => handleDelete(item._id)} style={styles.deleteBtn}>
                 Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    margin: "50px auto",
    maxWidth: "600px",
    padding: "20px",
    borderRadius: "12px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    color: "#333",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    background: "white",
    padding: "12px",
    marginBottom: "10px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  editBtn: {
    backgroundColor: "#2196F3",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    marginRight: "5px",
    cursor: "pointer",
  },
  deleteBtn: {
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default App;
