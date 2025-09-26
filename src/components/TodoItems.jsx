import { FiX } from "react-icons/fi"; 

function TodoItem({ todo, deleteTodo, completeTodo }) {
  return (
    <li className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-lg shadow-sm mt-2">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => completeTodo(todo.id)}
          className="w-4 h-4 accent-blue-500"
        />
        <span
          className={`${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-red-500 hover:text-red-700"
      >
        <FiX size={20} />
      </button>
    </li>
  );
}

export default TodoItem;
