import express from "express";
import orderDelivery from "../controllers/dashBoard.controller.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/dashboard", auth, orderDelivery.dashboard);

export default router;
