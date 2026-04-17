import React from 'react';

function TaskList({ tasks, onDelete }) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index} style={{padding: "5px", borderRadius: "5px"}}>
          {task}
          <button
            onClick={() => onDelete(index)}
            style={{ marginLeft: "10px" }} >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
