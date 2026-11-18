import express from "express";
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";
import router from "./routes/agent.router.js";




const port = process.env.PORT 

const app = express();

app.use(express.json());


app.use("/", router);
app.get("/", (req, res) => {
  res.send("Hello from agent servicess");
});

app.listen(port, () => {
  console.log(`agent is running on port ${port}`);
  connectDB();
});