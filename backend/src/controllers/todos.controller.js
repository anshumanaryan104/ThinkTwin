import supabase from '../config/supabase.js';

// Get all todos for a user
export const getTodos = async (req, res) => {
  try {
    const { userId } = req.user;

    const { data: todos, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', userId)
      .order('order_index', { ascending: true })
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to fetch todos' });
    }

    res.status(200).json({ todos });
  } catch (error) {
    console.error('Get todos error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create a new todo
export const createTodo = async (req, res) => {
  try {
    const { userId } = req.user;
    const { text = '', completed = false, order_index = 0 } = req.body;

    const { data: newTodo, error } = await supabase
      .from('todos')
      .insert([{
        user_id: userId,
        text: text,
        completed,
        order_index
      }])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to create todo' });
    }

    res.status(201).json({ todo: newTodo });
  } catch (error) {
    console.error('Create todo error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update a todo
export const updateTodo = async (req, res) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;
    const { text, completed, order_index } = req.body;

    // Build update object
    const updates = {};
    if (text !== undefined) updates.text = text;
    if (completed !== undefined) updates.completed = completed;
    if (order_index !== undefined) updates.order_index = order_index;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    // Check if todo belongs to user
    const { data: existingTodo } = await supabase
      .from('todos')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (!existingTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    // Update todo
    const { data: updatedTodo, error } = await supabase
      .from('todos')
      .update(updates)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to update todo' });
    }

    res.status(200).json({ todo: updatedTodo });
  } catch (error) {
    console.error('Update todo error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete a todo
export const deleteTodo = async (req, res) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;

    // Check if todo belongs to user
    const { data: existingTodo } = await supabase
      .from('todos')
      .select('id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (!existingTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    // Delete todo
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to delete todo' });
    }

    res.status(200).json({ message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Delete todo error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
