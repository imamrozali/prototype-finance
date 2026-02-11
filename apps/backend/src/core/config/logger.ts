import pino from "pino";
import * as os from "os";
import { getEnv } from "./env";

let loggerInstance: pino.Logger | null = null;

export const getLogger = () => {
  if (loggerInstance) return loggerInstance;

  const env = getEnv();
  const isDevelopment = env.NODE_ENV === "development";

  loggerInstance = pino({
    level: env.LOG_LEVEL,
    transport: isDevelopment
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "HH:MM:ss Z",
            ignore: "pid,hostname",
          },
        }
      : undefined,
    formatters: {
      level: (label) => ({ level: label }),
    },
    serializers: {
      req: pino.stdSerializers.req,
      res: pino.stdSerializers.res,
      err: pino.stdSerializers.err,
    },
    base: {
      pid: process.pid,
      hostname: os.hostname(),
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  });

  return loggerInstance;
};
