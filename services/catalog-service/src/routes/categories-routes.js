import express from 'express';
import { getAllCategories, createCategory } from '../controllers/category-controller.js';

const router = express.Router();

router.get('/categories', getAllCategories);
router.post('/categories', createCategory);

export default router;
