export enum AccountType {
  ASSET = "ASSET",
  LIABILITY = "LIABILITY",
  EQUITY = "EQUITY",
  REVENUE = "REVENUE",
  EXPENSE = "EXPENSE",
}

export const AccountTypeValues: AccountType[] = [
  AccountType.ASSET,
  AccountType.LIABILITY,
  AccountType.EQUITY,
  AccountType.REVENUE,
  AccountType.EXPENSE,
];
export type AccountTypeType = AccountType;

export interface Account {
  id: number;
  code: string;
  name: string;
  type: AccountType | "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
  parentId: number | null;
  level: number;
  isSystem: boolean;
  isControl: boolean;
  isActive: boolean;
  balance?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AccountWithChildren extends Account {
  children: AccountWithChildren[];
}
