"use client";

import { useState, useEffect } from "react";
import TodoItem from "./TodoItem";

export default function TodoListClient({ initialTodos }) {
  const [allTodos, setAllTodos] = useState(initialTodos);

  // 👇 listen for changes from AddTodo
  //   useEffect(() => {
  //     async function refreshTodos() {
  //       const res = await fetch("/api/todos");
  //       const data = await res.json();
  //       if (res.ok && data.success) {
  //         setAllTodos(data.todos);
  //       }
  //     }

  //     window.addEventListener("todos:changed", refreshTodos);
  //     return () => window.removeEventListener("todos:changed", refreshTodos);
  //   }, []);

  useEffect(() => {
    setAllTodos(initialTodos); // 👈 இதைச் சேர்க்கவும்
  }, [initialTodos]); // initialTodos மாறும்போது state-ஐ அப்டேட் செய்யும்

  if (!allTodos.length)
    return (
      <p className="text-center text-gray-400 italic">
        No todos yet — add one above!
      </p>
    );

  return (
    <ul className="divide-y divide-gray-200">
      {allTodos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          allTodos={allTodos}
          setAllTodos={setAllTodos}
        />
      ))}
    </ul>
  );
}
