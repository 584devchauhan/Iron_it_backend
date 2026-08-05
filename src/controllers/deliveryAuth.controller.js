import DeliveryBoyModel from "../models/deliveryBoy.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const register = async (req, res) => {
  const {
    name,
    userName,
    email,
    vehicalType,
    fuelType,
    address,
    cityOfWork,
    password,
  } = req.body;

  const registerBoy = await DeliveryBoyModel.findOne({
    $or: [{ userName }, { email }],
  });

  if (registerBoy) {
    return res.status(400).json({ message: "user Already exist" });
  }

  const hashPass = await bcrypt.hash(password, 10);

  const createBoy = await DeliveryBoyModel.create({
    name,
    userName,
    email,
    vehicalType,
    fuelType,
    address,
    cityOfWork,
    password: hashPass,
  });

  const token = await jwt.sign(
    {
      id: createBoy._id,
    },
    process.env.SECRET_KEY,
  );

  res.cookie("deliveryBoyToken", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  res.status(201).json({ message: "User  registerd" });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await DeliveryBoyModel.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "user not found" });
  }

  const checkUser = await bcrypt.compare(password, user.password);

  if (!checkUser) {
    return res.status(400).json({ message: "wrong password" });
  }

  const token = await jwt.sign(
    {
      id: user._id,
    },
    process.env.SECRET_KEY,
  );

  res.cookie("deliveryBoyToken", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  res.status(200).json({ message: "loged-In Succesfully" , user});
};

const logout = (req, res) => {
  res.clearCookie("deliveryBoyToken", { httpOnly: true, secure: false, sameSite: "lax" });
  res.status(200).json({ message: "logedOut Succesfully" });
};

export default { register, login, logout };
