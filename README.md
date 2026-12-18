# StyleSync – Smart Outfit Styling and Accessories Recommendation Web Application

## Project Overview

StyleSync is a smart fashion styling web application designed to help users find suitable outfits and matching accessories according to their personal preferences.

Users can select fashion type, outfit type, dress color, occasion, and budget. The system recommends matching dresses, shoes, handbags, and jewellery to create a complete look.

## Project Objectives

- Provide personalized outfit recommendations.
- Support Pakistani and Western fashion.
- Recommend matching shoes, handbags, and jewellery.
- Help users choose outfits according to their budget.
- Provide an easy and user-friendly shopping experience.

## Main Features

- Home Page
- Pakistani and Western Fashion Categories
- Smart Style Finder
- Outfit and Color Selection
- Occasion-Based Recommendations
- Budget-Based Suggestions
- Matching Accessories Recommendations
- Browse All Styles
- Add to Cart
- Wishlist
- Checkout System
- Responsive Website Design

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas

### Hosting and Deployment
- GitHub Pages (Frontend)
- Railway (Backend)

## Fashion Categories

### Pakistani Fashion
- Shalwar Kameez
- Kurti
- Maxi
- Saree

### Western Fashion
- Maxi

## Accessories

- Shoes
- Handbags
- Jewellery

## How to Use

1. Open the StyleSync website.
2. Select your fashion type.
3. Choose your outfit.
4. Select your preferred dress color.
5. Choose an occasion.
6. Enter your budget.
7. Click on Generate My Look.
8. View your outfit and matching accessories.
9. Add products to your cart or wishlist.
10. Proceed to checkout.

## Live Website

https://nidafaiz1.github.io/style_sync/

## Project Structure

```text
StyleSync/
│
├── index.html
├── style.css
├── script.js
├── cart.js
├── images/
│
└── backend/
    ├── server.js
    ├── package.json
    ├── models/
    ├── routes/
    └── config/
```

*Note: Actual folder and file names may vary.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/nidafaiz1/style_sync.git
```

### 2. Open Project Folder

```bash
cd style_sync
```

### 3. Backend Setup

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use your actual credentials. Never upload your `.env` file to GitHub.

### 5. Start Backend

```bash
npm start
```

### 6. Open Frontend

Open `index.html` in your browser or use the deployed website.

## Project Team

**1. Areeba Rasheed**
- Registration No: BSITMA-24-15

**2. Nida Faiz**
- Registration No: BSITMA-24-101

## Project Supervisor

Mam Nabiha

## Future Enhancements

- User Authentication
- Online Payment Integration
- Advanced AI-Based Outfit Recommendations
- User Profile Management
- Order Tracking
- More Fashion Categories

## Conclusion

StyleSync provides a convenient platform for personalized fashion styling by combining outfit recommendations, matching accessories, and budget-based suggestions in one place.

The project aims to make fashion selection easier, smarter, and more accessible for users.
