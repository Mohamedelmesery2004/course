const asyncWrapper = require("../middleWares/asyncWrapper.js");
const users = require("../Models/userModel.js");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const jwtGenerate = require("../Utils/generateJWT.js");
const errors = require("../Utils/ErrorHandle.js");

require("dotenv").config();

const getUsers = asyncWrapper(async (req, res) => {
  console.log(req.headers);
  const { limit = 10, page = 1 } = req.query;
  const skip = (page - 1) * limit;

  const allUsers = await users
    .find({}, { __v: 0, password: 0 })
    .limit(parseInt(limit))
    .skip(parseInt(skip));
  res.status(200).json({ status: "success", data: { allUsers } });
});

const registerUser = asyncWrapper(async (req, res, next) => {
  const { firstname, lastname, email, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const existingUser = await users.findOne({ email });
  if (existingUser) {
    return next(new errors("Email already in use", 409));
  }

  const newUser = new users({
    firstname,
    lastname,
    email,
    password: hashedPassword,
    roles: role,
  });

  const token = jwt.sign(
    { id: newUser._id, email: newUser.email, role: newUser.roles },
    process.env.Secret_Key,
    { expiresIn: "10m" }
  );

  await newUser.save();

  res.status(201).json({ status: "success", data: { token } });
});

const loginUser = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new errors("Email and password are required", 400));
  }

  const user = await users.findOne({ email });
  if (!user) {
    return next(new errors("Invalid email or password", 401));
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return next(new errors("Invalid email or password", 401));
  }

  const token = await jwtGenerate({
    id: user._id,
    email: user.email,
    role: user.roles,
  });

  res.status(200).json({ status: "success", data: { token } });
});

module.exports = {
  getUsers,
  registerUser,
  loginUser,
};
