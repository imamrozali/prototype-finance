import express, { Application } from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import { getEnv } from "@config/env";
import { getHttpLogger } from "@core/http/middleware/httpLogger";

export const applyMiddlewares = (app: Application) => {
  const env = getEnv();

  app.use(
    helmet({
      contentSecurityPolicy: env.NODE_ENV === "production" ? undefined : false,
    }),
  );

  app.use(
    cors({
      origin: env.NODE_ENV === "production" ? env.CORS_ORIGIN : "*",
      credentials: true,
    }),
  );

  app.use(compression());
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));

  app.use(getHttpLogger());
};
