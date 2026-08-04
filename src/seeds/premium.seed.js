import dbConnect from "../db/db.js";

import PremiumPlan from "../models/primiumPlans.model.js";

await dbConnect();

const plans = [
  {
    name: "Silver",
    price: 499,
    duration: 30,
    features: {
      discount: 2,
      freeDelivery: false,
      fastService: true,
      priority: false,
    },
  },
  {
    name: "Gold",
    price: 999,
    duration: 60,
    features: {
      discount: 5,
      freeDelivery: true,
      fastService: true,
      priority: false,
    },
  },
  {
    name: "Platinum",
    price: 1499,
    duration: 90,
    features: {
      discount: 10,
      freeDelivery: true,
      fastService: true,
      priority: true,
    },
  },
];

const seedPremiumPlans = async () => {
  try {
    for (const plan of plans) {
      const exists = await PremiumPlan.findOne({ name: plan.name });

      if (!exists) {
        await PremiumPlan.create(plan);
        console.log(`${plan.name} plan created.`);
      } else {
        console.log(`${plan.name} plan already exists.`);
      }
    }

    console.log("Premium plans seeded successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Error while seeding premium plans:", error);
    process.exit(1);
  }
};

seedPremiumPlans();
