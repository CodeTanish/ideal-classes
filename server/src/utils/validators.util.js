// Validation helper functions

export function validateEmail(email) {
  const emailRegex = /^\S+@\S+\.\S+$/;
  return emailRegex.test(email);
}

export function validatePassword(password) {
  if (!password || password.length < 8) {
    return { valid: false, msg: "Password must be at least 8 characters" };
  }

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);

  if (!hasUpperCase || !hasLowerCase || !hasNumber) {
    return {
      valid: false,
      msg: "Password must contain uppercase, lowercase, and number",
    };
  }

  return { valid: true };
}

export function validateMongoId(id) {
  return /^[0-9a-fA-F]{24}$/.test(id);
}

export function validateRole(role) {
  const validRoles = ["USER", "EMPLOYEE", "MODERATOR", "EDITOR", "ADMIN"];
  return validRoles.includes(role);
}

export function validateStatus(status, validStatuses) {
  return validStatuses.includes(status);
}

export function isString(value) {
  return typeof value === "string";
}

export function isArray(value) {
  return Array.isArray(value);
}

export function isEmpty(value) {
  return !value || value.trim().length === 0;
}

// Signup validation
export function validateSignupData(data) {
  const errors = [];

  if (!data.firstName || isEmpty(data.firstName)) {
    errors.push({ field: "firstName", msg: "First name is required" });
  } else if (data.firstName.trim().length < 2) {
    errors.push({ field: "firstName", msg: "First name must be at least 2 characters" });
  }

  if (!data.email || isEmpty(data.email)) {
    errors.push({ field: "email", msg: "Email is required" });
  } else if (!validateEmail(data.email)) {
    errors.push({ field: "email", msg: "Invalid email format" });
  }

  if (!data.password) {
    errors.push({ field: "password", msg: "Password is required" });
  } else {
    const passwordCheck = validatePassword(data.password);
    if (!passwordCheck.valid) {
      errors.push({ field: "password", msg: passwordCheck.msg });
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Login validation
export function validateLoginData(data) {
  const errors = [];

  if (!data.email || isEmpty(data.email)) {
    errors.push({ field: "email", msg: "Email is required" });
  } else if (!validateEmail(data.email)) {
    errors.push({ field: "email", msg: "Invalid email format" });
  }

  if (!data.password || isEmpty(data.password)) {
    errors.push({ field: "password", msg: "Password is required" });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Blog validation
export function validateBlogData(data, isUpdate = false) {
  const errors = [];

  if (!isUpdate || data.title !== undefined) {
    if (!data.title || isEmpty(data.title)) {
      errors.push({ field: "title", msg: "Title is required" });
    } else if (data.title.trim().length < 5) {
      errors.push({ field: "title", msg: "Title must be at least 5 characters" });
    } else if (data.title.length > 200) {
      errors.push({ field: "title", msg: "Title must not exceed 200 characters" });
    }
  }

  if (!isUpdate || data.content !== undefined) {
    if (!data.content || isEmpty(data.content)) {
      errors.push({ field: "content", msg: "Content is required" });
    } else if (data.content.trim().length < 10) {
      errors.push({ field: "content", msg: "Content must be at least 10 characters" });
    }
  }

  if (data.status && !validateStatus(data.status, ["DRAFT", "PUBLISHED", "ARCHIVED"])) {
    errors.push({ field: "status", msg: "Invalid status" });
  }

  if (data.tags && !isArray(data.tags)) {
    errors.push({ field: "tags", msg: "Tags must be an array" });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Content validation
export function validateContentData(data, isUpdate = false) {
  const errors = [];

  if (!isUpdate || data.title !== undefined) {
    if (!data.title || isEmpty(data.title)) {
      errors.push({ field: "title", msg: "Title is required" });
    } else if (data.title.trim().length < 3) {
      errors.push({ field: "title", msg: "Title must be at least 3 characters" });
    }
  }

  if (!isUpdate || data.body !== undefined) {
    if (!data.body || isEmpty(data.body)) {
      errors.push({ field: "body", msg: "Body is required" });
    }
  }

  if (data.type && !validateStatus(data.type, ["ARTICLE", "PAGE", "TUTORIAL", "GUIDE"])) {
    errors.push({ field: "type", msg: "Invalid type" });
  }

  if (data.status && !validateStatus(data.status, ["DRAFT", "PUBLISHED", "ARCHIVED"])) {
    errors.push({ field: "status", msg: "Invalid status" });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Request validation
export function validateRequestData(data) {
  const errors = [];

  if (!data.type || !["UPDATE", "DELETE"].includes(data.type)) {
    errors.push({ field: "type", msg: "Type must be UPDATE or DELETE" });
  }

  if (!data.resourceType || !["BLOG", "COURSE"].includes(data.resourceType)) {
    errors.push({ field: "resourceType", msg: "Resource type must be BLOG or COURSE" });
  }

  if (!data.resourceId || !validateMongoId(data.resourceId)) {
    errors.push({ field: "resourceId", msg: "Invalid resource ID" });
  }

  if (!data.reason || isEmpty(data.reason)) {
    errors.push({ field: "reason", msg: "Reason is required" });
  } else if (data.reason.trim().length < 10) {
    errors.push({ field: "reason", msg: "Reason must be at least 10 characters" });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Review request validation
export function validateReviewData(data) {
  const errors = [];

  if (!data.status || !["APPROVED", "REJECTED"].includes(data.status)) {
    errors.push({ field: "status", msg: "Status must be APPROVED or REJECTED" });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Update role validation
export function validateRoleUpdate(data) {
  const errors = [];

  if (!data.role || !validateRole(data.role)) {
    errors.push({
      field: "role",
      msg: "Role must be USER, EMPLOYEE, MODERATOR, EDITOR, or ADMIN",
    });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Course validation
export function validateCourseData(data, isUpdate = false) {
  const errors = [];

  // Title validation
  if (!isUpdate || data.title !== undefined) {
    if (!data.title || isEmpty(data.title)) {
      errors.push({ field: "title", msg: "Title is required" });
    } else if (data.title.trim().length < 3) {
      errors.push({ field: "title", msg: "Title must be at least 3 characters" });
    } else if (data.title.length > 150) {
      errors.push({ field: "title", msg: "Title must not exceed 150 characters" });
    }
  }

  // Description validation
  if (!isUpdate || data.description !== undefined) {
    if (!data.description || isEmpty(data.description)) {
      errors.push({ field: "description", msg: "Description is required" });
    } else if (data.description.trim().length < 10) {
      errors.push({ field: "description", msg: "Description must be at least 10 characters" });
    } else if (data.description.length > 1000) {
      errors.push({ field: "description", msg: "Description must not exceed 1000 characters" });
    }
  }

  // Content validation
  if (!isUpdate || data.content !== undefined) {
    if (!data.content || isEmpty(data.content)) {
      errors.push({ field: "content", msg: "Content is required" });
    }
  }

  // Category validation
  if (data.category) {
    const validCategories = [
      "WEB_DEVELOPMENT",
      "MOBILE_DEVELOPMENT",
      "DATA_SCIENCE",
      "DEVOPS",
      "DESIGN",
      "OTHER",
    ];
    if (!validCategories.includes(data.category)) {
      errors.push({ field: "category", msg: "Invalid category" });
    }
  }

  // Level validation
  if (data.level) {
    const validLevels = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];
    if (!validLevels.includes(data.level)) {
      errors.push({ field: "level", msg: "Invalid level" });
    }
  }

  // Status validation
  if (data.status && !validateStatus(data.status, ["DRAFT", "PUBLISHED", "ARCHIVED"])) {
    errors.push({ field: "status", msg: "Invalid status" });
  }

  // Duration validation
  if (data.duration !== undefined) {
    if (typeof data.duration !== "number" || data.duration < 0) {
      errors.push({ field: "duration", msg: "Duration must be a positive number" });
    }
  }

  // Price validation
  if (data.price !== undefined) {
    if (typeof data.price !== "number" || data.price < 0) {
      errors.push({ field: "price", msg: "Price must be a positive number" });
    }
  }

  // Tags validation
  if (data.tags && !isArray(data.tags)) {
    errors.push({ field: "tags", msg: "Tags must be an array" });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}