const courseControllers = require("../controllers/course-controllers");

const express = require("express");

const router = express.Router();


router
    .route("/")
    .get(courseControllers.getAllCourses)
    .post(courseControllers.createCourses);


router
    .route("/:id")
    .get(courseControllers.getById)
    .patch(courseControllers.updateCourses)
    .delete(courseControllers.deleteCourses);


module.exports = router;
