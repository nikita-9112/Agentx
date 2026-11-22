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
    await redis.set(`user-session-${user._id}`,sessionId, "EX", 7*24*60*60)
    await redis.set(`session-${sessionId}`, JSON.stringify({
      userId: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      plan: user.plan,
      credits:user.credits,
      totalCredits:user.totalCredits,
      planExpiresAt:user.planExpiresAt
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

export const updateUserPayment = async (req,res) =>{
  try {
    console.log(`inside update user payment controller of auth service`);
    const {plan, credits, userId}= req.body;

    const user = await User.findById(userId);

    if(!user){
      return res.status(404).json({message:"User not found"});
    }

    user.plan = plan;

    user.credits +=credits
    user.totalCredits +=credits
    user.planExpiresAt = new Date(Date.now()+ 30*24*60*60*1000);
    await user.save();

    const sessionId = await redis.get(`user-session-${user?._id}`)
    await redis.set(`session-${sessionId}`, JSON.stringify({
      userId:user._id,
      name:user.name,
      email:user.email,
      avatar:user.avatar,
      plan: user.plan,
      credits:user.credits,
      totalCredits:user.totalCredits,
      planExpiresAt:user.planExpiresAt
    }),"EX",7*24*60*60);

    return res.status(200).json({success: true});

  } catch (error) {
   console.log(`error in updateUserPayment function : ${error}`) ;
   return res.status(404).json("update user payment error");
  }
}

export const deductCredits = async (req,res) =>{

  try {
    const {userId, agent} = req.body;
    const COST = {chat: 1, search:5, coding: 10, pdf:10, ppt:10, imgGen:10};
    const user = await User.findById(userId);
    if(!user){
      console.log(`user not found in deduct credits api`);
      res.status(400).json({message: "user not found"});
    }

    const reqCredits = COST[agent] || 1;
    if(user.credits < reqCredits){
      return res.status(400).json({message:"Not enough credits"});
    }

    user.credits -= reqCredits;
    await user.save();

    const sessionId = await redis.get(`user-session-${user?._id}`)
    await redis.set(`session-${sessionId}`, JSON.stringify({
      userId:user._id,
      name:user.name,
      email:user.email,
      avatar:user.avatar,
      plan: user.plan,
      credits:user.credits,
      totalCredits:user.totalCredits,
      planExpiresAt:user.planExpiresAt
    }),"EX",7*24*60*60);

    return res.status(200).json({success: true, credits: user.credits});
  } catch (error) {
    console.log(`error in deduct credit function : ${error}`) ;
    return res.status(404).json(`deduct credits error:  ${error}`);
  }
}