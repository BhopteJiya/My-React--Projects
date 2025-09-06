import React, { useState } from "react";
import { TodoProvider } from "./Context/TodoContext";  // ✅ match the file name

const App = () => {
  const [todos, setTodos] = useState([]);

  // Define functions
  const addtodo = (todo) => {
    setTodos([...todos, { id: Date.now(), todo, completed: false }]);
  };

  const updatetodo = (id, newTodo) => {
    setTodos(todos.map(t => (t.id === id ? { ...t, todo: newTodo } : t)));
  };

  const deletetodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  return (
    <TodoProvider value={{ todos, addtodo, updatetodo, deletetodo, toggleComplete }}>
      <div>
       <div  className="border-2 ring-2">
        <input type=" text" >{addtodo(todo)} </input>
       </div>
       <div>

       </div>
      </div>
    </TodoProvider>
  );
};

export default App;
