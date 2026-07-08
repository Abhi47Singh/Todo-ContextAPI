import React from "react";
import useTodo from "../ContextAPI/Todo";

function TodoInput() {
  const { userTodo, setUserTodo, addTodo } = useTodo();

  const handleAddTodo = () => {
    addTodo();
  };

  return (
    <div className="flex w-[60%] justify-center items-center gap-4 rounded-md bg-purple-600/30 shadow-lg backdrop-blur-lg">
      <input
        type="text"
        placeholder="Write Your Task..."
        className="w-[90%] p-2 outline-none"
        value={userTodo}
        onChange={(e) => setUserTodo(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAddTodo();
        }}
      />

      <div
        className="bg-green-500 rounded-md p-2 flex justify-center items-center gap-1 text-xl font-semibold min-w-[10%] cursor-pointer"
        onClick={handleAddTodo}
      >
        ADD
        <i className="fa-solid fa-plus text-[16px]"></i>
      </div>
    </div>
  );
}

export default TodoInput;
