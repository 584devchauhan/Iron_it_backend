import jwt from "jsonwebtoken";
// import cookie from "cookie-parser";

const deliveryBoyAuth = async (req, res, next) => {
  const token = req.cookies.deliveryBoyToken;

  if (!token) {
    return res.status(401).json({ message: "Unauthorised" });
  }
  try {
    const check = await jwt.verify(token, process.env.SECRET_KEY);
    req.user = check;
    next();
  } catch (err) {
    console.log(err);
    res.status(401).json("Error");
  }
};

export default deliveryBoyAuth;
