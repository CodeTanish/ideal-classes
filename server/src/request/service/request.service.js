import Request from "../model/request.model.js";
import Blog from "../../blog/model/blog.model.js";
import Courses from "../../courses/model/courses.model.js";

export async function createRequest(requestData, userId) {
  const Model = requestData.resourceType === "BLOG" ? Blog : Courses;
  const resource = await Model.findById(requestData.resourceId);

  if (!resource) {
    throw new Error("RESOURCE_NOT_FOUND");
  }

  return await Request.create({
    ...requestData,
    requestedBy: userId,
  });
}

export async function getAllRequests(filter = {}) {
  return await Request.find(filter)
    .populate("requestedBy", "fullName email role")
    .populate("reviewedBy", "fullName email")
    .sort({ createdAt: -1 });
}

export async function reviewRequest(requestId, reviewData, reviewerId) {
  const request = await Request.findById(requestId);

  if (!request) {
    throw new Error("REQUEST_NOT_FOUND");
  }

  if (request.status !== "PENDING") {
    throw new Error("REQUEST_ALREADY_REVIEWED");
  }

  request.status = reviewData.status;
  request.reviewedBy = reviewerId;
  request.reviewedAt = new Date();
  request.reviewNote = reviewData.reviewNote;

  await request.save();

  if (reviewData.status === "APPROVED") {
    const Model = request.resourceType === "BLOG" ? Blog : Courses;

    if (request.type === "DELETE") {
      await Model.findByIdAndDelete(request.resourceId);
    } else if (request.type === "UPDATE" && request.proposedChanges) {
      await Model.findByIdAndUpdate(request.resourceId, request.proposedChanges);
    }
  }

  return request;
}