import Order from "../models/order.model.js";

const orderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    console.log(req.user.id);

    const validStatus = [
      "PICKED_UP",
      "WASHING",
      "IRONING",
      "OUT_FOR_DELIVERY",
      "DELIVERED",
    ];

    if (!validStatus) {
      res.status(400).json({ message: "Invalid orderStatus" });
    }

    const order = await Order.findById(id);
    if (!order) {
      res.status(404).json({ message: "Order not found" });
    }

    if (String(order.deliveryBoyId) !== String(req.user.id)) {
      res.status(403).json({ message: "User not assined" });
    }

    const statusFlow = {
      ACCEPTED: "PICKED_UP",
      PICKED_UP: "WASHING" || "IRONING",
      WASHING: "IRONING",
      IRONING: "OUT_FOR_DELIVERY",
      OUT_FOR_DELIVERY: "DELIVERED",
    };

    if (statusFlow[order.status] !== status) {
      res.status(400).json({ message: "invalid statusFlow" });
    }

    order.status = status;

    await order.save();

    return res
      .status(200)
      .json({ message: `order status updated to ${status}` });
  } catch (err) {
    console.log(err);
  }
};

export default { orderStatus };
