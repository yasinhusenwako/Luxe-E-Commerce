const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');

/**
 * @route   GET /api/products
 * @desc    Get all products (with search & category filtering)
 * @access  Public
 */
router.get('/', async (req, res) => {
  const { category, search } = req.query;
  let query = {};

  // Category Filter
  if (category) {
    query.category = category;
  }

  // Text search filter (requires text index)
  if (search) {
    query.$text = { $search: search };
  }

  try {
    let products;
    if (search) {
      // Return sorted by text score relevance
      products = await Product.find(query)
        .select({ score: { $meta: 'textScore' } })
        .sort({ score: { $meta: 'textScore' } });
    } else {
      products = await Product.find(query).sort({ createdAt: -1 });
    }

    res.json({ success: true, count: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * @route   GET /api/products/:id
 * @desc    Get single product details by ID
 * @access  Public
 */
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('reviews.user', 'name')
      .populate('createdBy', 'name');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, product });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ success: false, message: 'Invalid product ID format' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * @route   POST /api/products
 * @desc    Create a new product
 * @access  Private/Admin
 */
router.post('/', protect, admin, async (req, res) => {
  const { name, description, price, stock, category, images } = req.body;

  try {
    const product = await Product.create({
      name,
      description,
      price,
      stock,
      category,
      images,
      createdBy: req.user._id,
    });

    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

/**
 * @route   PUT /api/products/:id
 * @desc    Update an existing product
 * @access  Private/Admin
 */
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete a product
 * @access  Private/Admin
 */
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * @route   POST /api/products/:id/reviews
 * @desc    Add a product review and update overall rating score
 * @access  Private
 */
router.post('/:id/reviews', protect, async (req, res) => {
  const { rating, comment } = req.body;

  if (rating === undefined || !comment) {
    return res.status(400).json({ success: false, message: 'Rating and comment are required' });
  }

  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Check if user already reviewed this product
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      return res.status(400).json({ success: false, message: 'Product already reviewed by you' });
    }

    const review = {
      user: req.user._id,
      rating: Number(rating),
      comment,
    };

    product.reviews.unshift(review);
    product.ratings.count = product.reviews.length;
    
    const totalRatingSum = product.reviews.reduce((acc, item) => item.rating + acc, 0);
    product.ratings.average = parseFloat((totalRatingSum / product.reviews.length).toFixed(1));

    await product.save();
    res.status(201).json({ success: true, message: 'Review added successfully', product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
