import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { showToast } from './Toast';
import ConfirmDialog from './ConfirmDialog';
import SkeletonEventCard from './SkeletonEventCard';

function EventsPage() {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [newEventName, setNewEventName] = useState('');
  const [showNewEventForm, setShowNewEventForm] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDescription, setNewEventDescription] = useState('');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creatingEvent, setCreatingEvent] = useState(false);
  const [deletingIds, setDeletingIds] = useState(new Set());
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    eventId: null,
    eventName: ''
  });

  useEffect(() => {
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('en-US', options));

    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/events', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (response.ok) {
        setEvents(data.events || []);
      } else {
        showToast('Failed to load events', 'error');
      }
    } catch (error) {
      console.error('Failed to fetch events:', error);
      showToast('Failed to load events', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    if (newEventTitle.trim()) {
      setCreatingEvent(true);
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/events', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            name: newEventTitle,
            description: newEventDescription
          })
        });

        const data = await response.json();
        if (response.ok) {
          setEvents([data.event, ...events]);
          setNewEventTitle('');
          setNewEventDescription('');
          setShowNewEventForm(false);
          showToast('Event created successfully', 'success');
        } else {
          showToast('Failed to create event', 'error');
        }
      } catch (error) {
        console.error('Failed to create event:', error);
        showToast('Failed to create event', 'error');
      } finally {
        setCreatingEvent(false);
      }
    }
  };

  const handleDeleteEvent = async (eventId, eventName, e) => {
    e.stopPropagation(); // Prevent navigation when clicking delete

    // Open confirmation dialog
    setConfirmDialog({
      isOpen: true,
      eventId,
      eventName
    });
  };

  const confirmDeleteEvent = async () => {
    const { eventId } = confirmDialog;

    setDeletingIds(prev => new Set(prev).add(eventId));

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/events/${eventId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setEvents(events.filter(event => event.id !== eventId));
        showToast('Event deleted successfully', 'success');
      } else {
        showToast('Failed to delete event', 'error');
      }
    } catch (error) {
      console.error('Failed to delete event:', error);
      showToast('Failed to delete event', 'error');
    } finally {
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(eventId);
        return newSet;
      });
    }
  };

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onClose={() => setConfirmDialog({ isOpen: false, eventId: null, eventName: '' })}
        onConfirm={confirmDeleteEvent}
        title="Delete Event"
        message={`Are you sure you want to delete "${confirmDialog.eventName}"? This will also delete all associated chats and messages.`}
        confirmText="Delete"
        cancelText="Cancel"
        confirmButtonClass="bg-red-500 hover:bg-red-600"
      />

      <div className="flex-1 h-screen bg-[#121212] flex flex-col">
      {/* Date Display */}
      <div className="pt-16 lg:pt-16 pb-4 px-4 lg:px-8">
        <p className="text-gray-400 text-xl lg:text-2xl text-center font-medium">{currentDate}</p>
      </div>

      {/* Events Container */}
      <div className="flex-1 flex flex-col px-4 lg:px-16 overflow-y-auto pb-8">
        {/* Header with Title and New Event Button */}
        <div className="flex items-center justify-between mb-6 px-0 lg:px-24">
          <h2 className="text-2xl lg:text-4xl font-semibold text-gray-200">Events</h2>
          <button
            onClick={() => setShowNewEventForm(true)}
            disabled={loading}
            className="px-3 lg:px-4 py-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353535] text-gray-300 hover:text-white transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm lg:text-base"
          >
            <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">New Event</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>

        {/* New Event Form Modal */}
        {showNewEventForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-[#1e1e1e] rounded-2xl p-6 lg:p-8 border border-[#2d2d2d] w-full max-w-md">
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
                    disabled={creatingEvent}
                    className="flex-1 px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {creatingEvent && (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    )}
                    {creatingEvent ? 'Creating...' : 'Create Event'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-6 px-0 lg:px-24">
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
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-0 lg:px-24">
            {[...Array(4)].map((_, index) => (
              <SkeletonEventCard key={index} />
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="flex items-center justify-center py-16 px-0 lg:px-24">
            <div className="text-center text-gray-500">
              <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-xl mb-2">
                {searchQuery ? 'No events found' : 'No events yet'}
              </p>
              <p className="text-sm">
                {searchQuery ? 'Try a different search term' : 'Click "New Event" to create your first event'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-0 lg:px-24">
            {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => navigate(`/events/${event.id}`)}
              className="bg-[#1e1e1e] rounded-xl p-6 border border-[#2d2d2d] hover:border-[#3d3d3d] transition-colors cursor-pointer group relative"
            >
              <button
                onClick={(e) => handleDeleteEvent(event.id, event.name, e)}
                disabled={deletingIds.has(event.id)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-[#2a2a2a] text-gray-500 hover:text-red-400 transition-colors opacity-100 lg:opacity-0 lg:group-hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deletingIds.has(event.id) ? (
                  <div className="w-5 h-5 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </button>
              <h3 className="text-xl font-semibold text-gray-200 mb-3 group-hover:text-orange-400 transition-colors pr-8">
                {event.name}
              </h3>
              <p className="text-gray-400 mb-4 text-sm">
                {event.description || 'No description'}
              </p>
              <p className="text-gray-600 text-xs">
                {new Date(event.updated_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>
            </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </>
  );
}

export default EventsPage;
