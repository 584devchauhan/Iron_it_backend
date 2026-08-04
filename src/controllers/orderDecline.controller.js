import Order from "../models/order.model.js";

const declineOrder = async (req, res) => {
  try {
    const decline = await Order.findOneAndDelete(req.params.id);

    if (!decline) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order declined" });
  } catch (err) {
    console("Error on declined order:", err);
  }
};

export default { declineOrder };
