// backend/models/Product.js
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, enum: ['Supplements', 'Snacks', 'Breakfast', 'Spreads'], required: true },
    badge: { type: String },
    price: { type: Number, required: true },
    calories: { type: Number, required: true },
    protein: { type: Number, required: true },
    carbs: { type: Number, required: true },
    fats: { type: Number, required: true },
    description: { type: String },
    inStock: { type: Boolean, default: true }
});

module.exports = mongoose.model('Product', ProductSchema);