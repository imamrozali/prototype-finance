import { Request, Response, NextFunction } from "express";
import { ZodError, ZodObject, ZodRawShape } from "zod";
import { ValidationError } from "@core/errors/AppError";

interface ParsedRequest extends Request {
  parsedQuery?: Record<string, unknown>;
  parsedParams?: Record<string, unknown>;
}

export const validateRequest = (schema: ZodObject<ZodRawShape>) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsedData = schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      if (parsedData.body !== undefined) {
        req.body = parsedData.body;
      }

      if (parsedData.query !== undefined) {
        (req as ParsedRequest).parsedQuery = parsedData.query as Record<string, unknown>;
      }

      if (parsedData.params !== undefined) {
        (req as ParsedRequest).parsedParams = parsedData.params as Record<string, unknown>;
      }

      next();
    } catch (err) {
      if (err instanceof ZodError && err.issues.length > 0) {
        const firstError = err.issues[0];
        if (!firstError) {
          return next(new ValidationError("Invalid request data"));
        }

        const pathParts = firstError.path;
        const field =
          pathParts.length > 1
            ? pathParts.slice(1).join(".")
            : pathParts.join(".");

        const message = firstError.message || "Invalid request data";

        return next(new ValidationError(message, field || undefined));
      }

      next(err);
    }
  };
};
