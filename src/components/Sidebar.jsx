function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div className="w-64 h-screen bg-[#1a1a1a] border-r border-[#2d2d2d] flex flex-col p-4">
      {/* Logo/Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white">ThinkTwin</h1>
      </div>

      {/* Navigation Buttons */}
      <nav className="flex flex-col gap-3">
        <button
          onClick={() => setActiveTab('todo')}
          className={`px-6 py-5 rounded-lg text-left text-xl transition-colors ${
            activeTab === 'todo'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400 hover:bg-[#252525] hover:text-white'
          }`}
        >
          To-Do List
        </button>
        <button
          onClick={() => setActiveTab('events')}
          className={`px-6 py-5 rounded-lg text-left text-xl transition-colors ${
            activeTab === 'events'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400 hover:bg-[#252525] hover:text-white'
          }`}
        >
          Events
        </button>
      </nav>
    </div>
  );
}

export default Sidebar;
