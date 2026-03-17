import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import {
  sendError,
  badRequest,
  notFound as sendNotFound,
  conflict,
  serverError,
} from "@/utils/error.js";
import logger from "@/logger.js";

// Throw this from anywhere to produce a specific HTTP response
export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "AppError";
  }
}

// Narrow PGlite/postgres errors which carry a SQLSTATE code
interface PgError extends Error {
  code?: string;
  detail?: string;
}

function isPgError(err: unknown): err is PgError {
  return err instanceof Error && "code" in err;
}

export function notFound(_req: Request, res: Response): void {
  sendNotFound(res);
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  logger.error(err);
  if (err instanceof AppError) {
    sendError(res, err.statusCode, err.message, err.details);
    return;
  }

  if (err instanceof ZodError) {
    badRequest(res, "Validation failed", err.issues);
    return;
  }

  if (isPgError(err)) {
    switch (err.code) {
      case "23505": // unique_violation
        conflict(res, "Resource already exists");
        return;
      case "23503": // foreign_key_violation
        badRequest(res, "Referenced resource does not exist");
        return;
      case "23514": // check_violation
        badRequest(res, "Value violates a constraint");
        return;
    }
  }

  if (process.env.NODE_ENV !== "production" && err instanceof Error) {
    serverError(res, err.message, { stack: err.stack });
    return;
  }

  serverError(res);
}
