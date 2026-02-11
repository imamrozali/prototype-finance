import type { Request, Response, NextFunction } from "express";

export function asyncHandler<
  P = unknown,
  ResBody = unknown,
  ReqBody = unknown,
  ReqQuery = unknown,
>(
  fn: (
    req: Request<P, ResBody, ReqBody, ReqQuery>,
    res: Response<ResBody>,
    next?: NextFunction,
  ) => Promise<unknown>,
) {
  return (req: Request, res: Response, next?: NextFunction) => {
    Promise.resolve(fn(req as Request<P, ResBody, ReqBody, ReqQuery>, res as Response<ResBody>, next)).catch(next);
  };
}
