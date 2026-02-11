/**
 * Accounts Hooks - React hooks for account data fetching
 * Uses simple useState/useEffect pattern (can be upgraded to SWR/React Query)
 */

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Account,
  AccountWithChildren,
  CreateAccountInput,
  UpdateAccountInput,
  AccountSearchParams,
} from "@/src/types/accounts";
import { accountsApi } from "@/src/lib/api/accounts";
import { APIError } from "@/src/lib/api/client";

// Generic loading state
interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

// Stable hook untuk menyimpan params terakhir
function useStableParams<T>(params: T | undefined): T | undefined {
  const paramsRef = useRef(params);
  const stableParamsRef = useRef(params);
  
  // Compare dengan JSON.stringify untuk object stability
  const currentParamsJson = JSON.stringify(params);
  const lastParamsJson = JSON.stringify(paramsRef.current);
  
  if (currentParamsJson !== lastParamsJson) {
    paramsRef.current = params;
    stableParamsRef.current = params;
  }
  
  return stableParamsRef.current;
}

// Hook for fetching accounts list
export function useAccounts(params?: AccountSearchParams) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [state, setState] = useState<LoadingState>({
    isLoading: true,
    error: null,
  });
  
  // Gunakan stable params untuk mencegah infinite loop
  const stableParams = useStableParams(params);

  const fetchAccounts = useCallback(async () => {
    setState({ isLoading: true, error: null });
    try {
      const data = await accountsApi.getAccounts(stableParams);
      setAccounts(data);
      setState({ isLoading: false, error: null });
    } catch (err) {
      const message = err instanceof APIError ? err.message : "Failed to fetch accounts";
      setState({ isLoading: false, error: message });
    }
  }, [stableParams]);

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  return {
    accounts,
    isLoading: state.isLoading,
    error: state.error,
    refetch: fetchAccounts,
  };
}

// Hook for fetching account tree
export function useAccountTree(params?: AccountSearchParams) {
  const [tree, setTree] = useState<AccountWithChildren[]>([]);
  const [state, setState] = useState<LoadingState>({
    isLoading: true,
    error: null,
  });
  
  // Gunakan stable params untuk mencegah infinite loop
  const stableParams = useStableParams(params);

  const fetchTree = useCallback(async () => {
    setState({ isLoading: true, error: null });
    try {
      const data = await accountsApi.getAccountTree(stableParams);
      setTree(data);
      setState({ isLoading: false, error: null });
    } catch (err) {
      const message = err instanceof APIError ? err.message : "Failed to fetch account tree";
      setState({ isLoading: false, error: message });
    }
  }, [stableParams]);

  useEffect(() => {
    fetchTree();
  }, [fetchTree]);

  return {
    tree,
    isLoading: state.isLoading,
    error: state.error,
    refetch: fetchTree,
  };
}

// Hook for fetching parent accounts
export function useParentAccounts() {
  const [parents, setParents] = useState<Account[]>([]);
  const [state, setState] = useState<LoadingState>({
    isLoading: true,
    error: null,
  });

  const fetchParents = useCallback(async () => {
    setState({ isLoading: true, error: null });
    try {
      const data = await accountsApi.getParentAccounts();
      setParents(data);
      setState({ isLoading: false, error: null });
    } catch (err) {
      const message = err instanceof APIError ? err.message : "Failed to fetch parent accounts";
      setState({ isLoading: false, error: message });
    }
  }, []);

  useEffect(() => {
    fetchParents();
  }, [fetchParents]);

  return {
    parents,
    isLoading: state.isLoading,
    error: state.error,
    refetch: fetchParents,
  };
}

// Hook for account mutations (create, update, delete)
export function useAccountMutations() {
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createAccount = useCallback(async (data: CreateAccountInput) => {
    setIsMutating(true);
    setError(null);
    try {
      const result = await accountsApi.createAccount(data);
      setIsMutating(false);
      return result;
    } catch (err) {
      const message = err instanceof APIError ? err.message : "Failed to create account";
      setError(message);
      setIsMutating(false);
      throw err;
    }
  }, []);

  const updateAccount = useCallback(async (id: number, data: UpdateAccountInput) => {
    setIsMutating(true);
    setError(null);
    try {
      const result = await accountsApi.updateAccount(id, data);
      setIsMutating(false);
      return result;
    } catch (err) {
      const message = err instanceof APIError ? err.message : "Failed to update account";
      setError(message);
      setIsMutating(false);
      throw err;
    }
  }, []);

  const deleteAccount = useCallback(async (id: number) => {
    setIsMutating(true);
    setError(null);
    try {
      await accountsApi.deleteAccount(id);
      setIsMutating(false);
    } catch (err) {
      const message = err instanceof APIError ? err.message : "Failed to delete account";
      setError(message);
      setIsMutating(false);
      throw err;
    }
  }, []);

  return {
    createAccount,
    updateAccount,
    deleteAccount,
    isMutating,
    error,
  };
}
