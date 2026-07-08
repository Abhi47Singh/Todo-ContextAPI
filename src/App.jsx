import { useCallback, useEffect, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { ToDoContextProvider } from "./ContextAPI/Todo";
import "@fortawesome/fontawesome-free/css/all.min.css";

const STORAGE_KEY = "todoLists";

function App() {
  const [userTodo, setUserTodo] = useState("");
  const [todoLists, setTodoLists] = useState(() => {
    try {
      const storedTodos = localStorage.getItem(STORAGE_KEY);
      return storedTodos ? JSON.parse(storedTodos) : [];
    } catch (error) {
      console.error("Failed to load todos from localStorage:", error);
      return [];
    }
  });
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const addTodo = useCallback(() => {
    const trimmedTodo = userTodo.trim();
    if (trimmedTodo === "") {
      return setUserTodo("");
    }

    const newTodo = {
      id: Date.now(),
      text: trimmedTodo,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTodoLists((prev) => [...prev, newTodo]);
    setUserTodo("");
  }, [userTodo]);

  const editTodo = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEditedTodo = (id) => {
    const trimmedText = editingText.trim();
    if (trimmedText === "") return;

    setTodoLists((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: trimmedText } : todo,
      ),
    );
    setEditingId(null);
    setEditingText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const removeTodo = (id) => {
    setTodoLists((prev) => prev.filter((todo) => todo.id !== id));
  };

  const markDoneTodo = (id) => {
    setTodoLists((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todoLists));
  }, [todoLists]);

  return (
    <ToDoContextProvider
      value={{
        userTodo,
        setUserTodo,
        todoLists,
        setTodoLists,
        addTodo,
        editTodo,
        removeTodo,
        markDoneTodo,
        editingId,
        setEditingId,
        editingText,
        setEditingText,
        saveEditedTodo,
        cancelEdit,
      }}
    >
      <div className="w-full min-h-screen flex flex-col pt-40 items-center font-mono text-white gap-4">
        <h1 className="text-3xl underline italic">ToDo</h1>

        <TodoInput />

        {todoLists.map((todo) => (
          <TodoList key={todo.id} todo={todo} />
        ))}
      </div>
    </ToDoContextProvider>
  );
}

export default App;
