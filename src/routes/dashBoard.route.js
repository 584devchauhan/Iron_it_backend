import express from "express";
import orderDelivery from "../controllers/dashBoard.controller.js";
// import auth from "../middlewares/auth.middleware.js";
import deliveryBoyAuth from "../middlewares/deliveryBoyAuth.middleware.js";

const router = express.Router();

router.get("/dashboard", deliveryBoyAuth, orderDelivery.dashboard);

export default router;
