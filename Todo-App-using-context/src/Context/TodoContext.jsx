import { createContext, useContext } from "react";

// Create Context with default values
export const TodoContext = createContext({
  todos: [
    {
      id: 1,
      todo: "todo message",
      completed: false,
    },
  ],
  addtodo: (todo) => {},
  updatetodo: (id, todo) => {},
  deletetodo: (id) => {},
  toggleComplete: (id) => {},
});

// Custom hook for easier usage
export const useTodo = () => {
  return useContext(TodoContext);
};

// Export the Provider
export const TodoProvider = TodoContext.Provider;
