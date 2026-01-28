const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const noteRoutes = require("./routes/noteRoutes");

dotenv.config(); // load .env
connectDB(); // connect to MongoDB

const app = express();

app.use(cors());
app.use(express.json()); // <-- MUST be here BEFORE routes

// Routes
app.use("/api/notes", noteRoutes);

// Test route
app.get("/", (req, res) => res.send("Backend is running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
