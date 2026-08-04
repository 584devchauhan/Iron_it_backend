import express from "express";
import orderDelivery from "../controllers/orderDelivery.controller.js";
import auth from "../middlewares/auth.middleware.js";
import orderDeliveryController from "../controllers/orderDelivery.controller.js";
import declineOrderController from "../controllers/orderDecline.controller.js";
const router = express.Router();

router.get("/delivery", orderDelivery.pandingOrders);

router.put("/delivery/:id/accept", auth, orderDelivery.acceptOrder);

router.get("/delivery/order", auth, orderDelivery.myOrder);

router.put("/delivery/:id/pick-up", auth, orderDeliveryController.pickUpOrder);

router.put("/delivery/:id/washing", auth, orderDeliveryController.underWork);

router.put("/delivery/:id/ironing", auth, orderDeliveryController.underIroning);

router.put("/delivery/:id/completed", auth, orderDeliveryController.completed);

router.put("/delivery/:id/delivered", auth, orderDeliveryController.delivered);

router.delete("/delivery/delete", auth, declineOrderController.declineOrder);

export default router;
