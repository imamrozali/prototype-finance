-- Chart of Accounts Seed Data
-- Run with: psql $DATABASE_URL -f src/db/seed.sql
-- OR: drizzle-kit push dengan custom migration

-- Clear existing data
DELETE FROM account_balances;
DELETE FROM accounts;

-- ASET (Level 0)
INSERT INTO accounts (code, name, type, parent_id, level, is_system, is_control, is_active) VALUES
('100.000', 'ASET', 'ASSET', NULL, 0, true, false, true),
('110.000', 'ASET LANCAR', 'ASSET', (SELECT id FROM accounts WHERE code = '100.000'), 1, true, false, true),
('111.000', 'Kas & Bank', 'ASSET', (SELECT id FROM accounts WHERE code = '110.000'), 2, true, false, true),
('111.001', 'Kas Kantor', 'ASSET', (SELECT id FROM accounts WHERE code = '111.000'), 3, false, false, true),
('111.002', 'Bank BCA', 'ASSET', (SELECT id FROM accounts WHERE code = '111.000'), 3, false, false, true),
('111.003', 'Bank Mandiri', 'ASSET', (SELECT id FROM accounts WHERE code = '111.000'), 3, false, false, true),
('112.000', 'Piutang Usaha', 'ASSET', (SELECT id FROM accounts WHERE code = '110.000'), 2, true, true, true),
('113.000', 'Persediaan', 'ASSET', (SELECT id FROM accounts WHERE code = '110.000'), 2, true, false, true),
('113.001', 'Persediaan Barang Dagang', 'ASSET', (SELECT id FROM accounts WHERE code = '113.000'), 3, false, false, true),
('114.000', 'Pajak Dibayar di Muka', 'ASSET', (SELECT id FROM accounts WHERE code = '110.000'), 2, false, false, true),
('114.001', 'PPN Masukan', 'ASSET', (SELECT id FROM accounts WHERE code = '114.000'), 3, false, false, true),
('120.000', 'ASET TETAP', 'ASSET', (SELECT id FROM accounts WHERE code = '100.000'), 1, true, false, true),
('121.000', 'Tanah dan Bangunan', 'ASSET', (SELECT id FROM accounts WHERE code = '120.000'), 2, false, false, true),
('122.000', 'Kendaraan', 'ASSET', (SELECT id FROM accounts WHERE code = '120.000'), 2, false, false, true),
('128.000', 'Akumulasi Penyusutan', 'ASSET', (SELECT id FROM accounts WHERE code = '120.000'), 2, false, false, true),
('200.000', 'KEWAJIBAN', 'LIABILITY', NULL, 0, true, false, true),
('210.000', 'KEWAJIBAN JANGKA PENDEK', 'LIABILITY', (SELECT id FROM accounts WHERE code = '200.000'), 1, true, false, true),
('211.000', 'Utang Usaha', 'LIABILITY', (SELECT id FROM accounts WHERE code = '210.000'), 2, true, true, true),
('212.000', 'Utang Pajak', 'LIABILITY', (SELECT id FROM accounts WHERE code = '210.000'), 2, false, false, true),
('212.001', 'PPN Keluaran', 'LIABILITY', (SELECT id FROM accounts WHERE code = '212.000'), 3, false, false, true),
('300.000', 'EKUITAS', 'EQUITY', NULL, 0, true, false, true),
('310.000', 'Modal Disetor', 'EQUITY', (SELECT id FROM accounts WHERE code = '300.000'), 1, false, false, true),
('320.000', 'Laba Ditahan', 'EQUITY', (SELECT id FROM accounts WHERE code = '300.000'), 1, false, false, true),
('400.000', 'PENDAPATAN', 'REVENUE', NULL, 0, true, false, true),
('410.000', 'Pendapatan Usaha', 'REVENUE', (SELECT id FROM accounts WHERE code = '400.000'), 1, true, false, true),
('411.000', 'Penjualan Barang', 'REVENUE', (SELECT id FROM accounts WHERE code = '410.000'), 2, false, false, true),
('412.000', 'Penjualan Jasa', 'REVENUE', (SELECT id FROM accounts WHERE code = '410.000'), 2, false, false, true),
('420.000', 'Pendapatan Lain-lain', 'REVENUE', (SELECT id FROM accounts WHERE code = '400.000'), 1, false, false, true),
('500.000', 'BEBAN', 'EXPENSE', NULL, 0, true, false, true),
('510.000', 'Beban Pokok Penjualan', 'EXPENSE', (SELECT id FROM accounts WHERE code = '500.000'), 1, true, false, true),
('511.000', 'Harga Pokok Penjualan', 'EXPENSE', (SELECT id FROM accounts WHERE code = '510.000'), 2, false, false, true),
('520.000', 'Beban Operasional', 'EXPENSE', (SELECT id FROM accounts WHERE code = '500.000'), 1, false, false, true),
('521.000', 'Beban Gaji dan Tunjangan', 'EXPENSE', (SELECT id FROM accounts WHERE code = '520.000'), 2, false, false, true),
('522.000', 'Beban Sewa', 'EXPENSE', (SELECT id FROM accounts WHERE code = '520.000'), 2, false, false, true),
('523.000', 'Beban Utilitas', 'EXPENSE', (SELECT id FROM accounts WHERE code = '520.000'), 2, false, false, true),
('524.000', 'Beban Penyusutan', 'EXPENSE', (SELECT id FROM accounts WHERE code = '520.000'), 2, false, false, true),
('530.000', 'Beban Administrasi dan Umum', 'EXPENSE', (SELECT id FROM accounts WHERE code = '500.000'), 1, false, false, true),
('531.000', 'Beban Kantor', 'EXPENSE', (SELECT id FROM accounts WHERE code = '530.000'), 2, false, false, true),
('532.000', 'Beban Pemasaran', 'EXPENSE', (SELECT id FROM accounts WHERE code = '530.000'), 2, false, false, true);

-- Insert opening balances
INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 50000000 FROM accounts WHERE code = '100.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 25000000 FROM accounts WHERE code = '110.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 20000000 FROM accounts WHERE code = '111.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 5000000 FROM accounts WHERE code = '111.001';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 5000000 FROM accounts WHERE code = '111.002';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 5000000 FROM accounts WHERE code = '111.003';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 20000000 FROM accounts WHERE code = '112.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 20000000 FROM accounts WHERE code = '113.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 5000000 FROM accounts WHERE code = '113.001';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 20000000 FROM accounts WHERE code = '114.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 5000000 FROM accounts WHERE code = '114.001';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 25000000 FROM accounts WHERE code = '120.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 20000000 FROM accounts WHERE code = '121.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 20000000 FROM accounts WHERE code = '122.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 20000000 FROM accounts WHERE code = '128.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 8000000 FROM accounts WHERE code = '200.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 5000000 FROM accounts WHERE code = '210.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 3000000 FROM accounts WHERE code = '211.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 2000000 FROM accounts WHERE code = '212.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 1000000 FROM accounts WHERE code = '212.001';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 50000000 FROM accounts WHERE code = '300.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 40000000 FROM accounts WHERE code = '310.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 10000000 FROM accounts WHERE code = '320.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 100000000 FROM accounts WHERE code = '400.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 80000000 FROM accounts WHERE code = '410.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 60000000 FROM accounts WHERE code = '411.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 20000000 FROM accounts WHERE code = '412.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 20000000 FROM accounts WHERE code = '420.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 75000000 FROM accounts WHERE code = '500.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 40000000 FROM accounts WHERE code = '510.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 35000000 FROM accounts WHERE code = '511.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 25000000 FROM accounts WHERE code = '520.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 15000000 FROM accounts WHERE code = '521.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 5000000 FROM accounts WHERE code = '522.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 3000000 FROM accounts WHERE code = '523.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 2000000 FROM accounts WHERE code = '524.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 10000000 FROM accounts WHERE code = '530.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 5000000 FROM accounts WHERE code = '531.000';

INSERT INTO account_balances (account_id, balance_date, balance)
SELECT id, CURRENT_DATE, 5000000 FROM accounts WHERE code = '532.000';
