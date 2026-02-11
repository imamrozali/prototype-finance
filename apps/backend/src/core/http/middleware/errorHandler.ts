import { Request, Response, NextFunction } from "express";
import { ResponseHandler } from "@/core/http/response";
import { getLogger } from "@core/http/middleware/httpLogger";

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.headersSent) return next(err);

  const error = err as Error & {
    statusCode?: number;
    status?: number;
    code?: string;
  };
  const statusCode = error.statusCode || error.status || 500;
  const message = error.message || "Internal Server Error";

  getLogger().error({
    error: message,
    statusCode,
    url: req.originalUrl,
    method: req.method,
    stack: error.stack,
  });

  ResponseHandler.fail(res, message, undefined, statusCode);
};
