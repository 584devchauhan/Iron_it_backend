import Service from "../models/services.model.js";

const service = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true });
    res.status(200).json({ success: true, services: services });
  } catch (err) {
    res.status(500).json({ message: "Not active" });
  }
};

export default service;
