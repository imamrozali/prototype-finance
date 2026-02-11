import { z } from "zod";
import { AccountTypeValues } from "@/domain/types/account";

//  Base Schemas (reusable)
const CreateAccountBodySchema = z.object({
  code: z.string().min(1).max(20),
  name: z.string().min(1).max(255),
  type: z.enum(AccountTypeValues),
  parentId: z.number().optional(),
  level: z.number().default(0),
  isSystem: z.boolean().default(false),
  isControl: z.boolean().default(false),
  isActive: z.boolean().default(true),
  balance: z.number().default(0),
});

const UpdateAccountBodySchema = z.object({
  name: z.string().min(1).max(255).optional(),
  parentId: z.number().optional(),
  isControl: z.boolean().optional(),
  isActive: z.boolean().optional(),
  level: z.number().optional(),
});

const SearchAccountsQuerySchema = z.object({
  search: z.string().optional(),
  type: z.enum(AccountTypeValues).optional(),
  isSystem: z.coerce.boolean().optional(),
  isActive: z.coerce.boolean().optional(),
  parentId: z.coerce.number().optional(),
  includeBalance: z.coerce.boolean().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

const AccountIdParamSchema = z.object({
  id: z.string().regex(/^\d+$/, "ID must be numeric"),
});

// Balance operation schemas (exported for potential validation use)
export const CreateBalanceBodySchema = z.object({
  balanceDate: z.string(),
  amount: z.number().min(0),
});

export const UpdateBalanceBodySchema = z.object({
  balanceDate: z.string().optional(),
  amount: z.number().min(0).optional(),
});

//  Request Validation Schemas
export {
  CreateAccountBodySchema,
  UpdateAccountBodySchema,
  SearchAccountsQuerySchema,
  AccountIdParamSchema,
};

export const CreateAccountSchema = z.object({
  body: CreateAccountBodySchema,
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

export const UpdateAccountSchema = z.object({
  body: UpdateAccountBodySchema,
  query: z.object({}).optional(),
  params: AccountIdParamSchema,
});

export const SearchAccountsSchema = z.object({
  body: z.object({}).optional(),
  query: SearchAccountsQuerySchema,
  params: z.object({}).optional(),
});

export const GetTreeSchema = z.object({
  body: z.object({}).optional(),
  query: SearchAccountsQuerySchema,
  params: z.object({}).optional(),
});

export const GetAccountByIdSchema = z.object({
  body: z.object({}).optional(),
  query: z.object({}).optional(),
  params: AccountIdParamSchema,
});

export const DeleteAccountSchema = z.object({
  body: z.object({}).optional(),
  query: z.object({}).optional(),
  params: AccountIdParamSchema,
});

// Type Exports
export type CreateAccountInput = z.infer<typeof CreateAccountBodySchema>;
export type UpdateAccountInput = z.infer<typeof UpdateAccountBodySchema>;
export type SearchAccountsInput = z.infer<typeof SearchAccountsQuerySchema>;
export type AccountIdParam = z.infer<typeof AccountIdParamSchema>;
export type CreateBalanceInput = z.infer<typeof CreateBalanceBodySchema>;
export type UpdateBalanceInput = z.infer<typeof UpdateBalanceBodySchema>;
