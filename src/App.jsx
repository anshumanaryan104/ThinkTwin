import { useState } from 'react'
import Sidebar from './components/Sidebar'
import HomePage from './components/HomePage'
import TodoListPage from './components/TodoListPage'
import EventsPage from './components/EventsPage'

function App() {
  const [activeTab, setActiveTab] = useState('home')

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab === 'home' && <HomePage />}
      {activeTab === 'todo' && <TodoListPage />}
      {activeTab === 'events' && <EventsPage />}
    </div>
  )
}

export default App
