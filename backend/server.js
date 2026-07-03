require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

// Middleware: lets Express understand incoming JSON request bodies
app.use(express.json());

// Middleware: allows the frontend (different port) to call this API
app.use(cors());

// Serves uploaded product images at http://localhost:5000/uploads/<filename>
app.use("/uploads", express.static("uploads"));

// A simple test route
app.get("/", (req, res) => {
  res.send("Exommerce API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);

// Connect to MongoDB, then start the server only if the connection succeeds
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
  });
