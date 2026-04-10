import { useState,useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(true);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  const filteredTasks = tasks
  .filter((task) =>
    (task.text || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  )
  .filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <div 
      style={{
        textAlign: "center",
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        borderRadius: "10px",
        backgroundColor: dark ? "#1e293b" : "#f1f5f9",
        color: dark ? "#fff" : "#000",
      }}
    >
      <h1>Smart Todo App</h1>
      <TodoForm tasks={tasks} setTasks={setTasks} />
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "5px",
          border: "1px solid #ccc",
          boxSizing:"border-box"
        }}
      />

      <p style={{ fontWeight: "bold", marginTop: "10px" }}>
        Total: {total} | Completed: {completed}
      </p>

    
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "15px",
        }}
      >
        <button
          onClick={() => setFilter("all")}
          onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
          onMouseLeave={(e) => (e.target.style.opacity = "1")}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: filter === "all" ? "#3b82f6" : "#e5e7eb",
            color: filter === "all" ? "#fff" : "#000",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
          onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
          onMouseLeave={(e) => (e.target.style.opacity = "1")}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: filter === "active" ? "#3b82f6" : "#e5e7eb",
            color: filter === "active" ? "#fff" : "#000",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
        >
          Active
        </button>

        <button
          onClick={() => setFilter("completed")}
          onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
          onMouseLeave={(e) => (e.target.style.opacity = "1")}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: filter === "completed" ? "#3b82f6" : "#e5e7eb",
            color: filter === "completed" ? "#fff" : "#000",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
        >
          Completed
        </button>
        </div>

      <TodoList tasks={filteredTasks} setTasks={setTasks} dark={dark}/>

      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}

export default App;
