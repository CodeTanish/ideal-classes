import { createRequest, getAllRequests, reviewRequest } from "../service/request.service.js";
import { validateRequestData, validateReviewData } from "../../utils/validators.util.js";

export async function createRequestController(req, res) {
  try {
    // Manual validation
    const validation = validateRequestData(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: "Validation failed",
        errors: validation.errors,
      });
    }

    const request = await createRequest(req.body, req.user.userId);

    res.status(201).json({
      success: true,
      msg: "Request created successfully",
      data: request,
    });
  } catch (error) {
    if (error.message === "RESOURCE_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        msg: "Resource not found",
      });
    }

    console.error("Create request error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

export async function getAllRequestsController(req, res) {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const requests = await getAllRequests(filter);

    res.json({
      success: true,
      data: requests,
    });
  } catch (error) {
    console.error("Get requests error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

export async function reviewRequestController(req, res) {
  try {
    // Manual validation
    const validation = validateReviewData(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: "Validation failed",
        errors: validation.errors,
      });
    }

    const request = await reviewRequest(req.params.id, req.body, req.user.userId);

    res.json({
      success: true,
      msg: "Request reviewed successfully",
      data: request,
    });
  } catch (error) {
    if (error.message === "REQUEST_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        msg: "Request not found",
      });
    }

    if (error.message === "REQUEST_ALREADY_REVIEWED") {
      return res.status(400).json({
        success: false,
        msg: "Request already reviewed",
      });
    }

    console.error("Review request error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}