# Exommerce

A simple learning e-commerce app: React (Vite) + Tailwind frontend, Node/Express + MongoDB backend, Razorpay test-mode payments.

## Prerequisites

- Node.js installed
- MongoDB Community Server installed and running locally (`mongodb://localhost:27017`)
- A free Razorpay account with **test mode** API keys

## Setup

### 1. Backend

```
cd backend
npm install        # already done
```

Edit `backend/.env` and fill in your real Razorpay test keys:

```
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxx
```

Start MongoDB (as a Windows service, or `mongod` manually), then run:

```
npm run dev
```

Server runs at http://localhost:5000. Visit it in a browser — you should see "Exommerce API is running".

### 2. Frontend

```
cd frontend
npm run dev
```

Runs at http://localhost:5173.

### 3. Create your first admin user

There's no admin signup UI on purpose (keeps it simple). Register a normal account through the app, then in MongoDB Compass (or `mongosh`) manually change that user's `role` field from `"customer"` to `"admin"`:

```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

Log out and back in — you'll now see the "Admin" link in the navbar.

## Testing payments

Use Razorpay's test card: `4111 1111 1111 1111`, any future expiry, any CVV, OTP `1234`.

## Project layout

```
backend/
  models/       Mongoose schemas (User, Product, Order)
  middleware/   auth.js (JWT check), upload.js (Multer image upload)
  controllers/  business logic per resource
  routes/       Express routers, mounted in server.js
  uploads/      product images land here, served at /uploads/<file>

frontend/src/
  api/axios.js        shared axios instance, auto-attaches JWT
  context/             AuthContext, CartContext
  components/          Navbar, ProductCard, CartItem, ProtectedRoute
  pages/               one file per route
```
