const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();

// Simple cart stored in memory
let userCarts = {};

// Get cart
router.get('/', auth, (req, res) => {
    res.json(userCarts[req.userId] || []);
});

// Add to cart
router.post('/add', auth, (req, res) => {
    try {
        const { product } = req.body;
        if (!userCarts[req.userId]) {
            userCarts[req.userId] = [];
        }
        
        const existing = userCarts[req.userId].find(item => item.id === product.id);
        if (existing) {
            existing.quantity++;
        } else {
            userCarts[req.userId].push({ ...product, quantity: 1 });
        }
        
        res.json(userCarts[req.userId]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update quantity
router.put('/update/:productId', auth, (req, res) => {
    try {
        const { quantity } = req.body;
        const productId = parseInt(req.params.productId);
        
        if (!userCarts[req.userId]) {
            userCarts[req.userId] = [];
        }
        
        const item = userCarts[req.userId].find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                userCarts[req.userId] = userCarts[req.userId].filter(item => item.id !== productId);
            } else {
                item.quantity = quantity;
            }
        }
        
        res.json(userCarts[req.userId]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Remove from cart
router.delete('/remove/:productId', auth, (req, res) => {
    try {
        const productId = parseInt(req.params.productId);
        if (userCarts[req.userId]) {
            userCarts[req.userId] = userCarts[req.userId].filter(item => item.id !== productId);
        }
        res.json(userCarts[req.userId] || []);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Clear cart
router.delete('/clear', auth, (req, res) => {
    userCarts[req.userId] = [];
    res.json({ message: 'Cart cleared' });
});

module.exports = router;