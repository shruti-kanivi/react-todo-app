import TaskItem from "./TaskItem";
import "./App.css";
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  function handleAdd() {
    if (newTask.trim() === "") return;

    const taskObject = {
      id: Date.now(),
      title: newTask,
      completed: false,
    };

    setTasks([...tasks, taskObject]);
    setNewTask("");
  }

  function handleDelete(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  function handleToggle(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
    setTasks(updatedTasks);
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>React To-Do App</h1>

      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={handleAdd}>Add</button>
      <p>Total Tasks: {tasks.length}</p>
      <p>Active: {tasks.filter((task) => !task.completed).length}</p>
      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
