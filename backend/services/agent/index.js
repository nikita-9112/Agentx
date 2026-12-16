import express from "express";
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";
import router from "./routes/agent.router.js";




const port = process.env.PORT 

const app = express();

app.use(express.json());


app.use("/", router);

app.use((error, req,res, next)=>{
  console.log(error);

  if(error.status){

    return res.status(error.status).json(error.data);
  }

  return res.status(500).json({message: `agent error : ${err}`})

})
app.get("/", (req, res) => {
  res.send("Hello from agent servicess");
});

app.listen(port, () => {
  console.log(`agent is running on port ${port}`);
  connectDB();
});