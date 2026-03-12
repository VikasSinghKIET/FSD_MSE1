const Product = require('../models/Product');

// @desc    Create a new product
// @route   POST /api/products
const createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, data: product });
    } catch (error) {
        if (error.code === 11000) {
            res.status(400);
            return next(new Error('Product code already exists'));
        }
        res.status(400);
        next(error);
    }
};

// @desc    Get all products
// @route   GET /api/products
const getProducts = async (req, res, next) => {
    try {
        const products = await Product.find();
        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        res.status(500);
        next(error);
    }
};

// @desc    Get product by ID
// @route   GET /api/products/:id
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            res.status(404);
            return next(new Error('Product not found'));
        }
        res.status(200).json({ success: true, data: product });
    } catch (error) {
        res.status(400);
        next(error);
    }
};

// @desc    Update product
// @route   PUT /api/products/:id
const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true, // Return updated document
            runValidators: true // Enforce schema validations
        });

        if (!product) {
            res.status(404);
            return next(new Error('Product not found'));
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        if (error.code === 11000) {
            res.status(400);
            return next(new Error('Product code already exists'));
        }
        res.status(400);
        next(error);
    }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            res.status(404);
            return next(new Error('Product not found'));
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(400);
        next(error);
    }
};

// @desc    Search products by name
// @route   GET /api/products/search?name=keyword
const searchProducts = async (req, res, next) => {
    try {
        const keyword = req.query.name;
        if (!keyword) {
            res.status(400);
            return next(new Error('Please provide a search keyword using ?name=keyword'));
        }

        const products = await Product.find({
            productName: { $regex: keyword, $options: 'i' } // Case-insensitive search
        });

        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        res.status(500);
        next(error);
    }
};

// @desc    Filter products by category
// @route   GET /api/products/category?cat=categoryName
const getProductsByCategory = async (req, res, next) => {
    try {
        const category = req.query.cat;
        if (!category) {
            res.status(400);
            return next(new Error('Please provide a category using ?cat=categoryName'));
        }

        // Case-insensitive exact match
        const products = await Product.find({
            category: { $regex: new RegExp(`^${category}$`, 'i') }
        });

        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        res.status(500);
        next(error);
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts,
    getProductsByCategory
};
