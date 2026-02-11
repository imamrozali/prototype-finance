import type { TypedResponse } from "@core/types/http";
import type { HealthResponse } from "@core/types/http";

import "@core/docs/health";
import { ResponseHandler } from "./core/http/response";

export const healthCheck = (_: Request, res: TypedResponse<HealthResponse>) => {
  return ResponseHandler.ok(res, {
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
};
