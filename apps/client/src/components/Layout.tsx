"use client";

import React from "react";

interface SidebarItemProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  label,
  isActive,
  onClick,
  icon,
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-[11px] rounded-[8px] transition-all duration-200 group ${
      isActive
        ? "bg-[#F8F9FA] text-[#1A1C1E] font-semibold"
        : "text-[#ADB5BD] font-medium hover:text-[#6C757D]"
    }`}
  >
    <div
      className={`shrink-0 w-5 h-5 flex items-center justify-center transition-colors ${isActive ? "text-[#1A1C1E]" : "text-[#ADB5BD] group-hover:text-[#6C757D]"}`}
    >
      {icon}
    </div>
    <span
      className={`text-[14px] tracking-tight transition-colors ${isActive ? "text-[#1A1C1E]" : "text-[#ADB5BD] group-hover:text-[#6C757D]"}`}
    >
      {label}
    </span>
  </button>
);

const SidebarSection: React.FC<{
  label: string;
  children: React.ReactNode;
}> = ({ label, children }) => (
  <div className="pt-6 first:pt-0">
    <div className="px-4 mb-3 text-[11px] font-black text-[#1A1C1E] uppercase tracking-[0.05em]">
      {label}
    </div>
    <div className="space-y-0.5">{children}</div>
  </div>
);

interface LayoutProps {
  activePage: string;
  setActivePage: (page: string) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activePage,
  setActivePage,
  children,
}) => {
  return (
    <div className="flex h-screen bg-[#F8F9FA] overflow-hidden text-[#1A1C1E]">
      <aside className="w-[280px] bg-white border-r border-[#F1F3F5] flex flex-col z-20 shrink-0">
        <div className="px-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-1.5 select-none">
            <div className="bg-[#1A1C1E] rounded-[6px] w-8 h-8 flex items-center justify-center text-white font-black text-lg">
              K
            </div>
            <div className="flex items-baseline gap-0.5">
              <span className="text-[20px] font-black tracking-tight text-[#1A1C1E]">
                honic
              </span>
              <span className="text-[16px] font-light text-[#6C757D]">
                backoffice
              </span>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full border border-[#F1F3F5] flex items-center justify-center text-[#1A1C1E] hover:bg-gray-50 transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>

        <div className="px-4 mb-2">
          <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-[12px] border border-[#F1F3F5] bg-white hover:border-[#DEE2E6] transition-all">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-[#F1F3F5] rounded-[10px] flex items-center justify-center bg-[#F8F9FA]">
                <div className="bg-[#1A1C1E] rounded-[3px] w-5 h-5 flex items-center justify-center text-white font-black text-[10px]">
                  K
                </div>
              </div>
              <span className="text-[14px] font-semibold text-[#495057]">
                Accounting & Tax
              </span>
            </div>
            <div className="w-6 h-6 border border-[#F1F3F5] rounded-[6px] flex items-center justify-center">
              <svg
                className="w-3.5 h-3.5 text-[#ADB5BD]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto pb-10 custom-scrollbar">
          <SidebarSection label="MENU">
            <SidebarItem
              label="Dashboard"
              isActive={activePage === "dashboard"}
              onClick={() => setActivePage("dashboard")}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              }
            />
            <SidebarItem
              label="Daftar Akun"
              isActive={activePage === "coa"}
              onClick={() => setActivePage("coa")}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 10h16M4 14h16M4 18h16"
                  />
                </svg>
              }
            />
            <SidebarItem
              label="Convert ke DJP"
              isActive={false}
              onClick={() => {}}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              }
            />
            <SidebarItem
              label="E-Faktur"
              isActive={false}
              onClick={() => {}}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                  />
                </svg>
              }
            />
          </SidebarSection>

          <SidebarSection label="KAS & BANK">
            <SidebarItem
              label="Penerimaan"
              isActive={false}
              onClick={() => {}}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 11l5-5m0 0l5 5m-5-5v12"
                  />
                </svg>
              }
            />
            <SidebarItem
              label="Pengeluaran"
              isActive={false}
              onClick={() => {}}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 13l-5 5m0 0l-5-5m5 5V6"
                  />
                </svg>
              }
            />
          </SidebarSection>

          <SidebarSection label="PENJUALAN">
            <SidebarItem
              label="Penagihan"
              isActive={activePage === "receivables"}
              onClick={() => setActivePage("receivables")}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              }
            />
            <SidebarItem
              label="Faktur Pajak Penjualan"
              isActive={false}
              onClick={() => {}}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              }
            />
          </SidebarSection>

          <SidebarSection label="PEMBELIAN">
            <SidebarItem
              label="Faktur Pajak Pembelian"
              isActive={false}
              onClick={() => {}}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              }
            />
          </SidebarSection>

          <SidebarSection label="PAJAK">
            <SidebarItem
              label="Review Faktur Pajak"
              isActive={false}
              onClick={() => {}}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              }
            />
          </SidebarSection>

          <SidebarSection label="BUKU BESAR">
            <SidebarItem
              label="Jurnal Umum"
              isActive={activePage === "journal"}
              onClick={() => setActivePage("journal")}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              }
            />
            <SidebarItem
              label="Review Transaksi"
              isActive={false}
              onClick={() => {}}
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
              }
            />
          </SidebarSection>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden bg-[#F8F9FA]">
        <header className="h-[64px] bg-white border-b border-[#F1F3F5] flex items-center justify-between px-10 shrink-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-1 h-6 bg-[#1A1C1E] rounded-full mr-1"></div>
            <h2 className="text-[15px] font-bold text-[#1A1C1E]">
              {activePage === "coa" && "Daftar Akun"}
              {activePage === "journal" && "Jurnal Umum"}
              {activePage === "receivables" && "Penagihan"}
              {activePage === "dashboard" && "Dashboard"}
              {activePage === "erd" && "Database Schema"}
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="flex flex-col items-end">
                <span className="text-[13px] font-bold text-[#1A1C1E]">
                  Khonic Admin Finance
                </span>
                <span className="text-[11px] font-medium text-[#ADB5BD]">
                  Administrator
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#8E3A24] flex items-center justify-center text-white text-[13px] font-black ring-4 ring-[#F8F9FA] shadow-sm">
                AF
              </div>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-10 scroll-smooth custom-scrollbar">
          <div className="max-w-[1400px] mx-auto">{children}</div>
        </section>
      </main>
    </div>
  );
};
