import { Request, Response } from "express";
import type { ApiResponse, HealthResponse } from "./api";

export type TypedRequest<
  P = unknown,
  ReqBody = unknown,
  ReqQuery = unknown,
> = Request<P, unknown, ReqBody, ReqQuery>;

export type TypedResponse<T> = Response<ApiResponse<T>>;
export type { ApiResponse, HealthResponse };
