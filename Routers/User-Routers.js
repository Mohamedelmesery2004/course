const express = require("express");
const router = express.Router();
const userController = require("../Controllers/userController.js");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const fileExtension = file.originalname.split(".").pop();
    const uniqueSuffix = `user${Date.now()}.${fileExtension}`;
    cb(null, uniqueSuffix);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
    cb(null, true);
  } else {
    cb(new Error("Only .jpeg and .png files are allowed"), false);
  }
};
const upload = multer({ storage: storage, fileFilter: fileFilter });

router.route("/").get(userController.getUsers);

router
  .route("/register")
  .post(upload.single("avatar"), userController.registerUser);
router.route("/login").post(userController.loginUser);

module.exports = router;
