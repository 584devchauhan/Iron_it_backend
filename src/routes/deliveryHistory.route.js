import express from "express";
import deliveryBoyAuth from "../middlewares/deliveryBoyAuth.middleware.js";
import deliveryHistoryRoute from "../controllers/deliveryhistory.controller.js";

const router = express.Router();

router.get(
  "/history",
  deliveryBoyAuth,
  deliveryHistoryRoute.deliveryBoyHistory,
);

export default router;
