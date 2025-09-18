import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });

  // Fetch items on load
  useEffect(() => {
    axios.get("http://localhost:5000/items")
      .then(res => setItems(res.data))
      .catch(err => console.log("Error fetching items:", err));
  }, []);

  // Add Item
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/items", form);
    setItems([...items, res.data]);
    setForm({ name: "", description: "" });
  };

  // Update Item
  const handleUpdate = async (id) => {
    const newName = prompt("Enter new name:");
    if (!newName) return;
    const res = await axios.put(`http://localhost:5000/items/${id}`, { name: newName });
    setItems(items.map(item => item._id === id ? res.data : item));
  };

  // Delete Item
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/items/${id}`);
    setItems(items.filter(item => item._id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>CRUD Application</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <button type="submit">Add Item</button>
      </form>

      <ul>
        {items.map(item => (
          <li key={item._id}>
            <b>{item.name}</b>: {item.description}
            <button onClick={() => handleUpdate(item._id)}>Update</button>
            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
