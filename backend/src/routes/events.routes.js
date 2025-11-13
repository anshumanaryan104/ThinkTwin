import express from 'express';
import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
} from '../controllers/events.controller.js';
import authenticateToken from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(authenticateToken);

// GET all events
router.get('/', getEvents);

// GET single event by ID
router.get('/:id', getEventById);

// POST create new event
router.post('/', createEvent);

// PUT update event
router.put('/:id', updateEvent);

// DELETE event
router.delete('/:id', deleteEvent);

export default router;
