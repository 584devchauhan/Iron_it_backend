import express from "express";
import Order from "../models/order.model.js";

const userOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.id })
      .populate("items.service")
      .sort({ createdAt: -1 });

    if (!orders) {
      return res.status(404).json({ message: "Orders not found" });
    }

    res.status(200).json({ message: "User orders", orders });
  } catch (err) {
    console.log("error to find orders:", err);
  }
};

export default { userOrders };
