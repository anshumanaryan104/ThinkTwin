import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { showToast } from './Toast';
import ConfirmDialog from './ConfirmDialog';
import SkeletonChatItem from './SkeletonChatItem';

function EventDetailPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');
  const [event, setEvent] = useState(null);
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [creatingChat, setCreatingChat] = useState(false);
  const [deletingChatIds, setDeletingChatIds] = useState(new Set());
  const [sendingMessage, setSendingMessage] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    chatId: null,
    chatTitle: ''
  });

  useEffect(() => {
    fetchEventAndChats();
  }, [eventId]);

  const fetchEventAndChats = async () => {
    try {
      const token = localStorage.getItem('token');

      // Fetch event details
      const eventResponse = await fetch(`http://localhost:5000/api/events/${eventId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!eventResponse.ok) {
        setEvent(null);
        setLoading(false);
        showToast('Failed to load event', 'error');
        return;
      }

      const eventData = await eventResponse.json();
      setEvent(eventData.event);

      // Fetch chats
      const chatsResponse = await fetch(`http://localhost:5000/api/events/${eventId}/chats`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (chatsResponse.ok) {
        const chatsData = await chatsResponse.json();
        setChats(chatsData.chats || []);
      } else {
        showToast('Failed to load chats', 'error');
      }
    } catch (error) {
      console.error('Failed to fetch event:', error);
      showToast('Failed to load event', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateChat = async () => {
    if (!inputValue.trim()) return;

    setCreatingChat(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/events/${eventId}/chats`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title: inputValue })
      });

      const data = await response.json();
      if (response.ok) {
        setChats([data.chat, ...chats]);
        setInputValue('');
        setSelectedChat(data.chat);
        setMessages([]);
        showToast('Chat created successfully', 'success');
      } else {
        showToast('Failed to create chat', 'error');
      }
    } catch (error) {
      console.error('Failed to create chat:', error);
      showToast('Failed to create chat', 'error');
    } finally {
      setCreatingChat(false);
    }
  };

  const handleSelectChat = async (chat) => {
    setSelectedChat(chat);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/events/${eventId}/chats/${chat.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (response.ok) {
        setMessages(data.messages || []);
      } else {
        showToast('Failed to load messages', 'error');
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
      showToast('Failed to load messages', 'error');
    }
  };

  const handleDeleteChat = async (chatId, chatTitle, e) => {
    e.stopPropagation(); // Prevent selecting the chat when clicking delete

    // Open confirmation dialog
    setConfirmDialog({
      isOpen: true,
      chatId,
      chatTitle
    });
  };

  const confirmDeleteChat = async () => {
    const { chatId } = confirmDialog;

    setDeletingChatIds(prev => new Set(prev).add(chatId));

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/events/${eventId}/chats/${chatId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setChats(chats.filter(chat => chat.id !== chatId));
        if (selectedChat?.id === chatId) {
          setSelectedChat(null);
          setMessages([]);
        }
        showToast('Chat deleted successfully', 'success');
      } else {
        showToast('Failed to delete chat', 'error');
      }
    } catch (error) {
      console.error('Failed to delete chat:', error);
      showToast('Failed to delete chat', 'error');
    } finally {
      setDeletingChatIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(chatId);
        return newSet;
      });
    }
  };

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedChat) return;

    setSendingMessage(true);
    const userMessage = messageInput;
    setMessageInput(''); // Clear input immediately for better UX

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/events/${eventId}/chats/${selectedChat.id}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          role: 'user',
          content: userMessage
        })
      });

      const data = await response.json();
      if (response.ok) {
        setMessages([...messages, data.message]);

        // TODO: Call AI API here to get response
        // For now, just add a placeholder AI message
        setTimeout(() => {
          const aiMessage = {
            id: Date.now(),
            role: 'assistant',
            content: 'AI response will be integrated here with LangGraph',
            created_at: new Date().toISOString()
          };
          setMessages(prev => [...prev, aiMessage]);
        }, 1000);
      } else {
        showToast('Failed to send message', 'error');
        setMessageInput(userMessage); // Restore message on error
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      showToast('Failed to send message', 'error');
      setMessageInput(userMessage); // Restore message on error
    } finally {
      setSendingMessage(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 h-screen bg-[#121212] flex flex-col">
        {/* Header Skeleton */}
        <div className="px-4 lg:px-8 pt-16 lg:pt-6 pb-4 border-b border-[#2d2d2d] animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-24 mb-4"></div>
          <div className="h-8 bg-gray-700 rounded w-2/3 mb-2"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2"></div>
        </div>

        {/* Split View Skeleton */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Left: Chats List Skeleton */}
          <div className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-[#2d2d2d] flex flex-col">
            {/* Create Chat Input Skeleton */}
            <div className="p-4 border-b border-[#2d2d2d] animate-pulse">
              <div className="h-10 bg-gray-700 rounded-lg"></div>
            </div>

            {/* Chats List Skeleton */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {[...Array(4)].map((_, index) => (
                <SkeletonChatItem key={index} />
              ))}
            </div>
          </div>

          {/* Right: Empty Chat View */}
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <p className="text-xl text-gray-200 mb-2">Loading...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex-1 h-screen bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-gray-400 mb-4">Event not found</h2>
          <button
            onClick={() => navigate('/events')}
            className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition-colors"
          >
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onClose={() => setConfirmDialog({ isOpen: false, chatId: null, chatTitle: '' })}
        onConfirm={confirmDeleteChat}
        title="Delete Chat"
        message={`Are you sure you want to delete "${confirmDialog.chatTitle}"? This will also delete all messages in this chat.`}
        confirmText="Delete"
        cancelText="Cancel"
        confirmButtonClass="bg-red-500 hover:bg-red-600"
      />

      <div className="flex-1 h-screen bg-[#121212] flex flex-col">
      {/* Header */}
      <div className="px-4 lg:px-8 pt-16 lg:pt-6 pb-4 border-b border-[#2d2d2d]">
        <button
          onClick={() => navigate('/events')}
          className="flex items-center gap-2 text-gray-400 hover:text-gray-200 transition-colors mb-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          All events
        </button>
        <h1 className="text-2xl lg:text-3xl font-semibold text-gray-200 mb-2">{event.name}</h1>
        <p className="text-gray-400 text-xs lg:text-sm">{event.description}</p>
      </div>

      {/* Split View Container */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left: Chats List */}
        <div className={`w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-[#2d2d2d] flex flex-col ${selectedChat ? 'hidden lg:flex' : 'flex'}`}>
          {/* Create Chat Input */}
          <div className="p-4 border-b border-[#2d2d2d]">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateChat()}
                placeholder="New chat title..."
                className="flex-1 bg-[#1e1e1e] text-gray-300 placeholder-gray-500 px-4 py-2 rounded-lg border border-[#2d2d2d] outline-none focus:border-orange-500 transition-colors"
              />
              <button
                onClick={handleCreateChat}
                disabled={creatingChat}
                className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {creatingChat ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Chats List */}
          <div className="flex-1 overflow-y-auto p-4">
            {chats.length === 0 ? (
              <div className="text-center text-gray-500 py-16">
                <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <p className="text-xl text-gray-200 mb-2">No chats yet</p>
                <p className="text-sm">Create a new chat above to get started</p>
              </div>
            ) : (
              <div className="space-y-2">
                {chats.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => handleSelectChat(chat)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors group relative ${
                      selectedChat?.id === chat.id
                        ? 'bg-[#2d2d2d] border border-orange-500'
                        : 'bg-[#1e1e1e] border border-[#2d2d2d] hover:border-[#3d3d3d]'
                    }`}
                  >
                    <button
                      onClick={(e) => handleDeleteChat(chat.id, chat.title, e)}
                      disabled={deletingChatIds.has(chat.id)}
                      className="absolute top-2 right-2 p-1.5 rounded hover:bg-[#3a3a3a] text-gray-500 hover:text-red-400 transition-colors opacity-100 lg:opacity-0 lg:group-hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Delete chat"
                    >
                      {deletingChatIds.has(chat.id) ? (
                        <div className="w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      )}
                    </button>
                    <h3 className="text-sm font-medium text-gray-200 mb-1 truncate pr-8">
                      {chat.title}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {new Date(chat.last_message_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Chat Messages */}
        <div className={`flex-1 flex flex-col ${selectedChat ? 'flex' : 'hidden lg:flex'}`}>
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-[#2d2d2d] flex items-center gap-3">
                <button
                  onClick={() => setSelectedChat(null)}
                  className="lg:hidden text-gray-400 hover:text-gray-200 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h2 className="text-lg lg:text-xl font-semibold text-gray-200">{selectedChat.title}</h2>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-3 lg:space-y-4">
                {messages.length === 0 ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-gray-500">
                      <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                      </svg>
                      <p className="text-xl text-gray-200 mb-2">No messages yet</p>
                      <p className="text-sm">Start the conversation!</p>
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] lg:max-w-[70%] p-3 lg:p-4 rounded-lg ${
                          msg.role === 'user'
                            ? 'bg-orange-500 text-white'
                            : 'bg-[#1e1e1e] text-gray-300 border border-[#2d2d2d]'
                        }`}
                      >
                        <p className="whitespace-pre-wrap text-sm lg:text-base">{msg.content}</p>
                        <p className={`text-xs mt-2 ${
                          msg.role === 'user' ? 'text-orange-100' : 'text-gray-500'
                        }`}>
                          {new Date(msg.created_at).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Message Input */}
              <div className="p-3 lg:p-4 border-t border-[#2d2d2d]">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 bg-[#1e1e1e] text-gray-300 placeholder-gray-500 px-3 lg:px-4 py-2 lg:py-3 rounded-lg border border-[#2d2d2d] outline-none focus:border-orange-500 transition-colors text-sm lg:text-base"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={sendingMessage}
                    className="px-4 lg:px-6 py-2 lg:py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition-colors text-sm lg:text-base disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {sendingMessage && (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    )}
                    {sendingMessage ? 'Sending...' : 'Send'}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500">
                <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <p className="text-xl text-gray-200 mb-2">Select a chat</p>
                <p className="text-sm">Choose a chat from the list to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}

export default EventDetailPage;
