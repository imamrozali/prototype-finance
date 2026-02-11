import { db } from "./connection";
import { accounts, accountBalances } from "./schema/accounts";

/**
 * Chart of Accounts Seed Data
 * Struktur hierarki lengkap sesuai standar akuntansi Indonesia
 */

const INITIAL_ACCOUNTS = [
  // ASET (Level 0)
  {
    code: "100.000",
    name: "ASET",
    type: "ASSET" as const,
    parentId: null,
    level: 0,
    isSystem: true,
    isControl: false,
    balance: 50000000,
  },
  // ASET LANCAR (Level 1)
  {
    code: "110.000",
    name: "ASET LANCAR",
    type: "ASSET" as const,
    parentCode: "100.000",
    level: 1,
    isSystem: true,
    isControl: false,
    balance: 25000000,
  },
  // Kas & Bank (Level 2)
  {
    code: "111.000",
    name: "Kas & Bank",
    type: "ASSET" as const,
    parentCode: "110.000",
    level: 2,
    isSystem: true,
    isControl: false,
    balance: 20000000,
  },
  {
    code: "111.001",
    name: "Kas Kantor",
    type: "ASSET" as const,
    parentCode: "111.000",
    level: 3,
    isSystem: false,
    isControl: false,
    balance: 5000000,
  },
  {
    code: "111.002",
    name: "Bank BCA",
    type: "ASSET" as const,
    parentCode: "111.000",
    level: 3,
    isSystem: false,
    isControl: false,
    balance: 5000000,
  },
  {
    code: "111.003",
    name: "Bank Mandiri",
    type: "ASSET" as const,
    parentCode: "111.000",
    level: 3,
    isSystem: false,
    isControl: false,
    balance: 5000000,
  },
  // Piutang (Level 2)
  {
    code: "112.000",
    name: "Piutang Usaha",
    type: "ASSET" as const,
    parentCode: "110.000",
    level: 2,
    isSystem: true,
    isControl: true,
    balance: 20000000,
  },
  // Persediaan (Level 2)
  {
    code: "113.000",
    name: "Persediaan",
    type: "ASSET" as const,
    parentCode: "110.000",
    level: 2,
    isSystem: true,
    isControl: false,
    balance: 20000000,
  },
  {
    code: "113.001",
    name: "Persediaan Barang Dagang",
    type: "ASSET" as const,
    parentCode: "113.000",
    level: 3,
    isSystem: false,
    isControl: false,
    balance: 5000000,
  },
  // Pajak Dibayar di Muka (Level 2)
  {
    code: "114.000",
    name: "Pajak Dibayar di Muka",
    type: "ASSET" as const,
    parentCode: "110.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 20000000,
  },
  {
    code: "114.001",
    name: "PPN Masukan",
    type: "ASSET" as const,
    parentCode: "114.000",
    level: 3,
    isSystem: false,
    isControl: false,
    balance: 5000000,
  },

  // ASET TETAP (Level 1)
  {
    code: "120.000",
    name: "ASET TETAP",
    type: "ASSET" as const,
    parentCode: "100.000",
    level: 1,
    isSystem: true,
    isControl: false,
    balance: 25000000,
  },
  {
    code: "121.000",
    name: "Tanah dan Bangunan",
    type: "ASSET" as const,
    parentCode: "120.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 20000000,
  },
  {
    code: "122.000",
    name: "Kendaraan",
    type: "ASSET" as const,
    parentCode: "120.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 20000000,
  },
  {
    code: "128.000",
    name: "Akumulasi Penyusutan",
    type: "ASSET" as const,
    parentCode: "120.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 20000000,
  },

  // KEWAJIBAN (Level 0)
  {
    code: "200.000",
    name: "KEWAJIBAN",
    type: "LIABILITY" as const,
    parentId: null,
    level: 0,
    isSystem: true,
    isControl: false,
    balance: 8000000,
  },
  {
    code: "210.000",
    name: "KEWAJIBAN JANGKA PENDEK",
    type: "LIABILITY" as const,
    parentCode: "200.000",
    level: 1,
    isSystem: true,
    isControl: false,
    balance: 5000000,
  },
  {
    code: "211.000",
    name: "Utang Usaha",
    type: "LIABILITY" as const,
    parentCode: "210.000",
    level: 2,
    isSystem: true,
    isControl: true,
    balance: 3000000,
  },
  {
    code: "212.000",
    name: "Utang Pajak",
    type: "LIABILITY" as const,
    parentCode: "210.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 2000000,
  },
  {
    code: "212.001",
    name: "PPN Keluaran",
    type: "LIABILITY" as const,
    parentCode: "212.000",
    level: 3,
    isSystem: false,
    isControl: false,
    balance: 1000000,
  },

  // EKUITAS (Level 0)
  {
    code: "300.000",
    name: "EKUITAS",
    type: "EQUITY" as const,
    parentId: null,
    level: 0,
    isSystem: true,
    isControl: false,
    balance: 50000000,
  },
  {
    code: "310.000",
    name: "Modal Disetor",
    type: "EQUITY" as const,
    parentCode: "300.000",
    level: 1,
    isSystem: false,
    isControl: false,
    balance: 40000000,
  },
  {
    code: "320.000",
    name: "Laba Ditahan",
    type: "EQUITY" as const,
    parentCode: "300.000",
    level: 1,
    isSystem: false,
    isControl: false,
    balance: 10000000,
  },

  // PENDAPATAN (Level 0)
  {
    code: "400.000",
    name: "PENDAPATAN",
    type: "REVENUE" as const,
    parentId: null,
    level: 0,
    isSystem: true,
    isControl: false,
    balance: 100000000,
  },
  {
    code: "410.000",
    name:    "Pendapatan Usaha",
    type: "REVENUE" as const,
    parentCode: "400.000",
    level: 1,
    isSystem: true,
    isControl: false,
    balance: 80000000,
  },
  {
    code: "411.000",
    name: "Penjualan Barang",
    type: "REVENUE" as const,
    parentCode: "410.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 60000000,
  },
  {
    code: "412.000",
    name: "Penjualan Jasa",
    type: "REVENUE" as const,
    parentCode: "410.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 20000000,
  },
  {
    code: "420.000",
    name: "Pendapatan Lain-lain",
    type: "REVENUE" as const,
    parentCode: "400.000",
    level: 1,
    isSystem: false,
    isControl: false,
    balance: 20000000,
  },

  // BEBAN (Level 0)
  {
    code: "500.000",
    name: "BEBAN",
    type: "EXPENSE" as const,
    parentId: null,
    level: 0,
    isSystem: true,
    isControl: false,
    balance: 75000000,
  },
  {
    code: "510.000",
    name: "Beban Pokok Penjualan",
    type: "EXPENSE" as const,
    parentCode: "500.000",
    level: 1,
    isSystem: true,
    isControl: false,
    balance: 40000000,
  },
  {
    code: "511.000",
    name: "Harga Pokok Penjualan",
    type: "EXPENSE" as const,
    parentCode: "510.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 35000000,
  },
  {
    code: "520.000",
    name: "Beban Operasional",
    type: "EXPENSE" as const,
    parentCode: "500.000",
    level: 1,
    isSystem: false,
    isControl: false,
    balance: 25000000,
  },
  {
    code: "521.000",
    name: "Beban Gaji dan Tunjangan",
    type: "EXPENSE" as const,
    parentCode: "520.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 15000000,
  },
  {
    code: "522.000",
    name: "Beban Sewa",
    type: "EXPENSE" as const,
    parentCode: "520.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 5000000,
  },
  {
    code: "523.000",
    name: "Beban Utilitas",
    type: "EXPENSE" as const,
    parentCode: "520.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 3000000,
  },
  {
    code: "524.000",
    name: "Beban Penyusutan",
    type: "EXPENSE" as const,
    parentCode: "520.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 2000000,
  },
  {
    code: "530.000",
    name: "Beban Administrasi dan Umum",
    type: "EXPENSE" as const,
    parentCode: "500.000",
    level: 1,
    isSystem: false,
    isControl: false,
    balance: 10000000,
  },
  {
    code: "531.000",
    name: "Beban Kantor",
    type: "EXPENSE" as const,
    parentCode: "530.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 5000000,
  },
  {
    code: "532.000",
    name: "Beban Pemasaran",
    type: "EXPENSE" as const,
    parentCode: "530.000",
    level: 2,
    isSystem: false,
    isControl: false,
    balance: 5000000,
  },
];

export async function seed() {
  console.log("Seeding database...");

  try {
    // Clear existing data
    await db.delete(accountBalances);
    await db.delete(accounts);
    console.log("Cleared existing data");

    // Create a map to store code -> id mappings
    const codeToId = new Map<string, number>();

    // First pass: Insert root accounts (no parent)
    for (const account of INITIAL_ACCOUNTS.filter((a) => !a.parentCode)) {
      const result = await db
        .insert(accounts)
        .values({
          code: account.code,
          name: account.name,
          type: account.type,
          parentId: account.parentId,
          level: account.level,
          isSystem: account.isSystem,
          isControl: account.isControl,
          isActive: true,
        })
        .returning({ id: accounts.id });

      if (!result || result.length === 0 || !result[0]) {
        console.warn(`Failed to insert account: ${account.code}`);
        continue;
      }

      const accountId = result[0].id;
      codeToId.set(account.code, accountId);

      // Insert balance
      if (account.balance > 0) {
        const today = new Date().toISOString().split("T")[0] || "2024-01-01";
        await db.insert(accountBalances).values({
          accountId: accountId,
          balanceDate: today,
          balance: String(account.balance),
        });
      }
    }

    // Second pass: Insert child accounts
    for (const account of INITIAL_ACCOUNTS.filter((a) => a.parentCode)) {
      const parentId = codeToId.get(account.parentCode!);
      if (!parentId) {
        console.warn(`Parent not found for ${account.code}: ${account.parentCode}`);
        continue;
      }

      const result = await db
        .insert(accounts)
        .values({
          code: account.code,
          name: account.name,
          type: account.type,
          parentId: parentId,
          level: account.level,
          isSystem: account.isSystem,
          isControl: account.isControl,
          isActive: true,
        })
        .returning({ id: accounts.id });

      if (!result || result.length === 0 || !result[0]) {
        console.warn(`Failed to insert account: ${account.code}`);
        continue;
      }

      const accountId = result[0].id;
      codeToId.set(account.code, accountId);

      // Insert balance
      if (account.balance > 0) {
        const today = new Date().toISOString().split("T")[0] || "2024-01-01";
        await db.insert(accountBalances).values({
          accountId: accountId,
          balanceDate: today,
          balance: String(account.balance),
        });
      }
    }

    console.log(`Seeded ${codeToId.size} accounts successfully!`);
  } catch (error) {
    console.error("Seed failed:", error);
    throw error;
  }
}

// Auto-run when executed directly
seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
