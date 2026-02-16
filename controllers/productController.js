import Product from '../models/Product.js';
import { createProductSchema, updateProductSchema } from '../validators/productValidator.js';


export const createProduct = async (req, res, next) => {
    try {
        const { error, value } = createProductSchema.validate(req.body);
        if (error) return res.status(400).json({ success: false, error: error.details });

        value.restaurantId = req.params.restaurantId;
        const product = await Product.create(value);
        res.status(201).json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};


export const updateProduct = async (req, res, next) => {
    try {
        const { error, value } = updateProductSchema.validate(req.body);
        if (error) return res.status(400).json({ success: false, error: error.details });

        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ success: false, error: 'Product not found' });

        await product.update(value);
        res.json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};


export const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ success: false, error: 'Product not found' });

        await product.destroy();
        res.json({ success: true, message: 'Product deleted' });
    } catch (err) {
        next(err);
    }
};
