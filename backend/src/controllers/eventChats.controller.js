import supabase from '../config/supabase.js';

// Get all chats for an event
export const getEventChats = async (req, res) => {
  try {
    const { userId } = req.user;
    const { eventId } = req.params;

    // Verify event belongs to user
    const { data: event } = await supabase
      .from('events')
      .select('id')
      .eq('id', eventId)
      .eq('user_id', userId)
      .single();

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Get all chats for this event
    const { data: chats, error } = await supabase
      .from('event_chats')
      .select('*')
      .eq('event_id', eventId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to fetch chats' });
    }

    res.status(200).json({ chats });
  } catch (error) {
    console.error('Get event chats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get single chat with messages
export const getChatById = async (req, res) => {
  try {
    const { userId } = req.user;
    const { eventId, chatId } = req.params;

    // Verify event belongs to user
    const { data: event } = await supabase
      .from('events')
      .select('id')
      .eq('id', eventId)
      .eq('user_id', userId)
      .single();

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Get chat
    const { data: chat, error: chatError } = await supabase
      .from('event_chats')
      .select('*')
      .eq('id', chatId)
      .eq('event_id', eventId)
      .single();

    if (chatError || !chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    // Get messages
    const { data: messages, error: messagesError } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true });

    if (messagesError) {
      console.error('Supabase error:', messagesError);
      return res.status(500).json({ error: 'Failed to fetch messages' });
    }

    res.status(200).json({ chat, messages });
  } catch (error) {
    console.error('Get chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create a new chat
export const createChat = async (req, res) => {
  try {
    const { userId } = req.user;
    const { eventId } = req.params;
    const { title } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Chat title is required' });
    }

    // Verify event belongs to user
    const { data: event } = await supabase
      .from('events')
      .select('id')
      .eq('id', eventId)
      .eq('user_id', userId)
      .single();

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Create chat
    const { data: newChat, error } = await supabase
      .from('event_chats')
      .insert([{
        event_id: eventId,
        title: title.trim()
      }])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to create chat' });
    }

    res.status(201).json({ chat: newChat });
  } catch (error) {
    console.error('Create chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Add message to chat
export const addMessage = async (req, res) => {
  try {
    const { userId } = req.user;
    const { eventId, chatId } = req.params;
    const { role, content } = req.body;

    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'Message content is required' });
    }

    if (!role || !['user', 'assistant'].includes(role)) {
      return res.status(400).json({ error: 'Invalid message role' });
    }

    // Verify event belongs to user
    const { data: event } = await supabase
      .from('events')
      .select('id')
      .eq('id', eventId)
      .eq('user_id', userId)
      .single();

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Verify chat exists
    const { data: chat } = await supabase
      .from('event_chats')
      .select('id')
      .eq('id', chatId)
      .eq('event_id', eventId)
      .single();

    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    // Add message
    const { data: newMessage, error } = await supabase
      .from('chat_messages')
      .insert([{
        chat_id: chatId,
        role,
        content: content.trim()
      }])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to add message' });
    }

    // Update chat's last_message_at
    await supabase
      .from('event_chats')
      .update({ last_message_at: new Date().toISOString() })
      .eq('id', chatId);

    res.status(201).json({ message: newMessage });
  } catch (error) {
    console.error('Add message error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete chat
export const deleteChat = async (req, res) => {
  try {
    const { userId } = req.user;
    const { eventId, chatId } = req.params;

    // Verify event belongs to user
    const { data: event } = await supabase
      .from('events')
      .select('id')
      .eq('id', eventId)
      .eq('user_id', userId)
      .single();

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Verify chat exists
    const { data: chat } = await supabase
      .from('event_chats')
      .select('id')
      .eq('id', chatId)
      .eq('event_id', eventId)
      .single();

    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    // Delete chat (cascades to messages)
    const { error } = await supabase
      .from('event_chats')
      .delete()
      .eq('id', chatId);

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to delete chat' });
    }

    res.status(200).json({ message: 'Chat deleted successfully' });
  } catch (error) {
    console.error('Delete chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
