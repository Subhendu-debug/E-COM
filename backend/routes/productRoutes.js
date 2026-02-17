import express from 'express';
import { readData } from '../utils/db.js';

const router = express.Router();

// Get all products (with optional category filter)
router.get('/', (req, res) => {
    try {
        const { category } = req.query;
        const products = readData();

        if (category) {
            const filtered = products.filter(p => p.category === category);
            res.json(filtered);
        } else {
            res.json(products);
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single product by ID
router.get('/:id', (req, res) => {
    try {
        const products = readData();
        const product = products.find(p => p.id === req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
