// index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import aukiro from "./lib/routes/aukiro.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON bodies

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Use routes
app.use("/kiro", aukiro); // all routes in aukiro.js will be under /kiro

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
