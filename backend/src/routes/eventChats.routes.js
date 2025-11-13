import express from 'express';
import {
  getEventChats,
  getChatById,
  createChat,
  addMessage,
  deleteChat
} from '../controllers/eventChats.controller.js';
import authenticateToken from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(authenticateToken);

// GET all chats for an event
router.get('/:eventId/chats', getEventChats);

// GET single chat with messages
router.get('/:eventId/chats/:chatId', getChatById);

// POST create new chat
router.post('/:eventId/chats', createChat);

// POST add message to chat
router.post('/:eventId/chats/:chatId/messages', addMessage);

// DELETE chat
router.delete('/:eventId/chats/:chatId', deleteChat);

export default router;
