// core module
import express from "express";
import cors from "cors";
import dbConnect from "./db/db.js";
import cookieParser from "cookie-parser";

//middleWareRoute
import authRoutes from "./routes/auth.route.js";

//routes
import userRoutes from "./routes/user.route.js";
import deliveryRoute from "./routes/delivery.route.js";
import premiumRoutes from "./routes/premium.route.js";
import serviceRoute from "./routes/service.route.js";
import createOrderRoute from "./routes/createOrder.route.js";
import orderDeliveryRoute from "./routes/orderDelivery.route.js";
import deliveryAuth from "./routes/deliveryAuth.route.js";
import dashBoardRoute from "./routes/dashBoard.route.js";
import orderStatusRoute from "./routes/orderStatus.route.js";
import deliveryHistory from "./routes/deliveryHistory.route.js";
import userOrderRoute from "./routes/userOrder.route.js";

dbConnect();
const app = express();
app.use(express.json());
app.use(cookieParser());

const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow Postman or requests without Origin
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);

app.get("/", (req, res) => {
  res.json("Server is running");
});
app.use("/auth/api", authRoutes, userRoutes);
app.use("/api/premium", premiumRoutes);
app.use("/api/place", serviceRoute);
app.use("/api/delivery/auth", deliveryAuth, deliveryRoute);
app.use(
  "/api/order",
  createOrderRoute,
  orderDeliveryRoute,
  dashBoardRoute,
  orderStatusRoute,
);
app.use("/api/user", userOrderRoute);
app.use("/api/deliveryboy", deliveryHistory);

export default app;
