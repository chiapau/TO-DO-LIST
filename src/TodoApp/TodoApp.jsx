import React, { useState } from 'react'
import './TodoApp.css'
import { RiDeleteBin6Line } from "react-icons/ri";
const TodoApp = () => {
    const [todos, setTodos] = useState([])

    const [input, setInput] = useState("")

    const handleAddTodo = (e) => {
        e.preventDefault()
        if (!input.trim())  return
        const newTodo = {
            id: Date.now(),
            text: input,
            completed: false
        }
        setTodos([...todos, newTodo])
        setInput("")
    }

const toggleComplete = (id) => {
    setTodos(todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
}



const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
}

  return (
    <div> 
        <div className="todo-container">
          <h1>To-Do-List</h1>
          <form action="#" onSubmit={handleAddTodo}>
            <input
              type="text"
              placeholder='Add task'
              value={input}
              onChange={e => setInput(e.target.value)}
            />
            <button type='submit'>Add +</button>
          </form>
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                  className={todo.completed ? "completed" : ""}
                />
                <span onClick={() => toggleComplete(todo.id)}>
                  {todo.text}
                </span>
                <button onClick={() => handleDeleteTodo(todo.id)}><RiDeleteBin6Line /></button>
              </li>
            ))}
          </ul>
        </div>
    </div>
  )
}

export default TodoApp
