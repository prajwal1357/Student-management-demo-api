require("dotenv").config();
const express = require("express")
const connectDB = require("./config/db.config");
const app = require("./app");

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})