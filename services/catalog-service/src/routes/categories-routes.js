import express from 'express';
import { getAllCategories, createCategory } from '../controllers/category-controller.js';
import authMiddleware from '../middlewares/auth-middleware.js';
import checkRole from '../middlewares/role-middleware.js';

const router = express.Router();

router.get('/categories', getAllCategories);
router.post('/categories', authMiddleware, checkRole('admin'), createCategory);

export default router;
