import express from "express";
import {
  createCourseController,
  getAllCoursesController,
  getCourseByIdController,
  getCoursesByAuthorController,
  getCoursesByCategoryController,
  searchCoursesController,
  updateCourseController,
  deleteCourseController,
  enrollInCourseController,
  getMyCoursesController,
} from "../controllers/course.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import {
  requirePermission,
  canModifyResource,
  PERMISSIONS,
} from "../middlewares/permission.middleware.js";

const router = express.Router();

// Public routes (anyone can view published courses)
router.get("/", getAllCoursesController);
router.get("/search", searchCoursesController);
router.get("/category/:category", getCoursesByCategoryController);
router.get("/author/:authorId", getCoursesByAuthorController);
router.get("/:id", getCourseByIdController);

// Protected routes (require authentication)
router.use(requireAuth);

// Get my courses
router.get("/me/courses", getMyCoursesController);

// Create course
router.post("/", requirePermission(PERMISSIONS.COURSE_CREATE), createCourseController);

// Enroll in course
router.post("/:id/enroll", enrollInCourseController);

// Update course (own or all based on role)
router.patch(
  "/:id",
  canModifyResource(PERMISSIONS.COURSE_UPDATE_OWN, PERMISSIONS.COURSE_UPDATE_ALL),
  updateCourseController
);

// Delete course (own or all based on role)
router.delete(
  "/:id",
  canModifyResource(PERMISSIONS.COURSE_DELETE_OWN, PERMISSIONS.COURSE_DELETE_ALL),
  deleteCourseController
);

export default router;