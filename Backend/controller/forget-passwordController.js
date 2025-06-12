import { hashPassword, encryptData, decryptData } from "../auth/index.js";

import { Owner, User } from "../model/index.js";

import { sendMail, redisClient } from "../utils/index.js";

const getOtp = async (req, res) => {
  const { email, role } = req.body;

  // verify user with db
  let dbData = null;
  if (role == "user") {
    dbData = await User.findOne({ email: email });
    console.log(dbData);
  } else if (role == "owner") {
    dbData = await Owner.findOne({ email: email });
    console.log(dbData);
  } else {
    res.status(400).json({ message: "Invalid Role!!!" });
    return;
  }

  if (!dbData) {
    res.status(500).json({ message: "User Does Not Exist!!!" });
    return;
  }

  // generating and setting 6-digit otp to redis
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  let idString = dbData._id.toString();
  await redisClient.set(idString, otp, { EX: 120 });

  // sending mail
  const result = await sendMail(
    email,
    "Forget password OTP",
    `Hello ${dbData.username}!!!, Yout OTP is to forget password is: ${otp}`
  );

  if (!result) {
    res.status(500).json({ message: "Error While Sending Email!!" });
    return;
  }

  // encyrpt id to send it into cookie
  const id = encryptData(idString);
  const payload = JSON.stringify({ id, role });
  res.cookie("userInfo", payload, {
    maxAge: 5 * 60 * 1000,
    httpOnly: true,
  });

  res.status(200).json({ message: "OTP Sent Successfully to Your Email!!!" });
};

const verifyOtp = async (req, res) => {
  let userInfo = req.cookies.userInfo;

  if (!userInfo) {
    res.status(404).json({ message: "Session Timeout!!!" });
    return;
  }
  userInfo = JSON.parse(userInfo);
  const id = decryptData(userInfo.id);

  const { userOtp } = req.body;
  const otp = await redisClient.get(id);
  if (!otp) {
    res.status(404).json({ message: "Session Timeout!!!" });
    return;
  }

  if (otp === userOtp) {
    res.status(200).json({ message: "OTP Verification Done!!" });
  } else {
    res.status(500).json({ message: "OTP NOT MATCH!!" });
  }
};

const resetPassword = async (req, res) => {
  let userInfo = req.cookies.userInfo;

  if (!userInfo) {
    res.status(404).json({ message: "Session Timeout!!!" });
  }
  userInfo = JSON.parse(userInfo);
  const id = decryptData(userInfo.id);
  const role = userInfo.role;

  let dbData = null;
  if (role == "user") {
    dbData = await User.findById(id);
    console.log(dbData);
  } else if (role == "owner") {
    dbData = await Owner.findById(id);
    console.log(dbData);
  } else {
    res.status(400).json({ message: "Invalid Role!!!" });
    return;
  }

  dbData.password = await hashPassword(req.body.password);
  const result = await dbData.save();

  if (!result) {
    res.status(500).json({ message: "Error While Updating Password" });
    return;
  }
  res.status(200).json({ message: "Password Reset sucessfully!!!" });
};

export { getOtp, verifyOtp, resetPassword };
