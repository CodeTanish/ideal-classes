import Course from "../models/course.model.js";

export async function createCourse(courseData, authorId) {
  return await Course.create({
    ...courseData,
    author: authorId,
  });
}

export async function getAllCourses(filter = {}) {
  return await Course.find(filter)
    .populate("author", "fullName email role")
    .sort({ createdAt: -1 });
}

export async function getCourseById(id) {
  return await Course.findById(id).populate("author", "fullName email role");
}

export async function getCoursesByAuthor(authorId) {
  return await Course.find({ author: authorId })
    .populate("author", "fullName email role")
    .sort({ createdAt: -1 });
}

export async function getCoursesByCategory(category) {
  return await Course.find({ category, status: "PUBLISHED" })
    .populate("author", "fullName email role")
    .sort({ createdAt: -1 });
}

export async function searchCourses(searchTerm) {
  return await Course.find({
    $text: { $search: searchTerm },
    status: "PUBLISHED",
  })
    .populate("author", "fullName email role")
    .sort({ score: { $meta: "textScore" } });
}

export async function updateCourse(id, updateData, userId, isOwnershipRequired) {
  const course = await Course.findById(id);

  if (!course) {
    throw new Error("COURSE_NOT_FOUND");
  }

  // Check ownership if required
  if (isOwnershipRequired && course.author.toString() !== userId) {
    throw new Error("NOT_OWNER");
  }

  Object.assign(course, updateData);
  await course.save();

  return course;
}

export async function deleteCourse(id, userId, isOwnershipRequired) {
  const course = await Course.findById(id);

  if (!course) {
    throw new Error("COURSE_NOT_FOUND");
  }

  // Check ownership if required
  if (isOwnershipRequired && course.author.toString() !== userId) {
    throw new Error("NOT_OWNER");
  }

  await course.deleteOne();
  return course;
}

export async function enrollInCourse(courseId) {
  const course = await Course.findByIdAndUpdate(
    courseId,
    { $inc: { enrollmentCount: 1 } },
    { new: true }
  );

  if (!course) {
    throw new Error("COURSE_NOT_FOUND");
  }

  return course;
}