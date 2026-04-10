import { useState } from "react";

function TodoForm({ tasks, setTasks }) {
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("low");

  const handleAdd = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
      priority: priority,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
        }}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">Low</option>
        <option value="moderate">Moderate</option>
        <option value="high">High</option>
      </select>

      <button 
        onClick={handleAdd}
        style={{
            padding: "10px",
            borderRadius: "5px",
            backgroundColor: "#3b82f6",
            color: "#fff",
            border: "none",
            transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
        onMouseLeave={(e) => (e.target.style.opacity = "1")}
      >
        Add</button>
    </div>
  );
}

export default TodoForm;