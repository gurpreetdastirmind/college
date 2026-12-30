import express from 'express';
import {
  getPlacements,
  createPlacement,
  updatePlacement,
  deletePlacement,
} from '../controllers/placementController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getPlacements);
router.post('/', protect, admin, uploadImage.single('photo'), createPlacement);
router.put('/:id', protect, admin, uploadImage.single('photo'), updatePlacement);
router.delete('/:id', protect, admin, deletePlacement);

export default router;