const Course = require("../Models/courseModel.js");
const { validationResult } = require("express-validator");
const HTTPStatus = require("../Utils/HTTPStatus.js");
const express = require("express");
const app = express();
const asyncWrapper = require("../middleWares/asyncWrapper.js");
const errors = require("../Utils/ErrorHandle.js");


const getCourses = asyncWrapper(async (req, res) => {
  const query = req.query;
  //pagination
  const limit = query.limit;
  const page = query.page;
  const skip = (page - 1) * limit;

  const allCourse = await Course.find({}, { __v: 0 }).limit(limit).skip(skip);
  res.status(200).json({ status: HTTPStatus.SUCCESS, data: { allCourse } });
});

const getCourse = asyncWrapper(async (req, res, next) => {
  const courseID = req.params.courseID;
  const course = await Course.findById(courseID);
  if (!course) {
    return next(new errors("Course not found", HTTPStatus.NOT_FOUND));
  }
  return res.status(200).json({ status: HTTPStatus.SUCCESS, data: { course } });
});

const addCourse = asyncWrapper(async (req, res, next) => {
  const validateError = validationResult(req);
  if (!validateError.isEmpty()) {
    return next(
      new errors(
        "Validation failed",
        HTTPStatus.BAD_REQUEST,
        validateError.array()
      )
    );
  }

  const { title, price } = req.body;
  const newCourse = new Course({ title, price });
  await newCourse.save();
  res
    .status(201)
    .json({ status: HTTPStatus.SUCCESS, data: { course: newCourse } });
});
const updateCourse = asyncWrapper(async (req, res, next) => {
  const courseID = req.params.courseID;
  const { title, price } = req.body;
  const updatedCourse = await Course.findByIdAndUpdate(
    courseID,
    { title, price },
    { new: true }
  );
  if (!updatedCourse) {
    return next(new errors("course not found", HTTPStatus.NOT_FOUND));
  }
  res
    .status(200)
    .json({ status: HTTPStatus.SUCCESS, data: { course: updatedCourse } });
});

const deleteCourse = asyncWrapper(async (req, res, next) => {
  const courseID = req.params.courseID;

  const deletedCourse = await Course.findByIdAndDelete(courseID);
  if (!deletedCourse) {
    return next(new errors("course not found", HTTPStatus.NOT_FOUND));
  }
  res.status(204).json({ status: HTTPStatus.SUCCESS, data: null });
});

module.exports = {
  getCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
