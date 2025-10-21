import React, { useState } from "react";

// ✅ Enum for task priority
enum Priority {
    LOW = "Low",
    MEDIUM = "Medium",
    HIGH = "High",
}

// ✅ Interface for Task structure
interface Task {
    id: number;
    description: string;
    priority: Priority;
    completed: boolean;
}

// ✅ Filter types
type FilterType = "all" | "completed" | "incomplete";

const TaskApp: React.FC = () => {
    // ✅ useState with typed arrays
    const [tasks, setTasks] = useState<Task[]>([]);
    const [description, setDescription] = useState<string>("");
    const [priority, setPriority] = useState<Priority>(Priority.LOW);
    const [filter, setFilter] = useState<FilterType>("all");

    // ✅ Add new task
    const addTask = () => {
        if (description.trim() === "") return;
        const newTask: Task = {
            id: Date.now(),
            description,
            priority,
            completed: false,
        };
        setTasks([...tasks, newTask]);
        setDescription("");
        setPriority(Priority.LOW);
    };

    // ✅ Toggle completion
    const toggleTask = (id: number) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    // ✅ Filter tasks
    const filteredTasks = tasks.filter((task) => {
        if (filter === "completed") return task.completed;
        if (filter === "incomplete") return !task.completed;
        return true;
    });

    return (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h1>📝 Task Manager</h1>

            {/* Add Task Form */}
            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter task..."
                />
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as Priority)}
                >
                    <option value={Priority.LOW}>Low</option>
                    <option value={Priority.MEDIUM}>Medium</option>
                    <option value={Priority.HIGH}>High</option>
                </select>
                <button onClick={addTask}>Add Task</button>
            </div>

            {/* Filter Buttons */}
            <div style={{ marginBottom: "15px" }}>
                <button onClick={() => setFilter("all")}>All</button>
                <button onClick={() => setFilter("completed")}>Completed</button>
                <button onClick={() => setFilter("incomplete")}>Incomplete</button>
            </div>

            {/* Task List */}
            <ul style={{ listStyle: "none", padding: 0 }}>
                {filteredTasks.length === 0 ? (
                    <p>No tasks found.</p>
                ) : (
                    filteredTasks.map((task) => (
                        <li
                            key={task.id}
                            style={{
                                border: "1px solid #ccc",
                                margin: "10px auto",
                                padding: "10px",
                                borderRadius: "8px",
                                width: "60%",
                                textAlign: "left",
                                background: task.completed ? "#e6ffe6" : "#fff",
                            }}
                        >
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => toggleTask(task.id)}
                            />
                            <strong> {task.description}</strong> -{" "}
                            <em>{task.priority}</em>{" "}
                            {task.completed && <span>✅ Completed</span>}
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
};

export default TaskApp;
