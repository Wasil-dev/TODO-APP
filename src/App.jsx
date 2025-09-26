import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import bgImage from "./assets/image3.jpg";

function App() {
  const [todos, setTodos] = useState([]);

  // Add new todo
  const addTodo = (text) => {
    if (text.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
    console.log(todos);
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Toggle complete
  const completeTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div
      className="h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="min-h-screen flex items-center justify-center bg-cover bg-center">
        <div className="bg-white/20 backdrop-blur-[0.9px] border border-white/30 shadow-xl rounded-2xl p-6 w-[400px] max-w-md">
          <h1 className="text-3xl font-bold text-center text-black">
            Todo App{" "}
          </h1>
          <p className="text-center text-black/80 mb-4">Add your todo tasks Here! </p>
          <TodoInput addTodo={addTodo} />
          <TodoList
            todos={todos}
            deleteTodo={deleteTodo}
            completeTodo={completeTodo}
          />
        </div>  
      </div>
    </div>
  );
}

export default App;
