import pino from "pino";
import pinoHttp from "pino-http";
import { LogLevel } from "@core/types/logLevel";
import { getEnv } from "@config/env";

let loggerInstance: pino.Logger | null = null;
let httpLoggerInstance: ReturnType<typeof pinoHttp> | null = null;

export const getLogger = () => {
  if (loggerInstance) return loggerInstance;

  const env = getEnv();

  loggerInstance = pino({
    level: env.NODE_ENV === "production" ? LogLevel.INFO : LogLevel.DEBUG,
    transport:
      env.NODE_ENV !== "production"
        ? { target: "pino-pretty", options: { colorize: true } }
        : undefined,
  });

  return loggerInstance;
};

export const getHttpLogger = () => {
  if (httpLoggerInstance) return httpLoggerInstance;

  httpLoggerInstance = pinoHttp({
    logger: getLogger(),
    serializers: {
      req: (req) => ({
        method: req.method,
        url: req.url,
        headers: req.headers,
      }),
      res: (res) => ({
        statusCode: res.statusCode,
      }),
    },
  });

  return httpLoggerInstance;
};
