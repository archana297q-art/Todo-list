import React, { useState } from "react";
import "./Todolist.css";

const Todolist = () => {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleAdd = () => {
    if (task.trim() === "") return;

    if (editId) {
      // Update
      setTodoList(
        todoList.map((item) =>
          item.id === editId ? { ...item, name: task } : item
        )
      );
      setEditId(null);
    } else {
      // Add
      const newTodo = {
        id: Date.now(),
        name: task,
        date: new Date().toLocaleDateString(),
      };

      setTodoList([...todoList, newTodo]);
    }

    setTask("");
  };

  const handleEdit = (id, name) => {
    setTask(name);
    setEditId(id);
  };

  const handleDelete = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  };

  return (
    <div className="todo-container">
      <h2>Todo List</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAdd}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <ul>
        {todoList.map((item) => (
          <li key={item.id}>
            <span>
              {item.name} - {item.date}
            </span>

            <div>
              <button onClick={() => handleEdit(item.id, item.name)}>
                Edit
              </button>
              <button onClick={() => handleDelete(item.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todolist;