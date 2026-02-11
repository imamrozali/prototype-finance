/**
 * Success Modal Component - Success feedback modal
 */

"use client";

import React from "react";

interface SuccessModalProps {
  isOpen: boolean;
  title?: string;
  message?: string;
  buttonText?: string;
  onClose: () => void;
}

export function SuccessModal({
  isOpen,
  title = "Success!",
  message = "Account data has been updated.",
  buttonText = "Continue",
  onClose,
}: SuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-[1px]">
      <div className="bg-white rounded-[24px] shadow-2xl max-w-[340px] w-full p-10 text-center flex flex-col items-center animate-in zoom-in duration-300">
        <div className="w-16 h-16 bg-[#22C55E] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-[#22C55E]/20">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={5}
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-[#1A1C1E] mb-2">{title}</h3>
        <p className="text-[#6C757D] text-sm font-medium mb-8">{message}</p>
        <button
          onClick={onClose}
          className="w-full py-3 bg-[#2D2D2D] text-white rounded-[8px] font-bold text-sm shadow-sm hover:bg-black transition-all"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default SuccessModal;
