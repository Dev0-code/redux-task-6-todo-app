import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, deleteTodo, updateTodo } from './redux/slice/todoSlice'


function App() {

  const [task, setTask] = useState('')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  const todos = useSelector((state) => state.todos.todos)
  const dispatch = useDispatch()

  const handleAdd = () => {
    if (!task.trim()) return
    dispatch(addTodo(task))
    setTask('')
  }

  const handleUpdate = (id) => {
    if (!editText.trim()) return
    dispatch(updateTodo({ id, newText: editText }))
    setEditId(null)
    setEditText('')
  }

  return (
    <div style={{ width: "400px", margin: "50px auto", textAlign: "center" }}>
      <h1>Todo CRUD App</h1>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add a task"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id} style={{ marginTop: "10px", listStyle: "none" }}>
            {editId === todo.id ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', border: '.5px solid black', padding: "10px", borderRadius: '10px' }}>
                  <input
                  style={{width:'100%',padding:'10px'}}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <button onClick={() => handleUpdate(todo.id)}>Save</button>
                </div>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', border: '.5px solid black', padding: "10px", borderRadius: '10px' }}>
                  <div><span>{todo.text}</span></div>
                  <div>
                    <button onClick={() => {
                      setEditId(todo.id);
                      setEditText(todo.text);
                    }}>
                      Edit
                    </button>
                    <button style={{ marginLeft: '10px' }} onClick={() => dispatch(deleteTodo(todo.id))}>
                      Delete
                    </button>
                  </div>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
export default App
