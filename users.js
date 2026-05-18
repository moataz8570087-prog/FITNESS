const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

// Update user profile
router.put('/profile', auth, async (req, res) => {
    try {
        const { name, age, height, weight, activityLevel } = req.body;
        const updates = {};
        if (name) updates.name = name;
        if (age) updates.age = age;
        if (height) updates.height = height;
        if (weight) updates.weight = weight;
        if (activityLevel) updates.activityLevel = activityLevel;
        
        const user = await User.findByIdAndUpdate(
            req.userId,
            updates,
            { new: true }
        ).select('-password');
        
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Upgrade to premium
router.put('/upgrade', auth, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.userId,
            { isPremium: true },
            { new: true }
        ).select('-password');
        
        res.json({ user, message: 'Successfully upgraded to premium!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get user stats
router.get('/stats', auth, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;