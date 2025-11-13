import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import HomePage from './components/HomePage'
import TodoListPage from './components/TodoListPage'
import EventsPage from './components/EventsPage'
import EventDetailPage from './components/EventDetailPage'
import SignInPage from './components/SignInPage'
import Toast from './components/Toast'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user is logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  // Protected Route Component
  const ProtectedRoute = ({ children }) => {
    if (loading) {
      return (
        <div className="flex h-screen items-center justify-center bg-[#121212]">
          <div className="text-gray-400 text-xl">Loading...</div>
        </div>
      )
    }
    return user ? children : <Navigate to="/signin" replace />
  }

  return (
    <BrowserRouter>
      <Toast />
      <Routes>
        {/* Sign In Page (public) */}
        <Route path="/signin" element={
          user ? <Navigate to="/" replace /> : <SignInPage />
        } />

        {/* Protected Routes */}
        <Route path="/*" element={
          <ProtectedRoute>
            <div className="flex h-screen overflow-hidden">
              <Sidebar user={user} setUser={setUser} />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/todo" element={<TodoListPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/events/:eventId" element={<EventDetailPage />} />
              </Routes>
            </div>
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
