import app from "@/app";
import { getEnv } from "@config/env";

const env = getEnv();
const PORT = env.PORT || 4000;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on("error", (error: NodeJS.ErrnoException) => {
  console.error("Failed to start server:");
  console.error(error.message);
  process.exit(1);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  server.close(() => {
    process.exit(0);
  });
});
