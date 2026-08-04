
import PremiumPlan from "../models/primiumPlans.model.js";

export const getAllPremiumPlans = async (req, res) => {
  try {
    const plans = await PremiumPlan.find();

    res.status(200).json({
      success: true,
      plans,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};