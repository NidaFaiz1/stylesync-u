require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // local ke liye; Vercel public/ khud serve karta hai

// Database connection (Vercel par dobara use hota hai)
let connection;
function connectDB() {
  if (!process.env.MONGO_URI) return Promise.reject(new Error("MONGO_URI is missing"));
  connection ||= mongoose.connect(process.env.MONGO_URI).catch(error => {
    connection = null;
    throw error;
  });
  return connection;
}

app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database error:", error.message);
    res.status(500).json({ success: false, message: "Database connection failed" });
  }
});

app.use("/api/outfits", require("./routes/outfitRoutes"));
app.use("/api/accessories", require("./routes/accessoryRoutes"));
app.use("/api/wishlist", require("./routes/wishlistRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  
  app.listen(PORT, () => connectDB().then(() => console.log("MongoDB Connected! http://localhost:" + PORT)).catch(e => console.log(e.message)));
}

module.exports = app;
