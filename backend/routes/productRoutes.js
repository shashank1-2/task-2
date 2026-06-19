import express from 'express';
import Product from '../models/product.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { q, category, minPrice, maxPrice, sort = 'createdAt', order = 'desc', page = 1, limit = 12 } = req.query;
        const filter = {};
        if (q) filter.name = { $regex: q, $options: 'i' };
        if (category) filter.category = category;
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        const sortObj = { [sort]: order === 'asc' ? 1 : -1 };
        const skip = (Number(page) - 1) * Number(limit);

        const [items, total] = await Promise.all([
            Product.find(filter).sort(sortObj).skip(skip).limit(Number(limit)),
            Product.countDocuments(filter)
        ]);

        res.json({ success: true, data: items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
    } catch (error) {
        console.error('Error fetching products:', error.message);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
router.get('/:id', async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) {
        res.status(404).json({ message: 'Product not found' });
    } else {
        res.json(product);
    }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    try {
        const { name, price, image, brand, category, description, countInStock } = req.body;
        const product = new Product({
            user: req.user._id, 
            name,
            price,
            image,
            brand,
            category,
            description,
            countInStock,
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(400).json({ message: 'Invalid product data', details: error.message });
    }
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const { name, price, image, brand, category, description, countInStock } = req.body;
        const product = await Product.findById(req.params.id);

        if (product) {
            product.name = name || product.name;
            product.price = price || product.price;
            product.image = image || product.image;
            product.brand = brand || product.brand;
            product.category = category || product.category;
            product.description = description || product.description;
            product.countInStock = countInStock || product.countInStock;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(400).json({ message: 'Invalid product data', details: error.message });
    }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            await Product.deleteOne({ _id: product._id });
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', details: error.message });
    }
});

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Public (for demo, but should be private/user)
router.post('/:id/reviews', async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const product = await Product.findById(req.params.id);
        if (product) {
            const review = {
                name: 'Guest',
                rating: Number(rating) || 5,
                comment: comment || ''
            };

            product.reviews.push(review);
            product.numReviews = product.reviews.length;
            product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

            await product.save();
            res.status(201).json({ message: 'Review added' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(400).json({ message: 'Invalid review data', details: error.message });
    }
});

export default router;