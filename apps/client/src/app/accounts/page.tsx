/**
 * Accounts Page - Chart of Accounts
 * Integrated with backend API
 */

"use client";

import React, { useState, useCallback, useEffect } from "react";
import { Account, AccountFormData } from "@/src/types/accounts";
import { useAccounts, useAccountMutations } from "@/src/hooks/useAccounts";
import { AccountTree } from "@/src/components/accounts/AccountTree";
import { AccountModal } from "@/src/components/accounts/AccountModal";
import { SearchBar } from "@/src/components/accounts/SearchBar";
import { SuccessModal } from "@/src/components/accounts/SuccessModal";
import { Icons } from "@/src/components/icons";
import { Layout } from "@/src/components/Layout";
import {
  formDataToCreateInput,
  formDataToUpdateInput,
} from "@/src/types/accounts";

export default function AccountsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [activePage, setActivePage] = useState("coa");

  const {
    accounts,
    isLoading: isLoadingAccounts,
    error: fetchError,
    refetch,
  } = useAccounts({ includeBalance: true });

  const {
    createAccount,
    updateAccount,
    deleteAccount,
    isMutating,
    error: mutationError,
  } = useAccountMutations();

  useEffect(() => {
    if (accounts.length > 0 && expandedIds.size === 0) {
      const rootIds = accounts
        .filter((a) => a.level === 0)
        .map((a) => a.id);
      setExpandedIds(new Set(rootIds));
    }
  }, [accounts, expandedIds.size]);

  const handleToggleExpand = useCallback((id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleAddNew = useCallback(() => {
    setEditingAccount(null);
    setIsModalOpen(true);
  }, []);

  const handleEdit = useCallback((account: Account) => {
    setEditingAccount(account);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingAccount(null);
  }, []);

  const handleSubmit = useCallback(
    async (formData: AccountFormData, isEditing: boolean) => {
      try {
        if (isEditing && editingAccount) {
          const updateData = formDataToUpdateInput(formData);
          await updateAccount(editingAccount.id, updateData);
        } else {
          const parentAccount = formData.parentId
            ? accounts.find((a) => a.id === parseInt(formData.parentId, 10))
            : undefined;
          const createData = formDataToCreateInput(formData, parentAccount);
          await createAccount(createData);
          setShowSuccess(true);
        }

        await refetch();
        handleCloseModal();
      } catch (err) {
        console.error("Failed to save account:", err);
      }
    },
    [editingAccount, accounts, createAccount, updateAccount, refetch, handleCloseModal]
  );

  const handleDelete = useCallback(
    async (id: number) => {
      if (!window.confirm("Are you sure you want to delete this account?")) {
        return;
      }

      try {
        await deleteAccount(id);
        await refetch();
        setShowSuccess(true);
      } catch (err) {
        console.error("Failed to delete account:", err);
      }
    },
    [deleteAccount, refetch]
  );

  const handleCloseSuccess = useCallback(() => {
    setShowSuccess(false);
  }, []);

  if (isLoadingAccounts) {
    return (
      <Layout activePage={activePage} setActivePage={setActivePage}>
        <div className="max-w-7xl mx-auto py-20 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-gray-800 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading accounts...</p>
        </div>
      </Layout>
    );
  }

  if (fetchError) {
    return (
      <Layout activePage={activePage} setActivePage={setActivePage}>
        <div className="max-w-7xl mx-auto py-20 flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Failed to load accounts</h2>
          <p className="text-gray-600 mb-6">{fetchError}</p>
          <button
            onClick={refetch}
            className="px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Try Again
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout activePage={activePage} setActivePage={setActivePage}>
      <div className="max-w-7xl mx-auto space-y-6 pb-20">
        <div className="flex gap-4 items-center">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search accounts by code or name..."
          />
          <button
            onClick={handleAddNew}
            disabled={isMutating}
            className="bg-[#2D2D2D] text-white px-7 py-[14px] rounded-[8px] flex items-center gap-2 text-[14px] font-bold shadow-sm hover:bg-[#1A1C1E] transition-all active:scale-95 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icons.Plus />
            <span>Add New Account</span>
          </button>
        </div>

        {mutationError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
            <svg
              className="w-5 h-5 text-red-500 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-sm text-red-700">{mutationError}</p>
          </div>
        )}

        <AccountTree
          accounts={accounts}
          expandedIds={expandedIds}
          searchTerm={searchTerm}
          onToggleExpand={handleToggleExpand}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <AccountModal
          isOpen={isModalOpen}
          editingAccount={editingAccount}
          accounts={accounts}
          onClose={handleCloseModal}
          onSubmit={handleSubmit}
        />

        <SuccessModal
          isOpen={showSuccess}
          onClose={handleCloseSuccess}
          title="Success!"
          message="Account data has been updated."
          buttonText="Continue"
        />
      </div>
    </Layout>
  );
}
