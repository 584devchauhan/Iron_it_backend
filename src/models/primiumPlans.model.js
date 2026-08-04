import mongoose, { mongo, Mongoose } from "mongoose";

const premiumSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    duration: Number,
    features: {
      discount: Number,
      freeDelivery: Boolean,
      fastService: Boolean,
      priority: Boolean,
    },
  },
  { timestamps: true },
);

const PremiumPlan = mongoose.model("PremiumPlan", premiumSchema);

export default PremiumPlan;
