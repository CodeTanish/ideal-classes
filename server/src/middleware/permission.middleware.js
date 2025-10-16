export const PERMISSIONS = {
  USER_READ_ALL: "user:read:all",
  USER_UPDATE_ROLE: "user:update:role",
  USER_DELETE: "user:delete",

  BLOG_READ: "blog:read",
  BLOG_CREATE: "blog:create",
  BLOG_UPDATE_OWN: "blog:update:own",
  BLOG_UPDATE_ALL: "blog:update:all",
  BLOG_DELETE_OWN: "blog:delete:own",
  BLOG_DELETE_ALL: "blog:delete:all",

  COURSES_READ: "courses:read",
  COURSES_CREATE: "courses:create",
  COURSES_UPDATE_OWN: "courses:update:own",
  COURSES_UPDATE_ALL: "courses:update:all",
  COURSES_DELETE_OWN: "courses:delete:own",
  COURSES_DELETE_ALL: "courses:delete:all",

  REQUEST_CREATE: "request:create",
  REQUEST_REVIEW: "request:review",
};

const ROLE_PERMISSIONS = {
  USER: [
    PERMISSIONS.BLOG_READ,
    PERMISSIONS.BLOG_CREATE,
    PERMISSIONS.BLOG_UPDATE_OWN,
    PERMISSIONS.BLOG_DELETE_OWN,
    PERMISSIONS.COURSES_READ,
  ],

  EMPLOYEE: [
    PERMISSIONS.BLOG_READ,
    PERMISSIONS.BLOG_CREATE,
    PERMISSIONS.COURSES_READ,
    PERMISSIONS.COURSES_CREATE,
    PERMISSIONS.REQUEST_CREATE,
  ],

  MODERATOR: [
    PERMISSIONS.BLOG_READ,
    PERMISSIONS.BLOG_CREATE,
    PERMISSIONS.BLOG_UPDATE_ALL,
    PERMISSIONS.COURSES_READ,
    PERMISSIONS.COURSES_CREATE,
    PERMISSIONS.COURSES_UPDATE_ALL,
    PERMISSIONS.REQUEST_REVIEW,
  ],

  EDITOR: [
    PERMISSIONS.BLOG_READ,
    PERMISSIONS.BLOG_CREATE,
    PERMISSIONS.BLOG_UPDATE_ALL,
    PERMISSIONS.BLOG_DELETE_ALL,
    PERMISSIONS.COURSES_READ,
    PERMISSIONS.COURSES_CREATE,
    PERMISSIONS.COURSES_UPDATE_ALL,
    PERMISSIONS.COURSES_DELETE_ALL,
  ],

  ADMIN: [...Object.values(PERMISSIONS)],
};

export function hasPermission(role, permission) {
  return ROLE_PERMISSIONS[role]?.includes(permission) || false;
}

export const requirePermission = (permission) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        msg: "Authentication required.",
      });
    }

    if (!hasPermission(req.user.role, permission)) {
      return res.status(403).json({
        success: false,
        msg: "Insufficient permissions.",
      });
    }

    next();
  };
};

export const canModifyResource = (ownPermission, allPermission) => {
  return async (req, res, next) => {
    const userId = req.user.userId;
    const role = req.user.role;

    if (hasPermission(role, allPermission)) {
      return next();
    }

    if (hasPermission(role, ownPermission)) {
      req.ownershipRequired = true;
      return next();
    }

    return res.status(403).json({
      success: false,
      msg: "Insufficient permissions.",
    });
  };
};