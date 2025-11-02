import connectToMongo from "@/lib/mongodb";
import Todo from "@/models/Todo";
import TodoListClient from "./TodoListClient";

export default async function TodoListServer() {
  await connectToMongo();
  const todos = await Todo.find().sort({ createdAt: -1 }).lean();

  const formattedTodos = todos.map((t) => ({
    ...t,
    _id: t._id.toString(),
  }));

  // Server la data fetch panni Client Component ku pass pannuren
  return <TodoListClient initialTodos={formattedTodos} />;
}
