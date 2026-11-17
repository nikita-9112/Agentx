import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import router from "./router/chat.route.js";


dotenv.config();
const port = process.env.PORT || 8002;

const app = express();

app.use(express.json());

app.use("/", router);

app.get("/", (req, res) => {
  res.send("Hello from chat servicess");
});

app.listen(port, () => {
  console.log(`chat is running on port ${port}`);
  connectDB();
});