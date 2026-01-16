ShoppyGlobe Backend APIs

A simple backend for the ShoppyGlobe E-commerce app built with Node.js, Express, and MongoDB.
 

Project Overview

This project implements the backend APIs for ShoppyGlobe.  
It handles products, shopping cart, and user authentication using JWT.  
All data is stored in MongoDB, and APIs are tested using ThunderClient.
 

Features

- Products
  - GET /products → fetch all products
  - GET /products/:id → fetch single product by ID

- Cart (Protected by JWT)
  - POST /cart → add product to cart
  - PUT /cart/:id → update product quantity
  - DELETE /cart/:id → remove product from cart
  - GET /cart → fetch user's cart

- User Auth
  - POST /register → create new user
  - POST /login → login and get JWT token

- MongoDB Integration
  - Collections: Products, Cart, Users
  - CRUD operations implemented
  - Product fields: name, price, description, stock
  - Cart stores: userId, productId, quantity

- Validation & Error Handling
  - Checks for valid product IDs
  - Handles missing data and invalid requests gracefully
 

Tech Stack

- Node.js
- Express.js
- MongoDB (via Mongoose)
- JWT for authentication
- bcrypt for password hashing
 

Setup Instructions

1. Clone repo
   git clone https://github.com/TriptiThakur2003/shoppyglobeBackend.git
   cd shoppyglobeBackend

2. Install dependencies
   npm install

3. Set environment variables 

4. Run server
   npm start

5. Test APIs
   - Use ThunderClient or Postman
 

Github Link 

https://github.com/TriptiThakur2003/shoppyglobeBackend.git

