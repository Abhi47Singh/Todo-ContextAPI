import React from "react";
import useTodo from "../ContextAPI/Todo";

function TodoList({ todo }) {
  const {
    markDoneTodo,
    removeTodo,
    editTodo,
    editingId,
    editingText,
    setEditingText,
    saveEditedTodo,
    cancelEdit,
  } = useTodo();

  const isEditing = editingId === todo.id;

  return (
    <div
      className={`relative w-[60%] flex items-center justify-between bg-blue-700/20 shadow-md backdrop-blur-2xl rounded-md p-2 text-xl transition-all ${
        todo.completed ? "opacity-60" : "opacity-100"
      }`}
      id={todo.id}
    >
      {todo.completed && (
        <div className="absolute inset-x-2 top-1/2 h-[2px] bg-black -translate-y-1/2 rounded-full" />
      )}

      <div
        className={`w-[90%] flex items-center gap-2 mr-2 pr-2 ${!todo.completed && "border-r"}`}
      >
        <input
          className="scale-150 mt-1 ml-1 cursor-pointer"
          type="checkbox"
          checked={todo.completed}
          onChange={() => markDoneTodo(todo.id)}
        />

        {!todo.completed && isEditing ? (
          <input
            type="text"
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
            className="w-full bg-transparent border-b border-blue-400 outline-none text-white"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEditedTodo(todo.id);
              if (e.key === "Escape") cancelEdit();
            }}
          />
        ) : (
          <p
            className={`w-full ${todo.completed ? "line-through decoration-2 decoration-black" : ""}`}
          >
            {todo.text}
          </p>
        )}
      </div>

      {!todo.completed && isEditing ? (
        <div className="flex justify-center items-center min-w-[10%] gap-4 text-blue-500">
          <i
            className="fa-solid fa-floppy-disk hover:text-green-400 cursor-pointer"
            onClick={() => saveEditedTodo(todo.id)}
          ></i>

          <i
            className="fa-solid fa-xmark cursor-pointer hover:text-red-500"
            onClick={cancelEdit}
          ></i>
        </div>
      ) : (
        !todo.completed && (
          <div className="flex justify-center items-center min-w-[10%] gap-4 text-blue-500">
            <i
              className="fa-regular fa-pen-to-square hover:text-green-400 cursor-pointer"
              onClick={() => editTodo(todo.id, todo.text)}
            ></i>

            <i
              className="fa-solid fa-trash cursor-pointer hover:text-red-500"
              onClick={() => removeTodo(todo.id)}
            ></i>
          </div>
        )
      )}
    </div>
  );
}

export default TodoList;
