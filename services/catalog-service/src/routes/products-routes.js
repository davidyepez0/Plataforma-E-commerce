import express from 'express';
import { createProduct, getAllProducts, getProduct, updateProduct, deleteProduct, updateProductStock } from '../controllers/product-controller.js';

const router = express.Router();

router.post('/products', createProduct);
router.get('/products', getAllProducts);
router.get('/products/:id', getProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);
router.patch('/products/:id/stock', updateProductStock);

export default router;