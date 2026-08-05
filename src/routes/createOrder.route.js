import express from "express";
import createOrder from "../controllers/createOrder.controller.js";
import auth from "../middlewares/auth.middleware.js";
// import deliveryBoyAuth from "../middlewares/deliveryBoyAuth.middleware.js";

const router = express.Router();

router.post("/create-order", auth, createOrder.createOrder);

export default router;
