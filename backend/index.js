const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const app = express();
const bookRoute = require("./route/book.route");

const PORT = process.env.PORT || 4000;
const MongoDBURI = process.env.MongoDBURI;

// Middleware (MUST come before routes)
app.use(express.json());

// Routes (MUST come before listen)
app.use("/book", bookRoute);

// MongoDB connection
mongoose
  .connect(MongoDBURI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err.message);
  });

// Start server (LAST)
app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});