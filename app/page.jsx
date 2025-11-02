import React from "react";
import AddTodo from "./Components/AddTodo";
import TodoList from "./Components/TodoList";
import TodoListServer from "./Components/TodoListServer";

export const dynamic = "force-dynamic";

const page = () => {
  return (
    <div className="px-5">
      <h1 className="text-center text-5xl font-bold text-neutral-700">
        Todo APP
      </h1>
      <AddTodo />
      {/* <TodoList /> */}
      <TodoListServer />
    </div>
  );
};

export default page;
