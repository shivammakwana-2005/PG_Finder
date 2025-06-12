import { hashPassword, compareHash, getToken } from "../auth/index.js";

import { User } from "../model/index.js";

const userLogin = async (req, res) => {
  const data = req.body;
  const { password, email } = data;

  const result = await User.findOne({ email: email });
  if (result) {
    const dbPass = result.password;
    if (await compareHash(password, dbPass)) {
      const token = getToken(result, "user");
      res.cookie("token", token, {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      res.status(200).json({
        message: "Cookie Sent Sucessfully",
        data: {
          id: result._id,
          email: result.email,
          type: "user",
        },
      });
    } else {
      res.status(401).json({ message: "Password not Match" });
    }
  } else {
    res
      .status(404)
      .json({ message: "User Not Found.Please Create Account First" });
  }
};

const userSignup = async (req, res) => {
  const data = req.body;
  const { email, password } = data;

  // checking for email already exist
  const user = await User.findOne({ email: email });
  if (user) {
    res.status(400).json({ message: "Email Already Exist" });
    return;
  }

  data.password = await hashPassword(password);
  const newUser = new User(data);
  const result = await newUser.save();
  if (!result) {
    res.status(500).json({ message: "User Registration Failed" });
    return;
  }

  // login after signup
  const token = getToken(result, "user");
  res.cookie("token", token, {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
  });

  res.status(200).json({
    message: "User Registred Suceesfully",
    data: {
      id: result._id,
      email: result.email,
      type: "user"
    },
  });
};

const userDelete = async (req, res) => {
  const userId = req.params.userId;
  // then delete user
  const user = await User.findByIdAndDelete(userId);
  console.log(user);
  if (!user) {
    res.status(500).json({ message: "Deletion Failed!!" });
    return;
  }
  res.status(200).json({ message: "Deletion Sucessful", data: user });
};

export { userLogin, userSignup, userDelete };
