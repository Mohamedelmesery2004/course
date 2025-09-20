const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const controls = require("../Controllers/courseController.js");
const tokenAuth = require("../middleWares/tokenAuth.js");
const toAllowed = require("../middleWares/toAllowed.js");
const userRoles = require("../Utils/userRoles.js");
router
  .route("/")
  .get(controls.getCourses)
  .post(
    tokenAuth,
    [
      body("title").notEmpty().withMessage("Title is required"),
      body("price").isNumeric().withMessage("Price must be a number"),
    ],
    controls.addCourse
  );

router
  .route("/:courseID")
  .get(controls.getCourse)
  .patch(tokenAuth, controls.updateCourse)
  .delete(tokenAuth,toAllowed(userRoles.Admin),controls.deleteCourse);

module.exports = router;