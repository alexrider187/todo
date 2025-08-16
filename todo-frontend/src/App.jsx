// App.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [todos, setTodos] = useState([]); 
  const [inputText, setInputText] = useState(''); 

  // ✅ Match your Express backend (http://localhost:5000/api/todos)
  const API_URL = 'http://localhost:5000/api/todos'; 

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const response = await axios.get(API_URL);
        setTodos(response.data);
      } catch (error) {
        console.error('Failed to load todos:', error);
        alert('Could not load todos. Is the server running?');
      }
    };
    loadTodos();
  }, []);

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (inputText.trim() === '') return;

    try {
      // ✅ Use `title` + `completed` fields to match backend
      const newTodo = { title: inputText, completed: false };
      const response = await axios.post(API_URL, newTodo);
      setTodos([...todos, response.data]);
      setInputText('');
    } catch (error) {
      console.error('Failed to add todo:', error);
      alert('Could not add task');
    }
  };

  const handleToggleDone = async (id, currentDone) => {
    try {
      const updatedTodo = { completed: !currentDone };
      const response = await axios.put(`${API_URL}/${id}`, updatedTodo);
      setTodos(
        todos.map((todo) =>
          todo._id === id ? response.data : todo
        )
      );
    } catch (error) {
      console.error('Failed to update todo:', error);
      alert('Could not update task');
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error('Failed to delete todo:', error);
      alert('Could not delete task');
    }
  };

  return (
    <div className="opacity-0 animate-fade-in max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-b-3xl shadow-lg">
        <h1 className="text-3xl font-bold text-center">📝 My Todo App</h1>
        <p className="text-center opacity-90 mt-2">What will you do today?</p>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {/* Add Task Form */}
        <form onSubmit={handleAddTodo} className="flex gap-2 mb-6">
          <input
            type="text"
            value={inputText}
            onChange={handleInputChange}
            placeholder="Add a new task..."
            className="flex-grow border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition"
          >
            ➕
          </button>
        </form>

        {/* Task List */}
        <div className="space-y-3">
          {todos.map((todo) => (
            <div
              key={todo._id}
              className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border-l-4 border-blue-400 animate-fade-in"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleDone(todo._id, todo.completed)}
                  className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
                />
                <span
                  className={
                    todo.completed
                      ? "line-through text-gray-400 italic"
                      : "text-gray-800"
                  }
                >
                  {todo.title}
                </span>
              </div>
              <button
                onClick={() => handleDeleteTodo(todo._id)}
                className="text-red-500 hover:text-red-700 hover:scale-110 hover:rotate-3 transition transform duration-200"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {todos.length === 0 && (
          <div className="text-center mt-10">
            <img
              src="https://illustrations.popsy.co/gray/to-do-list.png"
              alt="All done!"
              className="w-24 h-24 mx-auto opacity-70"
            />
            <p className="text-gray-500 mt-2 text-lg">All tasks done! 🎉</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
