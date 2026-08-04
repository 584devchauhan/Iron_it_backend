import service from "../controllers/service.controller.js";
import express from "express";

const router = express.Router();

router.get("/order", service);

export default router;
