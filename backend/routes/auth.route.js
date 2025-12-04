import express from "express";
import { createAccount, login, forgetPassword } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/create-account", createAccount);
router.post("/login", login);
router.put("/forget-password", forgetPassword);

export default router;
