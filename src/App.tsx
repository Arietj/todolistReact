import { useState } from 'react'
import Header from  './components/Header'
import TodoItem from './components/TodoItem'
import Filters from './components/Filters'

export type Todo = {
  id: number
  text: string
  done: boolean
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState("")
  const [filter, setFilter] = useState<"all"|"active"|"done">("all")

  const addTodo = () => {
    if (!text.trim()) return alert("Напиши задачу")
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setText("")
  }

  const toggleTodo = (id: number) =>
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))

  const deleteTodo = (id: number) =>
    setTodos(todos.filter(t => t.id !== id))

  const clearDone = () =>
    setTodos(todos.filter(t => !t.done))

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.done
    if (filter === "done") return todo.done
    return true
  })

  const activeCount = todos.filter(t => !t.done).length
  const doneCount = todos.filter(t => t.done).length

  return (
    <>
      <Header />

      <div className="input-row">
        <input
          type="text"
          placeholder="Новая задача"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button onClick={addTodo}>Добавить</button>
      </div>

      <ul>
        {filteredTodos.length > 0 ? (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          ))
        ) : "Пусто"}
      </ul>

      <Filters filter={filter} setFilter={setFilter} />
      
      <div className="counter">
        Активных: {activeCount} | Выполненных: {doneCount} | Всего: {todos.length}
      </div>

      <button onClick={clearDone}>Очистить выполненные</button>
    </>
  )
}

export default App