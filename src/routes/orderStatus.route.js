import express from "express";
import orderStatus from "../controllers/orderStatus.controller.js";
import deliveryBoyAuth from "../middlewares/deliveryBoyAuth.middleware.js";

const router = express.Router();

router.put("/delivery/:id/status", deliveryBoyAuth, orderStatus.orderStatus);

export default router;
