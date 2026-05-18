const express = require('express');
const router = express.Router();

const products = [
    { id: 1, name: "Premium Whey Protein", category: "Supplements", badge: "Zero Sugar", price: 49.99, calories: 120, protein: 25, carbs: 3, fats: 1.5, desc: "25g protein per serving. Perfect for muscle recovery." },
    { id: 2, name: "Zero Sugar Protein Bars", category: "Snacks", badge: "Zero Sugar", price: 29.99, calories: 190, protein: 15, carbs: 22, fats: 8, desc: "Box of 12. Delicious protein bars." },
    { id: 3, name: "Keto Breakfast Bowl", category: "Breakfast", badge: "Low Carb", price: 34.99, calories: 310, protein: 18, carbs: 12, fats: 22, desc: "Ready-to-eat keto breakfast." },
    { id: 4, name: "Almond Butter", category: "Spreads", badge: "No Sugar", price: 12.99, calories: 98, protein: 3.5, carbs: 4, fats: 8, desc: "Creamy natural almond spread." },
    { id: 5, name: "Vegan Plant Protein", category: "Supplements", badge: "Plant Based", price: 54.99, calories: 110, protein: 22, carbs: 4, fats: 2, desc: "Pea & rice protein." },
    { id: 6, name: "Protein Crispy Bar", category: "Snacks", badge: "High Protein", price: 24.99, calories: 150, protein: 12, carbs: 14, fats: 5, desc: "Crunchy protein snack." }
];

router.get('/', async (req, res) => {
    try {
        const { category } = req.query;
        let filtered = products;
        
        if (category && category !== 'all') {
            filtered = products.filter(p => p.category === category);
        }
        
        res.json(filtered);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const product = products.find(p => p.id === parseInt(req.params.id));
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;