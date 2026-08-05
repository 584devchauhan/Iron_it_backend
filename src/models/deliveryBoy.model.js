import mongoose from "mongoose";

const deliverySchema = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    userName: {
      type: String,
      unique: true,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    vehicalType: {
      type: String,
      enum: ["SMALL", "LARGE"],
      default: "SMALL",
    },
    fuelType: {
      type: String,
      enum: ["PETROL", "EV", "OTHER"],
      default: "PETROL",
    },
    address: {
      type: String,
      required: true,
    },
    cityOfWork: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["USER", "DELIVERY_BOY", "ADMIN"],
      default: "DELIVERY_BOY",
    },
  },
  {
    timestamps: true,
  },
);

const DeliveryBoyModel = mongoose.model("DeliveryBoyModel", deliverySchema);

export default DeliveryBoyModel;
