/**
 * Account Modal Component - Add/Edit account form
 */

"use client";

import React, { useState, useEffect } from "react";
import {
  Account,
  AccountFormData,
  AccountType,
  AccountTypeLabels,
  AccountTypeValues,
  defaultAccountFormData,
  accountToFormData,
} from "@/src/types/accounts";

interface AccountModalProps {
  isOpen: boolean;
  editingAccount: Account | null;
  accounts: Account[];
  onClose: () => void;
  onSubmit: (data: AccountFormData, isEditing: boolean) => void;
}

export function AccountModal({
  isOpen,
  editingAccount,
  accounts,
  onClose,
  onSubmit,
}: AccountModalProps) {
  const [formData, setFormData] = useState<AccountFormData>(
    defaultAccountFormData,
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof AccountFormData, string>>
  >({});

  useEffect(() => {
    if (isOpen) {
      if (editingAccount) {
        setFormData(accountToFormData(editingAccount));
      } else {
        setFormData(defaultAccountFormData);
      }
      setErrors({});
    }
  }, [isOpen, editingAccount]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof AccountFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Account name is required";
    }

    if (!formData.code.trim()) {
      newErrors.code = "Account code is required";
    } else if (!/^\d+(\.\d+)*$/.test(formData.code)) {
      newErrors.code = "Code must be numeric (e.g., 111.001)";
    }

    if (formData.openingBalance < 0) {
      newErrors.openingBalance = "Balance cannot be negative";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData, !!editingAccount);
    }
  };

  const handleChange = (
    field: keyof AccountFormData,
    value: string | number,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when field is modified
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (!isOpen) return null;

  const isEditing = !!editingAccount;
  const parentAccounts = accounts.filter((a) => a.level < 4);
  const selectedParent = formData.parentId
    ? accounts.find((a) => a.id === parseInt(formData.parentId, 10))
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
      <div className="bg-white rounded-xl shadow-2xl max-w-120 w-full overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-8 py-5 flex justify-between items-center border-b border-[#F1F3F5]">
          <h3 className="text-[17px] font-bold text-[#1A1C1E]">
            {isEditing ? "Edit Account" : "Add New Account"}
          </h3>
          <button
            onClick={onClose}
            className="text-[#ADB5BD] hover:text-[#495057] transition-colors"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {/* Account Name */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#ADB5BD] uppercase tracking-wider">
              Account Name *
            </label>
            <input
              required
              type="text"
              className={`w-full px-4 py-2.5 bg-[#F8F9FA] border rounded-[8px text-sm font-semibold outline-none transition-all ${
                errors.name
                  ? "border-red-400 focus:border-red-500"
                  : "border-[#E9ECEF] focus:border-[#ADB5BD]"
              }`}
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="e.g., Office Cash"
            />
            {errors.name && (
              <p className="text-[11px] text-red-500">{errors.name}</p>
            )}
          </div>

          {/* Code and Parent */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[#ADB5BD] uppercase tracking-wider">
                Account Code *
              </label>
              <input
                required
                type="text"
                className={`w-full px-4 py-2.5 bg-[#F8F9FA] border rounded-[8px text-sm font-bold font-mono outline-none transition-all ${
                  errors.code
                    ? "border-red-400 focus:border-red-500"
                    : "border-[#E9ECEF] focus:border-[#ADB5BD]"
                }`}
                value={formData.code}
                onChange={(e) => handleChange("code", e.target.value)}
                placeholder="111.001"
              />
              {errors.code && (
                <p className="text-[11px] text-red-500">{errors.code}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[#ADB5BD] uppercase tracking-wider">
                Parent Account
              </label>
              <select
                className="w-full appearance-none px-4 py-2.5 bg-[#F8F9FA] border border-[#E9ECEF] rounded-[8px text-sm font-semibold outline-none cursor-pointer"
                value={formData.parentId}
                onChange={(e) => handleChange("parentId", e.target.value)}
              >
                <option value="">(Root Level)</option>
                {parentAccounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code} - {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Account Type (only for root level accounts) */}
          {!formData.parentId && (
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[#ADB5BD] uppercase tracking-wider">
                Account Type *
              </label>
              <select
                required
                className="w-full appearance-none px-4 py-2.5 bg-[#F8F9FA] border border-[#E9ECEF] rounded-[8px text-sm font-semibold outline-none cursor-pointer"
                value={formData.type}
                onChange={(e) =>
                  handleChange("type", e.target.value as AccountType)
                }
              >
                {AccountTypeValues.map((type) => (
                  <option key={type} value={type}>
                    {AccountTypeLabels[type]}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Opening Balance (only for new accounts) */}
          {!isEditing && (
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[#ADB5BD] uppercase tracking-wider">
                Opening Balance
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#ADB5BD]">
                  Rp
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={`w-full pl-10 pr-4 py-2.5 bg-[#F8F9FA] border rounded-lg text-sm font-bold outline-none transition-all ${
                    errors.openingBalance
                      ? "border-red-400 focus:border-red-500"
                      : "border-[#E9ECEF] focus:border-[#ADB5BD]"
                  }`}
                  value={formData.openingBalance || ""}
                  onChange={(e) =>
                    handleChange("openingBalance", Number(e.target.value))
                  }
                  placeholder="0"
                />
              </div>
              {errors.openingBalance && (
                <p className="text-[11px] text-red-500">
                  {errors.openingBalance}
                </p>
              )}
            </div>
          )}

          {/* Type Info */}
          {selectedParent && (
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-[12px] text-blue-700">
                <span className="font-semibold">Inherits from:</span>{" "}
                {selectedParent.name} ({AccountTypeLabels[selectedParent.type]})
              </p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 bg-[#2D2D2D] text-white rounded-lg font-bold text-[14px] shadow-sm hover:bg-black transition-all mt-2"
          >
            {isEditing ? "Save Changes" : "Add Account"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AccountModal;
