import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import router from "./routes/auth.route.js";

dotenv.config();
const port = process.env.PORT || 8000;

const app = express();

app.use(express.json());

app.use("/",router);

app.get("/", (req, res) => {
  res.send("Hello from auth servicess");
});

app.listen(port, () => {
  console.log(`auth is running on port ${port}`);
  connectDB();
});