import express from "express";
import deliveryAuthController from "../controllers/deliveryAuth.controller.js";

const router = express.Router();

router.post("/register", deliveryAuthController.register);
router.post("/login", deliveryAuthController.login);
router.get("/logout", deliveryAuthController.logout);

export default router;
