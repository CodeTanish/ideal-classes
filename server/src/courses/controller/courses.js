import {
  createCourse,
  getAllCourses,
  getCourseById,
  getCoursesByAuthor,
  getCoursesByCategory,
  searchCourses,
  updateCourse,
  deleteCourse,
  enrollInCourse,
} from "../services/course.service.js";
import { validateCourseData } from "../utils/validators.util.js";

// Create new course
export async function createCourseController(req, res) {
  try {
    // Manual validation
    const validation = validateCourseData(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: "Validation failed",
        errors: validation.errors,
      });
    }

    const course = await createCourse(req.body, req.user.userId);

    res.status(201).json({
      success: true,
      msg: "Course created successfully",
      data: course,
    });
  } catch (error) {
    console.error("Create course error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

// Get all courses
export async function getAllCoursesController(req, res) {
  try {
    const filter = {};

    // Filter by status if provided
    if (req.query.status) {
      filter.status = req.query.status;
    }

    // Filter by level if provided
    if (req.query.level) {
      filter.level = req.query.level;
    }

    const courses = await getAllCourses(filter);

    res.json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    console.error("Get courses error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

// Get single course by ID
export async function getCourseByIdController(req, res) {
  try {
    const course = await getCourseById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        msg: "Course not found",
      });
    }

    res.json({
      success: true,
      data: course,
    });
  } catch (error) {
    console.error("Get course error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

// Get courses by author
export async function getCoursesByAuthorController(req, res) {
  try {
    const courses = await getCoursesByAuthor(req.params.authorId);

    res.json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    console.error("Get courses by author error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

// Get courses by category
export async function getCoursesByCategoryController(req, res) {
  try {
    const courses = await getCoursesByCategory(req.params.category);

    res.json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    console.error("Get courses by category error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

// Search courses
export async function searchCoursesController(req, res) {
  try {
    const { q } = req.query;

    if (!q || q.trim().length === 0) {
      return res.status(400).json({
        success: false,
        msg: "Search query is required",
      });
    }

    const courses = await searchCourses(q);

    res.json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    console.error("Search courses error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

// Update course
export async function updateCourseController(req, res) {
  try {
    // Manual validation
    const validation = validateCourseData(req.body, true); // isUpdate = true
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: "Validation failed",
        errors: validation.errors,
      });
    }

    const course = await updateCourse(
      req.params.id,
      req.body,
      req.user.userId,
      req.ownershipRequired
    );

    res.json({
      success: true,
      msg: "Course updated successfully",
      data: course,
    });
  } catch (error) {
    if (error.message === "COURSE_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        msg: "Course not found",
      });
    }

    if (error.message === "NOT_OWNER") {
      return res.status(403).json({
        success: false,
        msg: "You can only update your own courses",
      });
    }

    console.error("Update course error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

// Delete course
export async function deleteCourseController(req, res) {
  try {
    await deleteCourse(req.params.id, req.user.userId, req.ownershipRequired);

    res.json({
      success: true,
      msg: "Course deleted successfully",
    });
  } catch (error) {
    if (error.message === "COURSE_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        msg: "Course not found",
      });
    }

    if (error.message === "NOT_OWNER") {
      return res.status(403).json({
        success: false,
        msg: "You can only delete your own courses",
      });
    }

    console.error("Delete course error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

// Enroll in course
export async function enrollInCourseController(req, res) {
  try {
    const course = await enrollInCourse(req.params.id);

    res.json({
      success: true,
      msg: "Successfully enrolled in course",
      data: course,
    });
  } catch (error) {
    if (error.message === "COURSE_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        msg: "Course not found",
      });
    }

    console.error("Enroll in course error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

// Get my courses (courses created by logged-in user)
export async function getMyCoursesController(req, res) {
  try {
    const courses = await getCoursesByAuthor(req.user.userId);

    res.json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    console.error("Get my courses error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}