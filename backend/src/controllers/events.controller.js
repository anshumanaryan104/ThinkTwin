import supabase from '../config/supabase.js';

// Get all events for a user
export const getEvents = async (req, res) => {
  try {
    const { userId } = req.user;

    const { data: events, error } = await supabase
      .from('events')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to fetch events' });
    }

    res.status(200).json({ events });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get single event by ID
export const getEventById = async (req, res) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;

    const { data: event, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.status(200).json({ event });
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create a new event
export const createEvent = async (req, res) => {
  try {
    const { userId } = req.user;
    const { name, description = '' } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({ error: 'Event name is required' });
    }

    const { data: newEvent, error } = await supabase
      .from('events')
      .insert([{
        user_id: userId,
        name: name.trim(),
        description: description.trim()
      }])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to create event' });
    }

    res.status(201).json({ event: newEvent });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update an event
export const updateEvent = async (req, res) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;
    const { name, description } = req.body;

    // Build update object
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    // Check if event belongs to user
    const { data: existingEvent } = await supabase
      .from('events')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (!existingEvent) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Update event
    const { data: updatedEvent, error } = await supabase
      .from('events')
      .update(updates)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to update event' });
    }

    res.status(200).json({ event: updatedEvent });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete an event
export const deleteEvent = async (req, res) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;

    // Check if event belongs to user
    const { data: existingEvent } = await supabase
      .from('events')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (!existingEvent) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Delete event (cascades to chats and messages)
    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to delete event' });
    }

    res.status(200).json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
