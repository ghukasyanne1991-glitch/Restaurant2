import express from 'express';
import {authenticate} from '../middlewares/authMiddleware.js';
import {createProduct, updateProduct, deleteProduct} from '../controllers/productController.js';

const router = express.Router({mergeParams: true});

router.post('/:restaurantId', authenticate, createProduct);
router.put('/:id', authenticate, updateProduct);
router.delete('/:id', authenticate, deleteProduct);

export default router;
