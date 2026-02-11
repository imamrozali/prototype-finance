/**
 * Accounts API - All account-related API endpoints
 */

import { apiClient } from "./client";
import {
  Account,
  AccountWithChildren,
  AccountWithBalance,
  CreateAccountInput,
  UpdateAccountInput,
  AccountSearchParams,
} from "@/src/types/accounts";

const BASE_PATH = "/accounts";

// Get all accounts with optional filtering
export async function getAccounts(
  params?: AccountSearchParams
): Promise<Account[]> {
  return apiClient.get<Account[]>(BASE_PATH, params);
}

// Get account tree structure (hierarchical)
export async function getAccountTree(
  params?: AccountSearchParams
): Promise<AccountWithChildren[]> {
  return apiClient.get<AccountWithChildren[]>(`${BASE_PATH}/tree`, params);
}

// Get all parent accounts (for dropdown selection)
export async function getParentAccounts(): Promise<Account[]> {
  return apiClient.get<Account[]>(`${BASE_PATH}/parents`);
}

// Get single account by ID
export async function getAccountById(id: number): Promise<AccountWithBalance> {
  return apiClient.get<AccountWithBalance>(`${BASE_PATH}/${id}`);
}

// Create new account
export async function createAccount(
  data: CreateAccountInput
): Promise<Account> {
  return apiClient.post<Account>(BASE_PATH, data);
}

// Update existing account
export async function updateAccount(
  id: number,
  data: UpdateAccountInput
): Promise<Account> {
  return apiClient.patch<Account>(`${BASE_PATH}/${id}`, data);
}

// Delete account
export async function deleteAccount(id: number): Promise<void> {
  return apiClient.delete<void>(`${BASE_PATH}/${id}`);
}

// Export all functions as accountsApi object
export const accountsApi = {
  getAccounts,
  getAccountTree,
  getParentAccounts,
  getAccountById,
  createAccount,
  updateAccount,
  deleteAccount,
};

export default accountsApi;
