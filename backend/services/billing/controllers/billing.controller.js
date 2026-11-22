import { PLANS } from "../config/plans.js";
import razorpay from "../config/razorpay.js";
import Payment from "../models/payment.model.js";
import crypto from "crypto";
import axios from "axios";

export const createOrder = async (req,res) =>{

  try {
    const {plan} = req.body;

    const userId = req.headers["x-user-id"];

    const selectedPlan = PLANS[plan]
    console.log(selectedPlan);

    if(!selectedPlan){
      return res.status(404).json({message:"Plan not found"});
    }

    const order = await razorpay.orders.create({
      amount:selectedPlan.amount *100,
      currency:"INR",
      receipt:`receipt-${Date.now()}`
    })

    console.log(`order created : ${order}`);
    await Payment.create({
      userId,
      orderId:order.id,
      amount:selectedPlan.amount,
      credits:selectedPlan.credits,
      plan:selectedPlan.id,
      currency:order.currency,
      status:"created"
    });

    console.log("payment created")
    return res.status(200).json({order, plan: selectedPlan})

  } catch (error) {
    console.log(`error in billing controller is : ${error}`);
    return res.status(500).json({message:`create order error ${error}`});
  }
}


export const verifyPayment = async (req,res) =>{

  try {
    const {razorpay_order_id, razorpay_payment_id, razorpay_signature} = req.body;

    const generatorSignature = crypto.createHmac("sha256",process.env.RAZORPAY_KEY_SECRET)
                                     .update(`${razorpay_order_id}|${razorpay_payment_id}`)
                                     .digest("hex");

    if(generatorSignature !== razorpay_signature){
      return res.status(400).json({message:"payment verification failed"});
    }

    const payment = await Payment.findOne({orderId: razorpay_order_id});
    if(!payment){
      return res.status(404).json({message:"payment not found"});

    }

    payment.status="paid"
    payment.paymentId=razorpay_payment_id;

    await payment.save();

    console.log(`${process.env.AUTH_SERVICE_URL}`)
   const {data} =  await axios.post(`${process.env.AUTH_SERVICE_URL}/update-plan`, { plan: payment.plan, credits: payment.credits,userId: payment.userId});
   console.log(`axios response for upate-plan : ${data}`);

    return res.status(200).json({message: "payment verified"});

  } catch (error) {

      console.log(`error in verifypayment controller : ${error}`);
      return res.status(404).json({message: `error during payment verificaton : ${error}`});
    
  }
}