import express from 'express';
import { getToppers, createTopper, updateTopper, deleteTopper } from '../controllers/topperController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getToppers);
router.post('/', protect, admin, uploadImage.single('photo'), createTopper);
router.put('/:id', protect, admin, uploadImage.single('photo'), updateTopper);
router.delete('/:id', protect, admin, deleteTopper);

export default router;