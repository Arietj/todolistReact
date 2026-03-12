import type { Todo } from "../App"

type Props = {
  todo: Todo
  toggleTodo: (id: number) => void
  deleteTodo: (id: number) => void
}

export default function TodoItem({ todo, toggleTodo, deleteTodo }: Props) {
  return (
    <li
      className={todo.done ? "done" : ""}
      onClick={() => toggleTodo(todo.id)}
      style={{ cursor: "pointer" }}
    >
      <span>{todo.text}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteTodo(todo.id);
        }}
      >
        ❌
      </button>
    </li>
  )
}