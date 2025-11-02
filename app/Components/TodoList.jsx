// app/components/TodoList.jsx
"use client";
import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchTodos() {
    try {
      setLoading(true);
      const res = await fetch("/api/todos");
      const data = await res.json();
      if (data.success) setTodos(data.todos);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTodos();
    const handler = () => fetchTodos();
    window.addEventListener("todos:changed", handler);
    return () => window.removeEventListener("todos:changed", handler);
  }, []);

  //   if (loading)
  //     return <p className="text-center text-gray-500">Loading todos...</p>;
  if (!todos.length)
    return (
      <p className="text-center text-gray-400 italic">
        No todos yet — add one above!
      </p>
    );

  return (
    <ul className="divide-y divide-gray-200">
      {todos.map((t) => (
        <TodoItem key={t._id} todo={t} />
      ))}
    </ul>
  );
}
