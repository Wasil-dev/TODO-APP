import TodoItem from "./TodoItems";

function TodoList({ todos, deleteTodo, completeTodo }) {
  return (
    <ul className="mt-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          completeTodo={completeTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
