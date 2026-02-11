/**
 * Account Types - Strict TypeScript definitions matching backend
 * Maps to backend: apps/backend/src/domain/types/account.ts
 */

// Account Type Enum - Must match backend exactly
export enum AccountType {
  ASSET = "ASSET",
  LIABILITY = "LIABILITY",
  EQUITY = "EQUITY",
  REVENUE = "REVENUE",
  EXPENSE = "EXPENSE",
}

// Account Type Values array for validation
export const AccountTypeValues: AccountType[] = [
  AccountType.ASSET,
  AccountType.LIABILITY,
  AccountType.EQUITY,
  AccountType.REVENUE,
  AccountType.EXPENSE,
];

// Type guard for AccountType
export function isValidAccountType(type: string): type is AccountType {
  return AccountTypeValues.includes(type as AccountType);
}

// UI Display mapping for Account Types
export const AccountTypeLabels: Record<AccountType, string> = {
  [AccountType.ASSET]: "Aset",
  [AccountType.LIABILITY]: "Kewajiban",
  [AccountType.EQUITY]: "Ekuitas",
  [AccountType.REVENUE]: "Pendapatan",
  [AccountType.EXPENSE]: "Beban",
};

// Base Account interface - matches database schema
export interface Account {
  id: number;
  code: string;
  name: string;
  type: AccountType;
  parentId: number | null;
  level: number;
  isSystem: boolean;
  isControl: boolean;
  isActive: boolean;
  balance: number;
  createdAt: string;
  updatedAt: string;
}

// Account with children (for tree structure)
export interface AccountWithChildren extends Account {
  children: AccountWithChildren[];
}

// Account balance record
export interface AccountBalance {
  id: number;
  accountId: number;
  balanceDate: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
}

// Account with balance details
export interface AccountWithBalance extends Account {
  balances?: AccountBalance[];
  currentBalance?: number;
}

// Create Account DTO
export interface CreateAccountInput {
  code: string;
  name: string;
  type: AccountType;
  parentId?: number;
  level?: number;
  isSystem?: boolean;
  isControl?: boolean;
  isActive?: boolean;
  balance?: number;
}

// Update Account DTO
export interface UpdateAccountInput {
  name?: string;
  parentId?: number;
  isControl?: boolean;
  isActive?: boolean;
  level?: number;
}

// Search/Filter params
export interface AccountSearchParams {
  [key: string]: string | number | boolean | undefined;
  search?: string;
  type?: AccountType;
  isSystem?: boolean;
  isActive?: boolean;
  parentId?: number;
  includeBalance?: boolean;
  page?: number;
  limit?: number;
}

// Pagination metadata
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: PaginationMeta;
}

// API Error response
export interface ApiError {
  success: false;
  error: {
    message: string;
    code?: string;
    details?: unknown;
  };
}

// Form state for create/edit
export interface AccountFormData {
  code: string;
  name: string;
  parentId: string;
  type: AccountType;
  openingBalance: number;
}

// Default form values
export const defaultAccountFormData: AccountFormData = {
  code: "",
  name: "",
  parentId: "",
  type: AccountType.ASSET,
  openingBalance: 0,
};

// Helper to convert Account to FormData
export function accountToFormData(account: Account): AccountFormData {
  return {
    code: account.code,
    name: account.name,
    parentId: account.parentId?.toString() || "",
    type: account.type,
    openingBalance: account.balance || 0,
  };
}

// Helper to convert FormData to CreateAccountInput
export function formDataToCreateInput(
  formData: AccountFormData,
  parentAccount?: Account
): CreateAccountInput {
  return {
    code: formData.code,
    name: formData.name,
    type: parentAccount?.type || formData.type,
    parentId: formData.parentId ? parseInt(formData.parentId, 10) : undefined,
    level: parentAccount ? parentAccount.level + 1 : 0,
    balance: formData.openingBalance,
  };
}

// Helper to convert FormData to UpdateAccountInput
export function formDataToUpdateInput(
  formData: AccountFormData
): UpdateAccountInput {
  return {
    name: formData.name,
    parentId: formData.parentId ? parseInt(formData.parentId, 10) : undefined,
  };
}

// Account tree node for recursive rendering
export interface AccountTreeNode {
  account: Account;
  children: AccountTreeNode[];
  isExpanded: boolean;
  isLast: boolean;
  ancestorIsLast: boolean[];
}

// UI State types
export interface AccountsUIState {
  searchTerm: string;
  expandedIds: Set<number>;
  isModalOpen: boolean;
  showSuccess: boolean;
  editingAccount: Account | null;
  formData: AccountFormData;
}

export const defaultUIState: AccountsUIState = {
  searchTerm: "",
  expandedIds: new Set(),
  isModalOpen: false,
  showSuccess: false,
  editingAccount: null,
  formData: defaultAccountFormData,
};
