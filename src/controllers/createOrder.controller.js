import { json } from "express";
import Order from "../models/order.model.js";
import Service from "../models/services.model.js";
import service from "./service.controller.js";
import { getIO, onlineDeliveryBoys } from "../soket.js";

const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { address, payment, pickupDate, quantity, service } = req.body;
    const deliveryAddress = "abc";

    const findService = await Service.findById(service);

    if (!findService) {
      return res.status(404).json({ message: "Service not found" });
    }

    const qty = Number(quantity);

    const totlaPrice = qty * findService.price;

    const discount = 0;
    const deliveryCharge = 50;

    const finalPrice = totlaPrice + deliveryCharge + discount;

    const order = await Order.create({
      userId,
      items: [
        {
          service: findService,
          quantity,
          priceAtOrderTime: findService.price,
          total: totlaPrice,
        },
      ],
      discount: discount,
      deliveryCharge: deliveryCharge,
      total: finalPrice,
      pickUpAddress: address,
      deliveryAddress: deliveryAddress,
      paymentMethod: payment,
      pickupDate: pickupDate,
      deliveryDate: pickupDate,
    });

    const populateOrder = await Order.findById(order._id)
      .populate("userId")
      .populate("items.service");

    const io = getIO();
    console.log("Online Delivery Boys:", onlineDeliveryBoys);
    for (const socketId of onlineDeliveryBoys.values()) {
      console.log("Emitting new-order to:", socketId);
      io.to(socketId).emit("new-order", order);
    }
    console.log("req.user =", req.user);
    console.log("userId =", userId);
    return res.status(201).json({ message: "order cretaed ", order });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "internal server error" });
  }
};

export default { createOrder };
