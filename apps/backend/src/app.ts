import express, { Application } from "express";
import { applyMiddlewares } from "@core/http/middleware";
import router from "@/routes";
import { errorHandler } from "@core/http/middleware/errorHandler";
import swaggerRoutes from "@core/http/swaggerRoutes";

const app: Application = express();

applyMiddlewares(app);

app.use("/docs", swaggerRoutes);
app.use("/api", router);

app.use(errorHandler);

export default app;
