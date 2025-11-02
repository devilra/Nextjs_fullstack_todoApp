"use client";

import { startProgress, stopProgress } from "@/lib/nprogressClient";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AddTodo() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [notification, setNotification] = useState({
    message: "",
    type: "", // 'success' or 'error'
  });

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification({ message: "", type: "" }), 3000);
  };

  async function handleAdd(e) {
    e.preventDefault();
    if (!text.trim()) return;

    startProgress();
    setLoading(true);
    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(`Todo '${text}' created successfully!`, "success");
        setText("");
        //router.refresh();
        // ✅ இந்த event-ஐ trigger செய்யவும்
        window.dispatchEvent(new CustomEvent("todos:changed"));
      } else {
        showNotification(data.error || "Failed to create Todo.", "error");
      }
    } catch (err) {
      console.error(err);
      showNotification("Network error occurred. Try again.", "error");
    } finally {
      stopProgress();
      setLoading(false);
    }
  }

  const notificationClasses =
    notification.type === "success"
      ? "bg-green-500 border-green-700"
      : "bg-red-500 border-red-700";

  return (
    <form className="space-y-2" onSubmit={handleAdd}>
      {notification.message && (
        <div
          className={`p-4 mb-4 text-white rounded-lg shadow-md border-l-4 ${notificationClasses}`}
          role="alert"
        >
          <p className="font-semibold">{notification.message}</p>
        </div>
      )}
      <div className="flex gap-3 my-6">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          disabled={loading}
          type="submit"
          className={`px-4 py-2 rounded-lg text-white font-medium transition-colors ${
            loading
              ? "bg-indigo-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </div>
    </form>
  );
}
