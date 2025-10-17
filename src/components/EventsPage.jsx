import { useState, useEffect } from 'react';
import EventDetailPage from './EventDetailPage';

function EventsPage() {
  const [currentDate, setCurrentDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [newEventName, setNewEventName] = useState('');
  const [showNewEventForm, setShowNewEventForm] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDescription, setNewEventDescription] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [events, setEvents] = useState([
    {
      id: 1,
      name: 'JEE',
      description: 'All JEE preparation related tasks and topics',
      updatedAt: 'Updated 2 days ago'
    },
    {
      id: 2,
      name: 'Job Search',
      description: 'Job applications, interview prep, and career planning',
      updatedAt: 'Updated 1 week ago'
    },
    {
      id: 3,
      name: 'LangGraph',
      description: 'Learning and building projects with LangGraph',
      updatedAt: 'Updated 3 days ago'
    },
    {
      id: 4,
      name: 'ThinkTwin',
      description: 'Development tasks and ideas for ThinkTwin project',
      updatedAt: 'Updated today'
    },
  ]);

  useEffect(() => {
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('en-US', options));
  }, []);

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (newEventTitle.trim()) {
      setEvents([
        ...events,
        {
          id: Date.now(),
          name: newEventTitle,
          description: newEventDescription,
          updatedAt: 'Updated just now'
        }
      ]);
      setNewEventTitle('');
      setNewEventDescription('');
      setShowNewEventForm(false);
    }
  };

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Show detail page if an event is selected
  if (selectedEvent) {
    return <EventDetailPage event={selectedEvent} onBack={() => setSelectedEvent(null)} />;
  }

  return (
    <div className="flex-1 h-screen bg-[#121212] flex flex-col">
      {/* Date Display */}
      <div className="pt-16 pb-4 px-8">
        <p className="text-gray-400 text-2xl text-center font-medium">{currentDate}</p>
      </div>

      {/* Events Container */}
      <div className="flex-1 flex flex-col px-16 overflow-y-auto pb-8">
        {/* Header with Title and New Event Button */}
        <div className="flex items-center justify-between mb-6 px-24">
          <h2 className="text-4xl font-semibold text-gray-200">Events</h2>
          <button
            onClick={() => setShowNewEventForm(true)}
            className="px-4 py-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353535] text-gray-300 hover:text-white transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Event
          </button>
        </div>

        {/* New Event Form Modal */}
        {showNewEventForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-[#1e1e1e] rounded-2xl p-8 border border-[#2d2d2d] w-full max-w-md">
              <h3 className="text-2xl font-semibold text-gray-200 mb-6">Create New Event</h3>
              <form onSubmit={handleAddEvent}>
                <div className="mb-4">
                  <label className="block text-gray-400 mb-2">Title</label>
                  <input
                    type="text"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    placeholder="Enter event title..."
                    className="w-full bg-[#121212] text-gray-300 placeholder-gray-600 px-4 py-3 rounded-lg border border-[#2d2d2d] outline-none focus:border-orange-500 transition-colors"
                    autoFocus
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-gray-400 mb-2">Description</label>
                  <textarea
                    value={newEventDescription}
                    onChange={(e) => setNewEventDescription(e.target.value)}
                    placeholder="Enter event description..."
                    className="w-full bg-[#121212] text-gray-300 placeholder-gray-600 px-4 py-3 rounded-lg border border-[#2d2d2d] outline-none focus:border-orange-500 transition-colors resize-none"
                    rows="4"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewEventForm(false);
                      setNewEventTitle('');
                      setNewEventDescription('');
                    }}
                    className="flex-1 px-4 py-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353535] text-gray-300 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition-colors"
                  >
                    Create Event
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-6 px-24">
          <div className="bg-[#1e1e1e] rounded-lg px-4 py-3 border border-[#2d2d2d] flex items-center gap-3">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events..."
              className="flex-1 bg-transparent text-gray-300 placeholder-gray-500 outline-none"
            />
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-24">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="bg-[#1e1e1e] rounded-xl p-6 border border-[#2d2d2d] hover:border-[#3d3d3d] transition-colors cursor-pointer group"
            >
              <h3 className="text-xl font-semibold text-gray-200 mb-3 group-hover:text-orange-400 transition-colors">
                {event.name}
              </h3>
              <p className="text-gray-400 mb-4 text-sm">
                {event.description || 'No description'}
              </p>
              <p className="text-gray-600 text-xs">{event.updatedAt}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EventsPage;
