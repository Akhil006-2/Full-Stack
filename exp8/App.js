import React, { useState } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

function App() {
  const [tasks, setTasks] = useState([
    "Learn React",
    "Build an App"
  ]);

  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>My Task Tracker</h1>

      <TaskForm onAddTask={addTask} />
      <hr />

      <TaskList tasks={tasks} onDelete={deleteTask} />
    </div>
  );
}

export default App;