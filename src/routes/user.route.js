import express from "express";
import auth from "../middlewares/auth.middleware.js";
import userModel from "../models/user.model.js";

const router = express.Router();

router.get("/profile", auth, async (req, res) => {
  const user = await userModel.findById(req.user.id);

  res.json({ user });
});


export default router;
