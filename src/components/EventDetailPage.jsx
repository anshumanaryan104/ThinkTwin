import { useState } from 'react';

function EventDetailPage({ event, onBack }) {
  const [inputValue, setInputValue] = useState('');

  // Sample event items/chats
  const [eventItems] = useState([
    {
      id: 1,
      title: 'Python AI Agent Greeting Function',
      lastMessage: 'Last message 3 months ago'
    },
    {
      id: 2,
      title: 'Canvas LMS API Documentation',
      lastMessage: 'Last message 3 months ago'
    },
    {
      id: 3,
      title: 'LangGraph Agent Design',
      lastMessage: 'Last message 3 months ago'
    },
  ]);

  return (
    <div className="flex-1 h-screen bg-[#121212] flex flex-col">
      {/* Back Button and Event Header */}
      <div className="px-16 pt-8 pb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-gray-200 transition-colors mb-6"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          All events
        </button>

        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-4xl font-semibold text-gray-200 mb-3">{event.name}</h1>
            <p className="text-gray-400">{event.description}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-[#2a2a2a] transition-colors">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
              </svg>
            </button>
            <button className="p-2 rounded-lg hover:bg-[#2a2a2a] transition-colors">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Input Bar */}
      <div className="px-16 pb-6">
        <div className="bg-[#1e1e1e] rounded-2xl p-6 border border-[#2d2d2d]">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="How can I help you today?"
            className="w-full bg-transparent text-gray-300 placeholder-gray-500 outline-none text-lg mb-4 resize-none"
            rows="3"
          />
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button className="p-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353535] text-gray-400 hover:text-gray-200 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
            <button className="p-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m-7-7l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Event Items List */}
      <div className="flex-1 px-16 pb-8 overflow-y-auto">
        <div className="space-y-2">
          {eventItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#1e1e1e] rounded-xl p-4 border border-[#2d2d2d] hover:border-[#3d3d3d] transition-colors cursor-pointer group"
            >
              <h3 className="text-base font-medium text-gray-200 mb-1 group-hover:text-orange-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-500 text-xs">{item.lastMessage}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EventDetailPage;
