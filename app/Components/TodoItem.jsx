// // app/components/TodoItem.jsx
// "use client";
// import { startProgress, stopProgress } from "@/lib/nprogressClient";
// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function TodoItem({ todo }) {
//   const [saving, setSaving] = useState(false);
//   const router = useRouter();

//   async function toggleComplete() {
//     setSaving(true);
//     startProgress();
//     try {
//       await fetch("/api/todos", {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ id: todo._id, completed: !todo.completed }),
//       });
//       router.refresh();
//       window.dispatchEvent(new CustomEvent("todos:changed"));
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setSaving(false);
//       stopProgress();
//     }
//   }

//   async function deleteTodo() {
//     if (!confirm("Delete this todo?")) return;
//     startProgress();
//     setSaving(true);
//     try {
//       await fetch("/api/todos", {
//         method: "DELETE",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ id: todo._id }),
//       });
//       router.refresh();
//       window.dispatchEvent(new CustomEvent("todos:changed"));
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setSaving(false);
//       stopProgress();
//     }
//   }

//   return (
//     <li className="flex items-center justify-between py-3">
//       <div className="flex items-center gap-3 flex-1">
//         <input
//           type="checkbox"
//           checked={todo.completed}
//           onChange={toggleComplete}
//           disabled={saving}
//           className="h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500"
//         />
//         <span
//           className={`text-base ${
//             todo.completed ? "line-through text-gray-400" : "text-gray-800"
//           }`}
//         >
//           {todo.text}
//         </span>
//       </div>

//       <button
//         onClick={deleteTodo}
//         disabled={saving}
//         className="text-red-500 hover:text-red-700 text-sm font-medium disabled:opacity-50"
//       >
//         Delete
//       </button>
//     </li>
//   );
// }

// app/components/TodoItem.jsx
"use client";
import { startProgress, stopProgress } from "@/lib/nprogressClient";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function TodoItem({ todo, allTodos, setAllTodos }) {
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  // ✅ Optimistic Toggle
  async function toggleComplete() {
    setSaving(true);
    startProgress();
    // 🟢 Optimistic UI update
    const oldTodos = [...allTodos];
    const updatedTodos = allTodos.map((t) =>
      t._id === todo._id ? { ...t, completed: !t.completed } : t
    );
    setAllTodos(updatedTodos);

    try {
      const res = await fetch("/api/todos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: todo._id, completed: !todo.completed }),
      });

      if (!res.ok) throw new Error("Toggle failed");
      router.refresh();
    } catch (err) {
      console.error(err);
      // ❌ rollback if error
      setAllTodos(oldTodos);
    } finally {
      stopProgress();
      setSaving(false);
    }
  }

  // ✅ Optimistic Delete
  async function deleteTodo() {
    if (!confirm("Delete this todo?")) return;
    setSaving(true);
    startProgress();

    // 🟢 Optimistic remove
    const oldTodos = [...allTodos];
    const filteredTodos = allTodos.filter((t) => t._id !== todo._id);
    setAllTodos(filteredTodos);

    try {
      const res = await fetch("/api/todos", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: todo._id }),
      });

      if (!res.ok) throw new Error("Delete failed");
      router.refresh();
    } catch (err) {
      console.error(err);
      // ❌ rollback if failed
      setAllTodos(oldTodos);
      alert("Delete failed!");
    } finally {
      stopProgress();
      setSaving(false);
    }
  }

  return (
    <li className="flex items-center justify-between py-3 transition-all duration-150 ease-in-out">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={toggleComplete}
          disabled={saving}
          className="h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500"
        />
        <span
          className={`text-base ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.text}
        </span>
      </div>

      <button
        onClick={deleteTodo}
        disabled={saving}
        className="text-red-500 hover:text-red-700 text-sm font-medium disabled:opacity-50"
      >
        Delete
      </button>
    </li>
  );
}
