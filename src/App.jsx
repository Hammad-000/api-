import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?completed=true")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((error) => console.error("Error in URL", error));
  }, []);


  useEffect(() => {
    todos.slice(0, 10).forEach((todo) => {
      console.log(todo.completed);  
    });
  }, [todos]);

  return (
    <>
      <h2>Post List</h2>
      <ul>
        {todos.slice(0, 10).map((todo) => (
          <li key={todo.id}>
            <h3>{todo.title}</h3>
            <p>{todo.completed ? "Completed" : "Not completed"}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
