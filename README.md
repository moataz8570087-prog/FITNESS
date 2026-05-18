# 🍏 FitTrack Pro - Nutrition Tracker

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen.svg)](https://mongodb.com/)

> **A complete full-stack nutrition tracking application** with user authentication, meal logging, e-commerce shop, premium subscriptions, and personalized profiles.

---

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [License](#license)

---

## ✨ Features

### 🔐 Authentication
- User registration & login with JWT
- Password encryption with bcrypt
- Protected routes & sessions
- Demo mode for quick testing

### 📊 Nutrition Tracker
- Track daily calorie intake
- Monitor macros (Protein, Carbs, Fats)
- Add/delete meals dynamically
- Visual progress bars
- Daily goals (2100 cal, 140g protein, 210g carbs, 56g fats)

### 🛒 E-commerce Shop
- Product catalog with categories (Supplements, Snacks, Breakfast, Spreads)
- Add to cart functionality
- Cart quantity management
- Tax calculation (10%)
- Checkout adds meals to tracker

### 👑 Premium Subscription
- 1-on-1 video consultations
- Personalized meal plans
- 24/7 chat support
- Weekly check-ins
- One-click upgrade

### 👤 User Profile
- Personal information management
- Biometric data (age, height, weight, activity)
- Data export (JSON)
- Reset nutrition data

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| HTML5 | Structure |
| TailwindCSS | Styling |
| JavaScript (Vanilla) | Interactivity |
| Font Awesome | Icons |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express.js | Web framework |
| MongoDB Atlas | Cloud database |
| JWT | Authentication |
| bcryptjs | Password hashing |

---

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (free tier)
- Git

### Step 1: Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/fittrack-pro.git
cd fittrack-pro
