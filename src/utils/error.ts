import { Response } from "express";

/**
 * Standardized error response wrapper
 */
export function sendError(
  res: Response,
  statusCode: number,
  message: string,
  details: unknown = null,
) {
  return res.status(statusCode).json({
    success: false,
    status: statusCode,
    message,
    ...(details ? { details } : {}),
  });
}

/**
 * 400 Bad Request - Client error (validation, malformed request)
 */
export function badRequest(
  res: Response,
  message = "Bad Request",
  details?: unknown,
) {
  return sendError(res, 400, message, details);
}

/**
 * 401 Unauthorized - Authentication required / invalid credentials
 */
export function unauthorized(res: Response, message = "Unauthorized") {
  return sendError(res, 401, message);
}

/**
 * 403 Forbidden - Authenticated but no permission
 */
export function forbidden(res: Response, message = "Forbidden") {
  return sendError(res, 403, message);
}

/**
 * 404 Not Found - Resource does not exist
 */
export function notFound(res: Response, message = "Resource not found") {
  return sendError(res, 404, message);
}

/**
 * 409 Conflict - Resource conflict (duplicate, state violation)
 */
export function conflict(
  res: Response,
  message = "Conflict",
  details?: unknown,
) {
  return sendError(res, 409, message, details);
}

/**
 * 422 Unprocessable Entity - Semantic validation errors
 */
export function unprocessable(
  res: Response,
  message = "Unprocessable Entity",
  details?: unknown,
) {
  return sendError(res, 422, message, details);
}

/**
 * 500 Internal Server Error - Generic server failure
 */
export function serverError(
  res: Response,
  message = "Internal Server Error",
  details?: unknown,
) {
  return sendError(res, 500, message, details);
}
