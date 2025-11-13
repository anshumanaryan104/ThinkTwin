import { useState, useEffect } from 'react';
import { showToast } from './Toast';
import SkeletonTodoItem from './SkeletonTodoItem';

function TodoListPage() {
  const [currentDate, setCurrentDate] = useState('');
  const [newTodo, setNewTodo] = useState('');
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [deletingIds, setDeletingIds] = useState(new Set());

  useEffect(() => {
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('en-US', options));

    // Fetch todos from backend
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/todos', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (response.ok) {
        setTodos(data.todos || []);
      } else {
        showToast('Failed to load todos', 'error');
      }
    } catch (error) {
      console.error('Failed to fetch todos:', error);
      showToast('Failed to load todos', 'error');
    } finally {
      setLoading(false);
    }
  };

  const addEmptyTodo = async () => {
    setActionLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text: '', completed: false })
      });

      const data = await response.json();
      if (response.ok) {
        setTodos([...todos, data.todo]);
        showToast('Task added successfully', 'success');
      } else {
        showToast('Failed to add task', 'error');
      }
    } catch (error) {
      console.error('Failed to create todo:', error);
      showToast('Failed to add task', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      addEmptyTodo();
      setNewTodo('');
    }
  };

  const updateTodoText = async (id, text) => {
    // Optimistic update
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text } : todo
    ));

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        showToast('Failed to update task', 'error');
        fetchTodos(); // Revert on error
      }
    } catch (error) {
      console.error('Failed to update todo:', error);
      showToast('Failed to update task', 'error');
      fetchTodos(); // Revert on error
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    // Optimistic update
    setTodos(todos.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ completed: !todo.completed })
      });

      if (response.ok) {
        showToast(!todo.completed ? 'Task completed!' : 'Task marked incomplete', 'success');
      } else {
        showToast('Failed to update task', 'error');
        fetchTodos(); // Revert on error
      }
    } catch (error) {
      console.error('Failed to toggle todo:', error);
      showToast('Failed to update task', 'error');
      fetchTodos(); // Revert on error
    }
  };

  const deleteTodo = async (id) => {
    // Add to deleting set
    setDeletingIds(prev => new Set(prev).add(id));

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Remove from list after successful deletion
        setTodos(todos.filter(todo => todo.id !== id));
        showToast('Task deleted successfully', 'success');
      } else {
        showToast('Failed to delete task', 'error');
      }
    } catch (error) {
      console.error('Failed to delete todo:', error);
      showToast('Failed to delete task', 'error');
    } finally {
      // Remove from deleting set
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  return (
    <div className="flex-1 h-screen bg-[#121212] flex flex-col">
      {/* Date Display */}
      <div className="pt-16 lg:pt-16 pb-4 px-4 lg:px-8">
        <p className="text-gray-400 text-xl lg:text-2xl text-center font-medium">{currentDate}</p>
      </div>

      {/* To-Do List Container */}
      <div className="flex-1 flex flex-col items-center pt-4 lg:pt-8 px-4 lg:px-8 overflow-y-auto">
        <div className="w-full max-w-3xl">
          {/* To-Do List Header */}
          <div className="flex items-center justify-between mb-4 lg:mb-6">
            <h2 className="text-2xl lg:text-3xl font-semibold text-orange-400">To-Do List</h2>
            <button
              onClick={addEmptyTodo}
              disabled={loading || actionLoading}
              className="p-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353535] text-gray-400 hover:text-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {actionLoading ? (
                <div className="w-5 h-5 lg:w-6 lg:h-6 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              )}
            </button>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="space-y-2 lg:space-y-3 mb-8">
              {[...Array(5)].map((_, index) => (
                <SkeletonTodoItem key={index} />
              ))}
            </div>
          ) : todos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="text-gray-500 text-center mb-4">
                <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p className="text-xl mb-2">No tasks yet</p>
                <p className="text-sm">Click the + button above to add your first task</p>
              </div>
            </div>
          ) : (
            /* To-Do List Items */
            <div className="space-y-2 lg:space-y-3 mb-8">
              {todos.map((todo, index) => (
                <div key={todo.id} className="flex items-center gap-2 lg:gap-4 bg-[#1e1e1e] p-3 lg:p-4 rounded-xl border border-[#2d2d2d] group">
                  <span className="text-gray-400 text-base lg:text-lg font-medium min-w-[24px] lg:min-w-[30px]">{index + 1}.</span>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="w-5 h-5 lg:w-6 lg:h-6 rounded border-2 border-gray-500 bg-transparent checked:bg-orange-500 checked:border-orange-500 cursor-pointer flex-shrink-0"
                  />
                  <input
                    type="text"
                    value={todo.text}
                    onChange={(e) => updateTodoText(todo.id, e.target.value)}
                    placeholder="Enter task..."
                    className={`flex-1 bg-transparent text-base lg:text-lg outline-none ${
                      todo.completed ? 'text-gray-500 line-through' : 'text-gray-300'
                    } placeholder-gray-600`}
                  />
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    disabled={deletingIds.has(todo.id)}
                    className="p-1.5 lg:p-2 rounded-lg hover:bg-[#2a2a2a] text-gray-500 hover:text-red-400 transition-colors flex-shrink-0 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {deletingIds.has(todo.id) ? (
                      <div className="w-4 h-4 lg:w-5 lg:h-5 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* AI Chat Input Bar at Bottom - Fixed position */}
      <div className="w-full px-4 lg:px-8 py-4 lg:py-6 border-t border-[#2d2d2d]">
        <div className="w-full max-w-3xl mx-auto">
          <div className="bg-[#1e1e1e] rounded-full px-4 lg:px-6 py-2 lg:py-3 border border-[#2d2d2d] flex items-center gap-2 lg:gap-3">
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
              placeholder="Ask AI for help with your tasks..."
              className="flex-1 bg-transparent text-gray-300 placeholder-gray-500 outline-none text-sm lg:text-lg"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  // TODO: AI chat functionality will be added here
                  console.log('AI chat message:', e.target.value);
                }
              }}
            />

            <button
              type="button"
              onClick={() => {
                // TODO: AI chat functionality will be added here
                console.log('Send AI message');
              }}
              className="p-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white transition-colors flex-shrink-0"
              title="Send message"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m-7-7l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoListPage;
