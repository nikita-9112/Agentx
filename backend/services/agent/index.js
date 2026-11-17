import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import router from "./routes/agent.router.js";



dotenv.config();
const port = process.env.PORT || 8003;

const app = express();

app.use(express.json());


app.use("/", router);
app.get("/", (req, res) => {
  res.send("Hello from chat servicess");
});

app.listen(port, () => {
  console.log(`auth is running on port ${port}`);
  connectDB();
});