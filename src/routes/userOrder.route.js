import express from "express";
import userOrderController from "../controllers/userOrder.controller.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/:id/orders", auth , userOrderController.userOrders);

export default router;
