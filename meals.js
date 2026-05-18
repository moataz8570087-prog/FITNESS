const express = require('express');
const Meal = require('../models/Meal');
const auth = require('../middleware/auth');
const router = express.Router();

// Get today's meals
router.get('/today', auth, async (req, res) => {
    try {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);
        
        const meals = await Meal.find({
            userId: req.userId,
            date: { $gte: startOfDay, $lte: endOfDay }
        }).sort({ date: -1 });
        
        res.json(meals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add meal
router.post('/', auth, async (req, res) => {
    try {
        const { name, calories, protein, carbs, fats } = req.body;
        
        const meal = new Meal({
            userId: req.userId,
            name,
            calories,
            protein: protein || 0,
            carbs: carbs || 0,
            fats: fats || 0
        });
        
        await meal.save();
        res.status(201).json(meal);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete meal
router.delete('/:id', auth, async (req, res) => {
    try {
        await Meal.findOneAndDelete({ _id: req.params.id, userId: req.userId });
        res.json({ message: 'Meal deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;