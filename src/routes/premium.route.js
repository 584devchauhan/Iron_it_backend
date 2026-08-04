import express from "express";
import { getAllPremiumPlans } from "../controllers/premium.controller.js";

const router = express.Router();

router.get("/", getAllPremiumPlans);

export default router;
