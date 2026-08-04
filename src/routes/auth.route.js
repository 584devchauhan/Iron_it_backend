import express from "express";
import userController from "../controllers/user.controller.js";

const router = express.Router();

router.post("/register", userController.rgisterUser);

router.post("/login", userController.isLogin);

router.get("/logout", userController.logOut);

export default router;
