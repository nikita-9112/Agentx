import {getAuth} from "firebase-admin/auth";
import { app } from "../config/firebase.js";
import  User from "../models/user_model.js";
import redis from "../../../shared/redis/redis.js";

export const login = async (req, res) =>{
  try{
    const {token} = req.body;

  
    if(!token){
      return res.status(400).json({error: "missing id token"});
    }
    const decodefun = getAuth(app);
    const decoded = await decodefun.verifyIdToken(token);
    console.log(decoded);
 
    let user = await User.findOne({firebaseUid : decoded.uid});

    if(!user){
      user = await User.create({
        firebaseUid: decoded.uid,
        name: decoded.name,
        email: decoded.email,
        avatar: decoded.picture
      })
    }
 
    const sessionId = crypto.randomUUID();

    await redis.set(`session-${sessionId}`, JSON.stringify({
      userId: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar
    }), "EX", 7*24*60*60); // 7 day in sec
    
    res.cookie("session", sessionId,{
      httpOnly:true,
      secure:false,
      sameSite: "strict",
      maxAge: 7*24*60*60*1000
    })

    console.log("res cookie : ", res.cookie);
    return res.status(200).json(user);
  }catch(err){
    console.log("login error: ", err);
    return res.status(500).json({"message": err});
  }
}

export const logout = async (req,res) =>{
  try{
    const sessionId = req.cookie?.session 
    await redis.del(`session-${sessionId}`);
    res.clearCookie("session");

    res.status(200).json({message: "logout successfully"});
  }catch(err){
    console.error("logout error: ", err);
  }
}