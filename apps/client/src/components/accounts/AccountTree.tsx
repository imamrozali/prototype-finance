/**
 * Account Tree Component - Recursive tree view for chart of accounts
 */

"use client";

import React from "react";
import { Account, AccountTypeLabels } from "@/src/types/accounts";
import { Icons } from "@/src/components/icons";

interface AccountTreeProps {
  accounts: Account[];
  expandedIds: Set<number>;
  searchTerm: string;
  onToggleExpand: (id: number) => void;
  onEdit: (account: Account) => void;
  onDelete: (id: number) => void;
}

interface AccountRowProps {
  account: Account;
  level: number;
  isLast: boolean;
  ancestorIsLast: boolean[];
  accounts: Account[];
  expandedIds: Set<number>;
  searchTerm: string;
  onToggleExpand: (id: number) => void;
  onEdit: (account: Account) => void;
  onDelete: (id: number) => void;
}

const INDENT_WIDTH = 48;

function AccountRow({
  account,
  level,
  isLast,
  ancestorIsLast,
  accounts,
  expandedIds,
  searchTerm,
  onToggleExpand,
  onEdit,
  onDelete,
}: AccountRowProps) {
  const children = accounts.filter((a) => a.parentId === account.id);
  const hasChildren = children.length > 0;
  const isExpanded =
    level === 0 ? expandedIds.has(account.id) || searchTerm !== "" : true;

  return (
    <div className="w-full">
      <div
        className={`group relative flex items-center h-[52px] select-none border-b border-[#F1F3F5] transition-all
          ${level === 0 ? "bg-[#F8F9FA]" : "bg-white hover:bg-[#F8F9FA]/50"}
        `}
      >
        <div className="flex w-full items-center px-10 h-full">
          {/* Tree connectors */}
          <div className="flex h-full shrink-0">
            {level > 0 &&
              Array.from({ length: level }).map((_, i) => {
                const isCurrentBranchLevel = i === level - 1;
                const parentWasLast = ancestorIsLast[i];

                return (
                  <div
                    key={i}
                    className="relative h-full"
                    style={{ width: `${INDENT_WIDTH}px` }}
                  >
                    {/* Ancestor vertical line */}
                    {!isCurrentBranchLevel && !parentWasLast && (
                      <div className="absolute left-1/2 w-[1.5px] h-full bg-[#E9ECEF] -translate-x-1/2" />
                    )}

                    {/* Current branch connector */}
                    {isCurrentBranchLevel && (
                      <>
                        <div
                          className={`absolute left-1/2 w-[1.5px] bg-[#E9ECEF] -translate-x-1/2 ${
                            isLast ? "h-[26px] top-0" : "h-full"
                          }`}
                        />
                        <div className="absolute top-1/2 left-1/2 w-[24px] h-[1.5px] bg-[#E9ECEF]" />
                      </>
                    )}
                  </div>
                );
              })}
          </div>

          {/* Account Code */}
          <div
            className={`shrink-0 text-[13px] tabular-nums ${
              level === 0
                ? "w-[120px] font-bold text-[#1A1C1E]"
                : "w-[100px] text-[#6C757D] font-medium"
            }`}
          >
            {account.code}
          </div>

          {/* Account Name */}
          <div
            className={`flex-1 truncate text-[13px] tracking-tight ml-4 ${
              level === 0
                ? "font-black text-[#1A1C1E] uppercase"
                : "text-[#495057] font-semibold"
            }`}
          >
            {account.name}
          </div>

          {/* Type Badge (for non-root levels) */}
          {level > 0 && (
            <div className="shrink-0 mr-4">
              <span className="text-[10px] px-2 py-1 bg-gray-100 text-gray-600 rounded-full font-medium">
                {AccountTypeLabels[account.type]}
              </span>
            </div>
          )}

          {/* Balance & Actions */}
          <div className="flex items-center gap-10 ml-auto shrink-0">
            <div className="flex items-center gap-2">
              {level === 0 && (
                <span className="text-[11px] text-[#ADB5BD] font-bold uppercase tracking-wider">
                  Total:
                </span>
              )}
              <div
                className={`text-[13px] tabular-nums ${
                  level === 0
                    ? "font-black text-[#1A1C1E]"
                    : "font-bold text-[#ADB5BD]"
                }`}
              >
                Rp{(account.balance ?? 0).toLocaleString("id-ID")}
              </div>
            </div>

            <div className="flex items-center gap-2 min-w-[70px] justify-end">
              {account.isSystem ? (
                <div className="text-[#DEE2E6] group-hover:text-[#ADB5BD] transition-colors">
                  <Icons.Lock />
                </div>
              ) : (
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button
                    onClick={() => onEdit(account)}
                    className="p-1 text-[#ADB5BD] hover:text-blue-500 transition-colors"
                    title="Edit"
                  >
                    <Icons.Pencil />
                  </button>
                  <button
                    onClick={() => onDelete(account.id)}
                    className="p-1 text-[#ADB5BD] hover:text-red-500 transition-colors"
                    title="Delete"
                  >
                    <Icons.Trash />
                  </button>
                </div>
              )}
              {level === 0 && (
                <button
                  onClick={() => onToggleExpand(account.id)}
                  className={`ml-1 p-1 hover:bg-slate-200/50 rounded-md transition-all duration-300 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                  title={isExpanded ? "Collapse" : "Expand"}
                >
                  <svg
                    className="w-4 h-4 text-[#ADB5BD]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recursive children */}
      {hasChildren && isExpanded && (
        <div className="bg-white">
          {children.map((child, idx) => (
            <AccountRow
              key={child.id}
              account={child}
              level={level + 1}
              isLast={idx === children.length - 1}
              ancestorIsLast={[...ancestorIsLast, idx === children.length - 1]}
              accounts={accounts}
              expandedIds={expandedIds}
              searchTerm={searchTerm}
              onToggleExpand={onToggleExpand}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function AccountTree({
  accounts,
  expandedIds,
  searchTerm,
  onToggleExpand,
  onEdit,
  onDelete,
}: AccountTreeProps) {
  const rootAccounts = accounts.filter((a) => a.level === 0);

  const filteredRoots = React.useMemo(() => {
    if (!searchTerm) return rootAccounts;

    const matches = accounts.filter(
      (a) =>
        a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.code.includes(searchTerm),
    );

    const getRootId = (accId: number): number => {
      const acc = accounts.find((a) => a.id === accId);
      if (acc?.parentId) return getRootId(acc.parentId);
      return acc?.id || 0;
    };

    const rootIds = new Set(matches.map((m) => getRootId(m.id)));
    return rootAccounts.filter((a) => rootIds.has(a.id));
  }, [accounts, rootAccounts, searchTerm]);

  if (filteredRoots.length === 0) {
    return (
      <div className="bg-white border border-[#DEE2E6] rounded-[12px] py-20 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-slate-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <p className="text-[#1A1C1E] font-bold">No accounts found</p>
        <p className="text-[#ADB5BD] text-sm">Try different search terms.</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {filteredRoots.map((rootAcc) => (
        <div key={rootAcc.id} className="space-y-3">
          <div className="bg-white border border-[#DEE2E6] rounded-[12px] overflow-hidden shadow-sm">
            <AccountRow
              account={rootAcc}
              level={0}
              isLast={true}
              ancestorIsLast={[]}
              accounts={accounts}
              expandedIds={expandedIds}
              searchTerm={searchTerm}
              onToggleExpand={onToggleExpand}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default AccountTree;
