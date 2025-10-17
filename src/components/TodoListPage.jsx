import { useState, useEffect } from 'react';

function TodoListPage() {
  const [currentDate, setCurrentDate] = useState('');
  const [newTodo, setNewTodo] = useState('');
  const [todos, setTodos] = useState([
    { id: 1, text: 'Read', completed: true },
    { id: 2, text: 'Write', completed: false },
    { id: 3, text: '', completed: false },
    { id: 4, text: '', completed: false },
  ]);

  useEffect(() => {
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('en-US', options));
  }, []);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="flex-1 h-screen bg-[#121212] flex flex-col">
      {/* Date Display */}
      <div className="pt-16 pb-4 px-8">
        <p className="text-gray-400 text-2xl text-center font-medium">{currentDate}</p>
      </div>

      {/* To-Do List Container */}
      <div className="flex-1 flex flex-col items-center pt-8 px-8 overflow-y-auto">
        <div className="w-full max-w-3xl">
          {/* To-Do List Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-semibold text-orange-400">To-Do List</h2>
            <button
              onClick={() => setTodos([...todos, { id: Date.now(), text: '', completed: false }])}
              className="p-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353535] text-gray-400 hover:text-gray-200 transition-colors"
              title="Add new task"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          {/* To-Do List Items */}
          <div className="space-y-3 mb-8">
            {todos.map((todo, index) => (
              <div key={todo.id} className="flex items-center gap-4 bg-[#1e1e1e] p-4 rounded-xl border border-[#2d2d2d]">
                <span className="text-gray-400 text-lg font-medium min-w-[30px]">{index + 1}.</span>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-6 h-6 rounded border-2 border-gray-500 bg-transparent checked:bg-orange-500 checked:border-orange-500 cursor-pointer"
                />
                <input
                  type="text"
                  value={todo.text}
                  onChange={(e) => {
                    setTodos(todos.map(t =>
                      t.id === todo.id ? { ...t, text: e.target.value } : t
                    ));
                  }}
                  placeholder="Enter task..."
                  className={`flex-1 bg-transparent text-lg outline-none ${
                    todo.completed ? 'text-gray-500 line-through' : 'text-gray-300'
                  } placeholder-gray-600`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Input Bar at Bottom - Fixed position */}
      <div className="w-full px-8 py-6 border-t border-[#2d2d2d]">
        <div className="w-full max-w-3xl mx-auto">
          <form onSubmit={handleAddTodo} className="bg-[#1e1e1e] rounded-full px-6 py-3 border border-[#2d2d2d] flex items-center gap-3">
            <button
              type="button"
              className="p-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353535] text-gray-400 hover:text-gray-200 transition-colors flex-shrink-0"
              title="Add attachment"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>

            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a new task..."
              className="flex-1 bg-transparent text-gray-300 placeholder-gray-500 outline-none text-lg"
            />

            <button
              type="submit"
              className="p-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white transition-colors flex-shrink-0"
              title="Add task"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m-7-7l7-7 7 7" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TodoListPage;
