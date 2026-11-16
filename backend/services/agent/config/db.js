import mongoose from "mongoose"

import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () =>{

  try{
    await mongoose.connect(process.env.MONGO_URL)
    console.log("db connected");
    
  }catch(err){
    console.log("db error"+ err);
  }
}

export default connectDB;