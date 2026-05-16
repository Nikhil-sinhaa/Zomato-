import express from "express";
import dotenv from "dotenv";


import { loginUser, addUserRole } from "../controller/auth.js";
import { isAuth } from "../middleware/isAuth.js";

const router = express.Router();

router.post("/login", loginUser);
router.post("/add-role", isAuth, addUserRole);

export default router;