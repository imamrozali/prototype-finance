import { getDb } from "@/db/postgres";

import { accounts, accountBalances } from "@db/schema/accounts";
import { eq, like, or, desc } from "drizzle-orm";
import {
  NotFoundError,
  ConflictError,
  ForbiddenError,
} from "@core/errors/AppError";
import type {
  CreateAccountInput,
  UpdateAccountInput,
  SearchAccountsInput,
  CreateBalanceInput,
  UpdateBalanceInput,
} from "@modules/accounts/schemas";
import { AccountType, AccountTypeValues, AccountWithChildren } from "@/domain/types/account";
import { roundMoney } from "@core/utils";

const db = getDb();

export class AccountsService {
  async getAll(filters: SearchAccountsInput) {
    const query = db.select().from(accounts);

    if (filters.search) {
      const searchTerm = `%${filters.search}%`;
      query.where(
        or(like(accounts.code, searchTerm), like(accounts.name, searchTerm)),
      );
    }

    if (filters.type) {
      query.where(eq(accounts.type, filters.type));
    }

    if (filters.isSystem !== undefined) {
      query.where(eq(accounts.isSystem, filters.isSystem));
    }

    if (filters.isActive !== undefined) {
      query.where(eq(accounts.isActive, filters.isActive));
    }

    if (filters.parentId !== undefined) {
      query.where(eq(accounts.parentId, filters.parentId));
    }

    const accountsList = await query.orderBy(accounts.code);

    if (filters.includeBalance && accountsList.length > 0) {
      const allBalances = await db.select().from(accountBalances);
      
      const balanceMap = new Map();
      accountsList.forEach((acc) => {
        const accountBalancesList = allBalances.filter(
          (b) => b.accountId === acc.id,
        );
        const totalBalance = accountBalancesList.reduce(
          (sum, b) => sum + parseFloat(b.balance),
          0,
        );
        balanceMap.set(acc.id, {
          currentBalance: totalBalance,
          balanceCount: accountBalancesList.length,
        });
      });

      return accountsList.map((acc) => ({
        ...acc,
        balance: balanceMap.get(acc.id)?.currentBalance || 0,
      }));
    }

    return accountsList;
  }

  async getTree(filters: SearchAccountsInput): Promise<AccountWithChildren[]> {
    const allAccounts = await this.getAll(filters);
    const accountMap = new Map<number, AccountWithChildren>();

    allAccounts.forEach((acc) => {
      accountMap.set(acc.id, { ...acc, children: [] });
    });

    const roots: AccountWithChildren[] = [];

    accountMap.forEach((acc) => {
      if (acc.parentId === null) {
        roots.push(acc);
      } else {
        const parent = accountMap.get(acc.parentId);
        if (parent) {
          parent.children.push(acc);
        }
      }
    });

    const sortByCode = (a: AccountWithChildren, b: AccountWithChildren) =>
      a.code.localeCompare(b.code, undefined, { numeric: true });
    roots.sort(sortByCode);
    accountMap.forEach((acc) => {
      acc.children.sort(sortByCode);
    });

    return roots;
  }

  async getParentAccounts() {
    return await db
      .select()
      .from(accounts)
      .where(eq(accounts.isActive, true))
      .orderBy(accounts.code);
  }

  async getById(id: string, includeBalances: boolean = false) {
    const account = await db
      .select()
      .from(accounts)
      .where(eq(accounts.id, parseInt(id)))
      .limit(1);

    if (!account || account.length === 0) {
      throw new NotFoundError("Account");
    }

    const accountData = account[0];

    if (includeBalances) {
      const balances = await db
        .select()
        .from(accountBalances)
        .where(eq(accountBalances.accountId, parseInt(id)))
        .orderBy(desc(accountBalances.balanceDate));

      const totalBalance = balances.reduce(
        (sum, b) => sum + parseFloat(b.balance),
        0,
      );

      return {
        ...accountData,
        balance: {
          currentBalance: totalBalance,
          balanceCount: balances.length,
          history: balances,
        },
      };
    }

    return accountData;
  }

  async create(input: CreateAccountInput) {
    const existing = await db
      .select()
      .from(accounts)
      .where(eq(accounts.code, input.code))
      .limit(1);

    if (existing.length > 0) {
      throw new ConflictError(`Account with code ${input.code} already exists`);
    }

    if (input.parentId) {
      const parent = await this.getById(input.parentId.toString()) as { type: string; level: number };

      if (!parent) {
        throw new Error("Parent account not found");
      }
      if (!AccountTypeValues.includes(AccountType[parent.type as keyof typeof AccountType])) {
        throw new Error(`Invalid parent account type: ${parent.type}`);
      }
      input.type = AccountType[parent.type as keyof typeof AccountType];
      input.level = parent.level + 1;
    }

    const { balance: initialBalance, ...accountData } = input;

    const [newAccount] = await db
      .insert(accounts)
      .values(accountData)
      .returning();

    if (!newAccount) {
      throw new Error("Failed to create account");
    }

    if (initialBalance && initialBalance > 0) {
      const today = new Date().toISOString().split("T")[0]!;
      const balanceValue = roundMoney(initialBalance);
      await db.insert(accountBalances).values({
        accountId: newAccount.id,
        balanceDate: today,
        balance: balanceValue,
      });
    }

    return newAccount;
  }

  async update(id: string, input: UpdateAccountInput) {
    const account = await this.getById(id);

    if (!account) {
      throw new NotFoundError("Account");
    }

    if (account.isSystem || account.isControl) {
      throw new ForbiddenError("Cannot update system or control accounts");
    }

    if (input.parentId) {
      const parent = await this.getById(input.parentId.toString()) as { level: number };
      if (!parent) {
        throw new NotFoundError("Parent account");
      }
      input.level = parent.level + 1;
    }

    const [updated] = await db
      .update(accounts)
      .set(input)
      .where(eq(accounts.id, parseInt(id)))
      .returning();

    return updated;
  }

  async delete(id: string) {
    const account = await this.getById(id);

    if (!account) {
      throw new NotFoundError("Account");
    }

    if (account.isSystem || account.isControl) {
      throw new ForbiddenError("Cannot delete system or control accounts");
    }

    const hasChildren = await db
      .select()
      .from(accounts)
      .where(eq(accounts.parentId, parseInt(id)))
      .limit(1);

    if (hasChildren.length > 0) {
      throw new ConflictError("Cannot delete account with child accounts");
    }

    await db.delete(accounts).where(eq(accounts.id, parseInt(id)));
  }

  async getCashBankAccounts() {
    return await db
      .select()
      .from(accounts)
      .where(eq(accounts.isActive, true))
      .orderBy(accounts.code);
  }

  async getCashBankAccountsByType() {
    const allAccounts = await db
      .select()
      .from(accounts)
      .where(eq(accounts.isActive, true))
      .orderBy(accounts.code);

    return allAccounts.filter(
      (acc) =>
        acc.code.startsWith("111") || acc.parentId === null || acc.level === 0,
    );
  }

  async getBalances(accountId: string) {
    const balances = await db
      .select()
      .from(accountBalances)
      .where(eq(accountBalances.accountId, parseInt(accountId)))
      .orderBy(desc(accountBalances.balanceDate));

    return balances;
  }

  async createBalance(input: CreateBalanceInput & { accountId: number }) {
    await this.getById(input.accountId.toString());

    const [balance] = await db
      .insert(accountBalances)
      .values({
        accountId: input.accountId,
        balanceDate: input.balanceDate,
        balance: roundMoney(input.amount),
      })
      .returning();

    return balance;
  }

  async updateBalance(
    accountId: string,
    balanceId: string,
    input: UpdateBalanceInput,
  ) {
    await this.getById(accountId);

    const existingBalance = await db
      .select()
      .from(accountBalances)
      .where(eq(accountBalances.id, parseInt(balanceId)))
      .limit(1);

    if (!existingBalance || existingBalance.length === 0) {
      throw new NotFoundError("Balance");
    }

    const balance = existingBalance[0]!;
    if (balance.accountId !== parseInt(accountId)) {
      throw new ForbiddenError("Balance does not belong to this account");
    }

    const updateData: { balanceDate?: string; balance?: string } = {};
    if (input.balanceDate) {
      updateData.balanceDate = input.balanceDate;
    }
    if (input.amount !== undefined) {
      updateData.balance = roundMoney(input.amount);
    }

    const [updated] = await db
      .update(accountBalances)
      .set(updateData)
      .where(eq(accountBalances.id, parseInt(balanceId)))
      .returning();

    return updated;
  }

  async deleteBalance(accountId: string, balanceId: string) {
    await this.getById(accountId);

    const existingBalance = await db
      .select()
      .from(accountBalances)
      .where(eq(accountBalances.id, parseInt(balanceId)))
      .limit(1);

    if (!existingBalance || existingBalance.length === 0) {
      throw new NotFoundError("Balance");
    }

    const balance = existingBalance[0]!;
    if (balance.accountId !== parseInt(accountId)) {
      throw new ForbiddenError("Balance does not belong to this account");
    }

    await db
      .delete(accountBalances)
      .where(eq(accountBalances.id, parseInt(balanceId)));
  }
}
