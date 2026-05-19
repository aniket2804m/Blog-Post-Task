dotenv.config();

import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import postRoutes from "./routes/postRoutes.js";

connectDB();

const app = express();


// MIDDLEWARE
app.use(cors());

app.use(express.json());


// ROUTES
app.use("/api/posts", postRoutes);


// TEST ROUTE
app.get("/", (req, res) => {
  res.send("API Running Successfully");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on PORT ${PORT}`);
});