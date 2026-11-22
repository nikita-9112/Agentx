import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js";
import router from "./routes/billing.route.js";


dotenv.config();
const port = process.env.PORT || 8002;

const app = express();

app.use(express.json());

app.use("/",router);

app.get("/", (req, res) => {
  res.send("Hello from billing servicess");
});

app.listen(port, () => {
  console.log(`billing service is running on port ${port}`);
  connectDB();
});