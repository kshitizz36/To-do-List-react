import { useState, useEffect } from 'react';
import './App.css';
import { TodoProvider } from './context/ToDoContext';
import ToDoForm from './components/ToDoForm';
import ToDoItem from './components/ToDoItem';

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (todo) => {
    setTodos((prevTodos) => [{ id: Date.now(), ...todo }, ...prevTodos]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prevTodos) => prevTodos.map((prevTodo) => (prevTodo.id === id ? { ...prevTodo, ...todo } : prevTodo)));
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((prevTodo) => prevTodo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prevTodos) => prevTodos.map((prevTodo) => (prevTodo.id === id ? { ...prevTodo, completed: !prevTodo.completed } : prevTodo)));
  };

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="w-full bg-blue-950 max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
        <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos.</h1>
        <div className="mb-4">
          <ToDoForm/>
        </div>
        <div className="flex flex-col gap-y-3 w-full">
          {todos.map((todo) => (
            <div key={todo.id}>
              <ToDoItem todo={todo}/>
            </div>
          ))}
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;