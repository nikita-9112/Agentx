import redis from "../../shared/redis/redis.js";

const protect  = async (req , res, next) =>{
  try{

    const sessionId = req.cookies?.session;
    if(!sessionId){
      return res.status(400).json({message: "unauthorised"});
    }

   const session = await redis.get(`session-${sessionId}`);
   if(!session){
    return res.status(400).json({message: "session expired"});
   }

   req.user = JSON.parse(session);
   next();
  }catch(err){

    console.error("authentication error : ", err);
    return res.status(500).json({message: `protected error : ${err}`});
  }
}

export default protect;