import Order from "../models/order.model.js";

const deliveryBoyHistory = async (req, res) => {
  try {
    const deliveryBoyId = req.user.id;
    console.log(deliveryBoyId);

    if (!deliveryBoyId) {
      return res.status(404).json({ message: "User not found" });
    }

    const orders = await Order.find({ deliveryBoyId, status: "DELIVERED" });
    console.log(orders);

    if (!orders) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json({ message: "User deliverd orders", orders });

    // const status = orders.filter((order) => {
    //   order.status === "DELIVERED";
    // });

    // console.log(status);
    // if (status === "DELIVERED") {
    //   return res.status(200).json({ message: "User deliverd orders", order });
    // } else {
    //   return res.status(404).json({ message: "Order status not found" });
    // }
  } catch (err) {
    console.log("server error: ", err);
  }
};

export default { deliveryBoyHistory };
