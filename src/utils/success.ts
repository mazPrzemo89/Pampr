import { Response } from "express";

/**
 * Standardized success response wrapper
 * Automatically sets status code and wraps payload in consistent shape
 */
export function sendSuccess<T = unknown>(
  res: Response,
  data: T,
  statusCode: number = 200,
) {
  return res.status(statusCode).json(data);
}

/**
 * 200 OK - Standard successful GET / retrieve
 */
export function ok<T>(res: Response, data: T) {
  return sendSuccess(res, data);
}

/**
 * 201 Created - Resource successfully created (POST)
 */
export function created<T>(res: Response, data: T) {
  return sendSuccess(res, data, 201);
}

/**
 * 204 No Content - Successful operation with no response body (DELETE, some PUTs)
 */
export function noContent(res: Response) {
  return res.status(204);
}

/**
 * 202 Accepted - Request accepted for processing (async operations)
 */
export function accepted<T>(res: Response, data: T) {
  return sendSuccess(res, data);
}
