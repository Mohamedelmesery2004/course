const mogoose = require("mongoose");
const validator = require("validator");

const userRoles = require("../Utils/userRoles");
const userSchema = new mogoose.Schema({
  firstname: {
    type: String,
    required: true,
  },
  lastname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: [validator.isEmail, "Please enter a valid email address"],
  },
  password: {
    type: String,
    required: true,
  },
  token: {
    type: String,
  },
  roles: {
    type: String,
    default: userRoles.User,
    enum: [
      userRoles.Admin,
      userRoles.User,
      userRoles.Instructor,
      userRoles.Manger,
    ],
  },
  avatar: {
    type: String,
    default: "./uploads/Profile.png",
  },
});

const users = mogoose.model("User", userSchema);
module.exports = users;
