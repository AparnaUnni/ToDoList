import React, { useState } from "react";
import { Pencil,Trash,Check } from 'lucide-react';

import "./App.css";

function App() {
  const [userInput, setUserInput] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");


  // const addItem = () => {
  //   if (userInput.trim() !== "") {
  //     setList([...list, { id: Math.random(), value: userInput }]);
  //     setUserInput("");
  //   }
  // };

  const addItem = () => {
    if (userInput.trim() !== "") {
      setList([
        ...list,
        { id: Math.random(), value: userInput, completed: false } // new completed property
      ]);
      setUserInput("");
    }
  };
  const toggleComplete = (id) => {
    const updated = list.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setList(updated);
    
  };



  const deleteItem = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  // const editItem = (index) => {
  //   const edited = prompt("Edit the task:");
  //   if (edited && edited.trim() !== "") {
  //     const updated = [...list];
  //     updated[index].value = edited;
  //     setList(updated);
  //   }
  // };

  const editItem = (index) => {
    setEditIndex(index);
    setEditValue(list[index].value);
  };

  const saveEdit = (index) => {
    if (editValue.trim() === "") return;

    const updated = [...list];
    updated[index].value = editValue;
    setList(updated);

    setEditIndex(null); // exit edit mode
  };

  const totalTasks = list.length;
  const completedTasks = list.filter(task => task.completed).length;

  return (
    <div className="container">
      <div className="heading-box">
        <h1 className="heading">TODO LIST</h1>
        
        <div className="task-counter">
        {completedTasks} / {totalTasks}
        </div>
      </div>


      <div className="input-section">
        <input
          type="text"
          placeholder="Enter your task..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className="todo-input"
        />
        <button onClick={addItem} className="todo-button">
          ADD
        </button>
      </div>

      
      <ul className="todo-list">
        {list.map((item, index) => (
          <li key={item.id} className="todo-item">
            
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleComplete(item.id)}
              className="todo-checkbox"
            />

            {editIndex === index ? (
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="edit-input-inline"
              autoFocus
            />
          ) : (
            <span className={`todo-text ${item.completed ? "completed" : ""}`}>
              {item.value}
            </span>
          )}

        
            <div className="todo-actions">

              <button
                onClick={() =>
                  editIndex === index ? saveEdit(index) : editItem(index)
                }
                className="action-button"
                disabled={item.completed}
              >
                {editIndex === index ?  <Check className="save-icon"/> : <Pencil className="edit-icon" />}
              </button>

              <button
                onClick={() => deleteItem(item.id)}
                className="action-button"
                disabled={item.completed}  // disable if completed
              >
                <Trash className="delete-icon"/>
              </button>
              
            </div>
        
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;
