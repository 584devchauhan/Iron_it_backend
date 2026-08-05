import express from "express";
import DeliveryBoyModel from "../models/deliveryBoy.model.js";
// import auth from "../middlewares/auth.middleware.js";
import deliveryBoyAuth from "../middlewares/deliveryBoyAuth.middleware.js";

const router = express.Router();

router.get("/profile", deliveryBoyAuth, async (req, res) => {
  const user = await DeliveryBoyModel.findById(req.user.id);
  res.json({ user });
});

export default router;
