import { Request, Response, NextFunction } from "express";
import { randomUUID } from "crypto";
import logger from "@/logger.js";

export function loggerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const requestId = randomUUID();
  const { method, path } = req;
  const startedAt = Date.now();

  req.requestId = requestId;

  res.on("finish", () => {
    const duration = Date.now() - startedAt;
    const logData = { requestId, method, path, status: res.statusCode, durationMs: duration };

    if (res.statusCode >= 500) {
      logger.error(logData);
    } else if (res.statusCode >= 400) {
      logger.warn(logData);
    } else {
      logger.info(logData);
    }
  });

  next();
}
