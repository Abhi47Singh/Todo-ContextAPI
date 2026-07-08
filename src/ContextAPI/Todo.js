import { createContext, useContext } from "react";

export const ToDoContext = createContext({
    userTodo: "",
    todoLists: [],
    editingId: null,
    editingText: "",
    setUserTodo: () => { },
    addTodo: () => { },
    editTodo: () => { },
    removeTodo: () => { },
    markDoneTodo: () => { },
    setEditingId: () => { },
    setEditingText: () => { },
    saveEditedTodo: () => { },
    cancelEdit: () => { },
});

export const ToDoContextProvider = ToDoContext.Provider;

export default function useTodo() {
    return useContext(ToDoContext);
}


