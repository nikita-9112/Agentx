import express from "express";
import {login, logout} from "../controllers/auth_controller.js";

const router = express.Router();

router.post("/login",login);
router.get("/logout",logout);

export default router;