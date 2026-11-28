import { populate } from "dotenv";
import Order from "../models/order.model.js";
import DeliveryBoyModel from "../models/deliveryBoy.model.js";
import { emitToUser } from "../soket.js";

const pandingOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      status: "PLACED",
      deliveryBoyId: null,
    })
      .populate("userId")
      .populate("items.service");

    res.status(200).json({ message: "Order found", orders });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server errror" });
  }
};

const acceptOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({ messge: "Order not found" });
  }

  if (order.deliveryBoyId) {
    return res.status(409).json({ message: "Already accepted" });
  }

  order.deliveryBoyId = req.user.id;
  order.status = "ACCEPTED";

  await order.save();
  emitToUser(order.userId, "order-updated", order);
  res.json({ message: "Order accepted", order });
};

const myOrder = async (req, res) => {
  try {
    const orders = await Order.find({
      deliveryBoyId: req.user.id,
    })
      .populate("userId")
      .populate("items.service");

    res.status(200).json({ message: "orders", orders });
  } catch (err) {
    console.log(err);
  }
};

const pickUpOrder = async (req, res) => {
  try {
    const orderPickUp = await Order.findById(req.params.id);

    if (!orderPickUp) {
      return res.status(404).json({ message: "Order not found" });
    }

    orderPickUp.status = "PICKED_UP";
    await orderPickUp.save();
    emitToUser(orderPickUp.userId, "order-updated", orderPickUp);
    res.status(200).json({ message: "Order pickup success", orderPickUp });
  } catch (err) {
    console.log(err);
  }
};

const underWork = async (req, res) => {
  try {
    const orderPickUp = await Order.findById(req.params.id);

    if (!orderPickUp) {
      return res.status(404).json({ message: "Order not found" });
    }

    orderPickUp.status = "WASHING";
    await orderPickUp.save();
    emitToUser(orderPickUp.userId, "order-updated", orderPickUp);
    res.status(200).json({ message: "Washing", orderPickUp });
  } catch (err) {
    console.log(err);
  }
};

const underIroning = async (req, res) => {
  try {
    const orderPickUp = await Order.findById(req.params.id);

    if (!orderPickUp) {
      return res.status(404).json({ message: "Order not found" });
    }

    orderPickUp.status = "IRONING";
    await orderPickUp.save();
    emitToUser(orderPickUp.userId, "order-updated", orderPickUp);
    res.status(200).json({ message: "IRONING", orderPickUp });
  } catch (err) {
    console.log(err);
  }
};

const completed = async (req, res) => {
  try {
    const orderPickUp = await Order.findById(req.params.id);

    if (!orderPickUp) {
      return res.status(404).json({ message: "Order not found" });
    }

    orderPickUp.status = "OUT_FOR_DELIVERY";
    await orderPickUp.save();
    emitToUser(orderPickUp.userId, "order-updated", orderPickUp);
    res.status(200).json({ message: "OUT_FOR_DELIVERY", orderPickUp });
  } catch (err) {
    console.log(err);
  }
};

const delivered = async (req, res) => {
  try {
    const orderPickUp = await Order.findById(req.params.id);
    // const payment = await Order.findById(req.params.id);

    if (!orderPickUp) {
      return res.status(404).json({ message: "Order not found" });
    }

    orderPickUp.status = "DELIVERED";
    // payment.status = "PAID";
    await orderPickUp.save();
    emitToUser(orderPickUp.userId, "order-updated", orderPickUp);
    res.status(200).json({ message: "DELIVERED", orderPickUp });
  } catch (err) {
    console.log(err);
  }
};

export default {
  pandingOrders,
  acceptOrder,
  myOrder,
  pickUpOrder,
  underWork,
  underIroning,
  completed,
  delivered,
};
