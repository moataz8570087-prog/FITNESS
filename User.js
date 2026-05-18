// backend/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    age: { type: Number, default: 25 },
    height: { type: Number, default: 175 },
    weight: { type: Number, default: 75 },
    activityLevel: { type: String, default: 'Moderate' },
    isPremium: { type: Boolean, default: false },
    joinDate: { type: Date, default: Date.now },
    dailyGoals: {
        calories: { type: Number, default: 2100 },
        protein: { type: Number, default: 140 },
        carbs: { type: Number, default: 210 },
        fats: { type: Number, default: 56 }
    }
});

UserSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

UserSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', UserSchema);