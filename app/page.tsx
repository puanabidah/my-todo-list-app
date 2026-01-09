"use client";
import { useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  // [nama_variable, fungsiUpdate] = useState(nilaiAwal)
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  const handleCheckboxChange = (id: number) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  const deleteTask = (id: number) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
    console.log(updatedTodos);
  };

  return (
    <main className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white flex items-center justify-center flex-col w-full max-w-md min-h-60 shadow-2xl rounded-xl p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          My Daily Tasks
        </h1>

        <div className="flex gap-5 mb-8  w-full">
          <input
            type="text"
            placeholder="Mau ngerjain apa hari ini?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 border border-gray-300 p-2 rounded-lg outline-none text-black focus:border-blue-500"
          />
          <button
            onClick={addTask}
            className="bg-blue-600 px-4 py-2 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-all duration-300 ease-in-out"
          >
            Add
          </button>
        </div>

        <ul className="space-y-3 text-black w-full">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-blue-200 transition-all"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleCheckboxChange(todo.id)}
                className="w-4 h-4 rounded cursor-pointer accent-blue-600"
              />
              <span
                className={`flex-1 ${
                  todo.completed
                    ? "text-gray-400 line-through"
                    : "text-gray-700"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTask(todo.id)}
                className="text-red-500 text-sm hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
