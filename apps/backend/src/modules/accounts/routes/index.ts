import { Router } from "express";

import { validateRequest } from "@core/http/middleware/validateRequest";
import { asyncHandler } from "@core/http/middleware/asyncHandler";
import {
  CreateAccountSchema,
  UpdateAccountSchema,
  SearchAccountsSchema,
  GetTreeSchema,
  GetAccountByIdSchema,
  DeleteAccountSchema,
} from "../schemas";
import { AccountsController } from "../controllers";

import "../docs";

const router = Router();
const controller = new AccountsController();

router.get(
  "/",
  validateRequest(SearchAccountsSchema),
  asyncHandler(controller.getAll),
);

router.post(
  "/",
  validateRequest(CreateAccountSchema),
  asyncHandler(controller.create),
);

router.get(
  "/tree",
  validateRequest(GetTreeSchema),
  asyncHandler(controller.getTree),
);

router.get(
  "/parents",
  asyncHandler(controller.getParentAccounts),
);

router.get(
  "/:id",
  validateRequest(GetAccountByIdSchema),
  asyncHandler(controller.getById),
);

router.patch(
  "/:id",
  validateRequest(UpdateAccountSchema),
  asyncHandler(controller.update),
);

router.delete(
  "/:id",
  validateRequest(DeleteAccountSchema),
  asyncHandler(controller.delete),
);

export default router;
