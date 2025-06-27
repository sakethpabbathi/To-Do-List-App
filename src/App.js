import './App.css';

import React, { useState } from 'react';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="App">
      <h1>📝 To-Do List</h1>
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.map((t, index) => (
          <li key={index}>
            {t}
            <button onClick={() => handleDelete(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
// This is a simple To-Do List application built with React.
// It allows users to add tasks, view them in a list, and delete tasks as needed.
// The application uses React hooks for state management and provides a clean user interface for task management.
// The tasks are stored in a local state array, and the application re-renders whenever the state changes.
// The application is styled with basic CSS to enhance the user experience.
// The To-Do List application is a great example of how to build interactive web applications using React.
// It demonstrates the use of components, state management, and event handling in React.
// This code can be further enhanced by adding features like task editing, task completion status, and persistent storage using localStorage or a backend service.
// The application can also be styled further using CSS frameworks like Bootstrap or Material-UI to improve the visual appeal and responsiveness.
// Overall, this To-Do