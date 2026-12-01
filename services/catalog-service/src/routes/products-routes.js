import express from 'express';
import { createProduct, getAllProducts, getProduct, updateProduct, deleteProduct, updateProductStock } from '../controllers/product-controller.js';
import authMiddleware from '../middlewares/auth-middleware.js';
import checkRole from '../middlewares/role-middleware.js';

const router = express.Router();

router.post('/products', authMiddleware, checkRole('admin'), createProduct);
router.get('/products', getAllProducts);
router.get('/products/:id', getProduct);
router.put('/products/:id', authMiddleware, checkRole('admin'), updateProduct);
router.delete('/products/:id', authMiddleware, checkRole('admin'), deleteProduct);
router.patch('/products/:id/stock', authMiddleware, checkRole('admin'), updateProductStock);

export default router;