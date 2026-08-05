import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";

const rgisterUser = async (req, res) => {
  const { name, email, password, address } = req.body;

  const isUserExist = await userModel.findOne({
    $or: [{ name }, { email }],
  });

  if (isUserExist) {
    return res.status(400).json({ message: "Already exist" });
  }

  const hashPass = await bcrypt.hash(password, 10);

  const createUser = await userModel.create({
    name,
    email,
    password: hashPass,
    address,
  });

  const token = jwt.sign(
    {
      id: createUser._id,
    },
    process.env.SECRET_KEY,
  );

  res.cookie("userToken", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  res.status(201).json({
    message: "User registered successfully",
  });
};

const isLogin = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "Invalide User" });
  }

  const checkLogin = await bcrypt.compare(password, user.password);

  if (!checkLogin) {
    return res.status(401).json({ mesaage: "Inavalide User" });
  }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.SECRET_KEY,
  );
  res.cookie("userToken", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  return res.status(200).json({ message: "correct" });
};

const logOut = (req, res) => {
  res.clearCookie("userToken", { httpOnly: true, secure: false, sameSite: "lax" });
  res.status(200).json({
    message: "Logged out successfully",
  });
};

export default { rgisterUser, isLogin, logOut };
