import { Router } from "express";

import { healthCheck } from "./health";

import accountsRouter from "@modules/accounts/routes";

const router = Router();

router.get("/health", healthCheck);

router.use("/accounts", accountsRouter);

export default router;
