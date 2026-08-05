import express from "express";
import orderDelivery from "../controllers/orderDelivery.controller.js";
// import auth from "../middlewares/auth.middleware.js";
import orderDeliveryController from "../controllers/orderDelivery.controller.js";
import declineOrderController from "../controllers/orderDecline.controller.js";
import deliveryBoyAuth from "../middlewares/deliveryBoyAuth.middleware.js";
const router = express.Router();

router.get("/delivery", orderDelivery.pandingOrders);

router.put("/delivery/:id/accept", deliveryBoyAuth, orderDelivery.acceptOrder);

router.get("/delivery/order", deliveryBoyAuth, orderDelivery.myOrder);

router.put("/delivery/:id/pick-up", deliveryBoyAuth, orderDeliveryController.pickUpOrder);

router.put("/delivery/:id/washing", deliveryBoyAuth, orderDeliveryController.underWork);

router.put("/delivery/:id/ironing", deliveryBoyAuth, orderDeliveryController.underIroning);

router.put("/delivery/:id/completed", deliveryBoyAuth, orderDeliveryController.completed);

router.put("/delivery/:id/delivered", deliveryBoyAuth, orderDeliveryController.delivered);

router.delete("/delivery/delete", deliveryBoyAuth, declineOrderController.declineOrder);

export default router;
