/**
 * Search Bar Component - Search input for accounts
 */

"use client";

import React from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search accounts by code or name...",
}: SearchBarProps) {
  return (
    <div className="relative flex-1">
      <div className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-[#ADB5BD]">
        <svg
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3.5}
        >
          <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full pl-14 pr-6 py-[14px] bg-white border border-[#DEE2E6] rounded-[8px] shadow-sm outline-none focus:border-[#ADB5BD] transition-all text-[14px] font-medium placeholder:text-[#ADB5BD]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-6 top-1/2 -translate-y-1/2 text-[#ADB5BD] hover:text-[#495057] transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default SearchBar;
