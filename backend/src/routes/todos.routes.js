import express from 'express';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../controllers/todos.controller.js';
import authenticateToken from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(authenticateToken);

// GET all todos
router.get('/', getTodos);

// POST create new todo
router.post('/', createTodo);

// PUT update todo
router.put('/:id', updateTodo);

// DELETE todo
router.delete('/:id', deleteTodo);

export default router;
