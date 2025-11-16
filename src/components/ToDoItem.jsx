import React, { useState, useEffect } from 'react';
import { useTodo } from './../context/ToDoContext';

function ToDoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setIsTodoEditable(false);
  };

  const toggleCompleted = () => {
    toggleComplete(todo.id);
  };

  useEffect(() => {
    setIsTodoEditable(false);
    setTodoMsg(todo.todo);
  }, [todo, todo.completed]);

  return (
    <div
      className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black $
        {todo.completed ? 'bg-[#c6e9a7]' : 'bg-[#ccbed7]'}
      `}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={toggleCompleted}
        className="cursor-pointer shrink-0"
      />
      <input
        type="text"
        readOnly={!isTodoEditable}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        className={`flex-grow border outline-none w-full bg-transparent rounded-lg $
          {isTodoEditable ? 'border-black/10 px-2' : 'border-transparent'}
        `}
      />
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
        onClick={() => {
          if (todo.completed) return;
          if (isTodoEditable) {
            editTodo();
          } else {
            setIsTodoEditable(!isTodoEditable);
          }
        }}
        disabled={todo.completed}
      >
        {isTodoEditable ? ' \u{1F4C1} ' : '✏️'}
      </button>
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
        onClick={() => {
          deleteTodo(todo.id);
        }}
      >
        ❌
      </button>
    </div>
  );
}

export default ToDoItem;