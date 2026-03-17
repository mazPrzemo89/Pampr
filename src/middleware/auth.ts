import { Request, Response, NextFunction } from "express";
import { AppError } from "@/middleware/error.js";

export type Role = "admin" | "staff" | "user";

export interface AuthContext {
  role: Role;
  id: string;
}

declare module "express-serve-static-core" {
  interface Request {
    auth?: AuthContext;
  }
}

function getHeaderValue(req: Request, key: string): string | undefined {
  const header = req.header?.(key);
  if (header) return header;
  const raw = req.headers[key.toLowerCase()];
  if (Array.isArray(raw)) return raw[0];
  return typeof raw === "string" ? raw : undefined;
}

export function requireRole(role: Role) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const roleHeader = getHeaderValue(req, "x-role")?.toLowerCase();
    console.log(roleHeader);
    if (!roleHeader || roleHeader !== role) {
      throw new AppError(401, "Unauthorized");
    }

    const idHeaderKey = `x-${role}-id`;
    const id = getHeaderValue(req, idHeaderKey);
    if (!id) {
      throw new AppError(401, `Missing ${idHeaderKey} header`);
    }

    req.auth = { role, id };
    next();
  };
}
