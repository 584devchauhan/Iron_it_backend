import Order from "../models/order.model.js";

const dashboard = async (req, res) => {
  try {
    const pending = await Order.countDocuments({
      deliveryBoyId: null,
      status: "PLACED",
    });

    const accepted = await Order.countDocuments({
      deliveryBoyId: req.user.id,
      status: {
        $in: [
          "ACCEPTED",
          "PICKED_UP",
          "WASHING",
          "IRONING",
          "OUT_FOR_DELIVERY",
        ],
      },
    });

    const completed = await Order.countDocuments({
      deliveryBoyId: req.user.id,
      status: "DELIVERED",
    });

    const recentOrders = await Order.find({
      deliveryBoyId: req.user.id,
    })
      .populate("userId")
      .sort({ updatedAt: -1 })
      .limit(10);

    res.json({
      pending,
      accepted,
      completed,
      recentOrders,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export default { dashboard };
