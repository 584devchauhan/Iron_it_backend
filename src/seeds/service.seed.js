import dbConnect from "../db/db.js";
import Service from "../models/services.model.js";

await dbConnect();

const services = [
  {
    name: "Premium Dry Cleaning",
    description: "Professional dry cleaning service",
    price: 250,
    category: "DRY_CLEANING",
  },
  {
    name: "Steam Iron Press",
    description: "High quality steam ironing",
    price: 80,
    category: "IRONING",
  },
  {
    name: "Roll Press Service",
    description: "Roll press treatment",
    price: 70,
    category: "IRONING",
  },
  {
    name: "Suit Washing",
    description: "Professional suit washing",
    price: 300,
    category: "WASHING",
  },
  {
    name: "Shoes Washing",
    description: "Premium shoe cleaning",
    price: 200,
    category: "SPECIAL",
  },
  {
    name: "Remove Stains",
    description: "Deep stain removal",
    price: 100,
    category: "SPECIAL",
  },
];

try {
  for (const service of services) {
    const exists = await Service.findOne({ name: service.name });

    if (!exists) {
      await Service.create(service);
    }
  }

  console.log("Services Seeded");
} catch (err) {
  console.log(err);
}

process.exit();
