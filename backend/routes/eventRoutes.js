import express from 'express';
import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../controllers/eventController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Public
router.get('/', getEvents);

// Admin
router.post('/', protect, admin, uploadImage.single('image'), createEvent);
router.put('/:id', protect, admin, uploadImage.single('image'), updateEvent);
router.delete('/:id', protect, admin, deleteEvent);

export default router;