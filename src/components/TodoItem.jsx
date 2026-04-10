import { useState } from "react";

function TodoItem({ task, tasks, setTasks, dark }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(task.text);
  
    const deleteTask = () => {
        const updated = tasks.filter((t) => t.id !== task.id);
        setTasks(updated);
    };

    const handleEdit = () => {
        const updated = tasks.map((t) =>
            t.id === task.id ? { ...t, text: newText } : t
        );
        setTasks(updated);
        setIsEditing(false);
    };

  const toggleComplete = () => {
    const updated = tasks.map((t) =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updated);
  };

  return (
    <div style={{ 
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "5px",
            backgroundColor: dark? "#334155": "#ffffffff",
            color: dark ? "#fff" : "#000"
        }}
    >
        {isEditing ? (
        <>
            <input
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
            />
            <button onClick={handleEdit}>Save</button>
        </>
        ) : (
        <>
            <span
            onClick={() => {
                const updated = tasks.map((t) =>
                    t.id === task.id ? { ...t, completed: !t.completed } : t
                );
                setTasks(updated);
            }}
            style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px",
              }}
            >
            {task.text}
            <span 
                style={{ 
                    marginLeft: "10px" ,
                    color:
                        task.priority==="high"
                        ? "red"
                        : task.priority==="moderate"
                        ? "orange"
                        : "green",
                }}
            >
                ({task.priority  || "low"})
            </span>
            </span>

            <button 
                onClick={() => setIsEditing(true)}
                style={{
                    marginRight: "5px",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    border: "none",
                    backgroundColor: "#f59e0b",
                    color: "#fff",
                }}    
            >
                Edit
            </button>
            <button 
                onClick={() =>
                    setTasks(tasks.filter((t) => t.id !== task.id))
                }
                style={{
                    padding: "5px 10px",
                    borderRadius: "5px",
                    border: "none",
                    backgroundColor: "#ef4444",
                    color: "#fff",
                }}    
            >
            Delete
            </button>
         </>
        )}
    </div>
    );
}

export default TodoItem;