import express from 'express';
import { createProduct, getAllProducts, getProduct } from '../controllers/product-controller.js';

const router = express.Router();

router.post('/products', createProduct);
router.get('/products', getAllProducts);
router.get('/products/:id', getProduct);

export default router;