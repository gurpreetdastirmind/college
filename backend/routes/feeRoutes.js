import express from 'express';
import { getFees, createFee, updateFee, deleteFee } from '../controllers/feeController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getFees);
router.post('/', protect, admin, createFee);
router.put('/:id', protect, admin, updateFee);
router.delete('/:id', protect, admin, deleteFee);

export default router;