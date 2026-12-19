-- ============================================================================
-- DATABASE SCHEMA & DATA AWAL (DUMMY DATA) - SIM-SEKOLAH PRO
-- Akun Admin Default -> Username: admin | Password: Smkmakacca
-- Akun Guru BK Default -> Username: 198203102008012004 | Password: 198203102008012004
-- ============================================================================

CREATE DATABASE IF NOT EXISTS db_sim_sekolah CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_sim_sekolah;

-- 1. Tabel Kelas
CREATE TABLE IF NOT EXISTS tbl_kelas (
    id_kelas INT AUTO_INCREMENT PRIMARY KEY,
    nama_kelas VARCHAR(30) NOT NULL UNIQUE,
    tingkat VARCHAR(10) NOT NULL,
    jurusan VARCHAR(50) DEFAULT 'Umum',
    wali_kelas VARCHAR(100) NULL COMMENT 'Nama wali kelas dari tbl_guru_staf',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Tabel Guru & Staf (Sekaligus Akun Login Pegawai)
CREATE TABLE IF NOT EXISTS tbl_guru_staf (
    id_pegawai INT AUTO_INCREMENT PRIMARY KEY,
    nip VARCHAR(30) NOT NULL UNIQUE,
    nama_lengkap VARCHAR(100) NOT NULL,
    jabatan ENUM('Guru', 'Staf TU', 'Kepala Sekolah', 'Guru BK', 'Panitia PKL') NOT NULL DEFAULT 'Guru',
    role_akses ENUM('Admin', 'Guru', 'Guru BK', 'Kepsek') NOT NULL DEFAULT 'Guru',
    mata_pelajaran VARCHAR(100) NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Tabel Siswa
CREATE TABLE IF NOT EXISTS tbl_siswa (
    id_siswa INT AUTO_INCREMENT PRIMARY KEY,
    nis VARCHAR(20) NOT NULL UNIQUE,
    nisn VARCHAR(20) NULL,
    nama_siswa VARCHAR(100) NOT NULL,
    jenis_kelamin ENUM('L', 'P') NOT NULL DEFAULT 'L',
    id_kelas INT NOT NULL,
    status_aktif ENUM('Aktif', 'Lulus', 'Pindah') NOT NULL DEFAULT 'Aktif',
    alpa_count INT DEFAULT 0 COMMENT 'Jumlah ketidakhadiran alpa',
    password_hash VARCHAR(255) NULL,
    CONSTRAINT fk_siswa_kelas FOREIGN KEY (id_kelas) REFERENCES tbl_kelas(id_kelas) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Tabel Presensi Pegawai (GPS & Swafoto)
CREATE TABLE IF NOT EXISTS tbl_presensi_pegawai (
    id_presensi INT AUTO_INCREMENT PRIMARY KEY,
    id_pegawai INT NOT NULL,
    tanggal DATE NOT NULL,
    jam_datang TIME NULL,
    jam_pulang TIME NULL,
    lat_datang VARCHAR(30) NULL,
    lng_datang VARCHAR(30) NULL,
    status_kehadiran ENUM('Hadir', 'Terlambat', 'Izin', 'Sakit', 'Alpa') DEFAULT 'Hadir',
    foto_swafoto TEXT NULL COMMENT 'Base64 encoded photo',
    CONSTRAINT fk_presensi_pegawai FOREIGN KEY (id_pegawai) REFERENCES tbl_guru_staf(id_pegawai) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Tabel Jadwal PBM
CREATE TABLE IF NOT EXISTS tbl_jadwal_pbm (
    id_jadwal INT AUTO_INCREMENT PRIMARY KEY,
    hari VARCHAR(20) NOT NULL,
    jam_pelajaran VARCHAR(30) NOT NULL,
    id_kelas INT NOT NULL,
    mata_pelajaran VARCHAR(100) NOT NULL,
    id_guru INT NOT NULL,
    CONSTRAINT fk_jadwal_kelas FOREIGN KEY (id_kelas) REFERENCES tbl_kelas(id_kelas) ON DELETE CASCADE,
    CONSTRAINT fk_jadwal_guru FOREIGN KEY (id_guru) REFERENCES tbl_guru_staf(id_pegawai) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Tabel Jurnal Pembelajaran
CREATE TABLE IF NOT EXISTS tbl_jurnal_pbm (
    id_jurnal INT AUTO_INCREMENT PRIMARY KEY,
    tanggal DATE NOT NULL,
    id_kelas INT NOT NULL,
    id_guru INT NOT NULL,
    mata_pelajaran VARCHAR(100) NOT NULL,
    materi TEXT NOT NULL,
    catatan TEXT NULL,
    CONSTRAINT fk_jurnal_kelas FOREIGN KEY (id_kelas) REFERENCES tbl_kelas(id_kelas) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. Tabel Penilaian Siswa (Termasuk ATP)
CREATE TABLE IF NOT EXISTS tbl_nilai_siswa (
    id_nilai INT AUTO_INCREMENT PRIMARY KEY,
    id_siswa INT NOT NULL,
    mata_pelajaran VARCHAR(100) NOT NULL,
    nilai_tugas DECIMAL(5,2) DEFAULT 0,
    nilai_uts DECIMAL(5,2) DEFAULT 0,
    nilai_uas DECIMAL(5,2) DEFAULT 0,
    nilai_atp JSON NULL COMMENT 'Array of ATP values: [{"atp": 1, "nilai": 85}, ...]',
    rata_rata_termasuk_atp DECIMAL(5,2) GENERATED ALWAYS AS (
        CASE 
            WHEN JSON_LENGTH(nilai_atp) > 0 THEN
                ROUND(
                    (nilai_tugas + nilai_uts + nilai_uas + 
                     (SELECT COALESCE(SUM(JSON_EXTRACT(val, '$.nilai')), 0) 
                      FROM JSON_TABLE(nilai_atp, '$[*]' COLUMNS (val JSON PATH '$')) AS jt)
                    ) / (3 + JSON_LENGTH(nilai_atp)), 1
                )
            ELSE
                ROUND((nilai_tugas + nilai_uts + nilai_uas) / 3, 1)
        END
    ) STORED,
    CONSTRAINT fk_nilai_siswa FOREIGN KEY (id_siswa) REFERENCES tbl_siswa(id_siswa) ON DELETE CASCADE,
    UNIQUE KEY unique_nilai_siswa_mapel (id_siswa, mata_pelajaran)
) ENGINE=InnoDB;

-- 8. Tabel Master Data Mata Pelajaran (Mapel)
CREATE TABLE IF NOT EXISTS tbl_mapel (
    id_mapel INT AUTO_INCREMENT PRIMARY KEY,
    kode_mapel VARCHAR(20) NOT NULL UNIQUE,
    nama_mapel VARCHAR(100) NOT NULL,
    kelompok VARCHAR(50) NOT NULL DEFAULT 'Wajib (A)',
    kkm INT NOT NULL DEFAULT 75,
    jam_per_minggu INT NOT NULL DEFAULT 2,
    guru_pengampu VARCHAR(100) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 9. Tabel Catatan Bimbingan Konseling (BK)
CREATE TABLE IF NOT EXISTS tbl_bk_catatan (
    id_catatan INT AUTO_INCREMENT PRIMARY KEY,
    tanggal DATE NOT NULL,
    id_kelas INT NOT NULL,
    nama_siswa VARCHAR(100) NOT NULL,
    id_guru_bk INT NOT NULL,
    catatan TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_bk_kelas FOREIGN KEY (id_kelas) REFERENCES tbl_kelas(id_kelas) ON DELETE CASCADE,
    CONSTRAINT fk_bk_guru FOREIGN KEY (id_guru_bk) REFERENCES tbl_guru_staf(id_pegawai) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 10. Tabel Kalender Akademik
CREATE TABLE IF NOT EXISTS tbl_kalender_akademik (
    id_agenda INT AUTO_INCREMENT PRIMARY KEY,
    tanggal DATE NOT NULL,
    jenis ENUM('Kegiatan', 'Hari Libur') NOT NULL DEFAULT 'Kegiatan',
    keterangan VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 11. Tabel ATP (Alur Tujuan Pembelajaran)
CREATE TABLE IF NOT EXISTS tbl_atp (
    id_atp INT AUTO_INCREMENT PRIMARY KEY,
    jumlah_atp INT NOT NULL DEFAULT 0 COMMENT 'Total ATP 1-10',
    nilai_atp JSON NULL COMMENT 'Array of ATP text: ["ATP 1 text", "ATP 2 text", ...]',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 12. Tabel Aktivitas Harian Guru BK
CREATE TABLE IF NOT EXISTS tbl_aktivitas_harian (
    id_aktivitas INT AUTO_INCREMENT PRIMARY KEY,
    tanggal DATE NOT NULL UNIQUE,
    id_guru_bk INT NOT NULL,
    keliling_kelas BOOLEAN DEFAULT FALSE,
    laporan_temuan BOOLEAN DEFAULT FALSE,
    catatan_laporan TEXT NULL,
    tindak_lanjut BOOLEAN DEFAULT FALSE,
    catatan_tindak_lanjut TEXT NULL,
    foto_dokumentasi TEXT NULL COMMENT 'Base64 encoded photo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_aktivitas_guru FOREIGN KEY (id_guru_bk) REFERENCES tbl_guru_staf(id_pegawai) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================================
-- DATA AWAL (DUMMY DATA)
-- ============================================================================
INSERT INTO tbl_kelas (nama_kelas, tingkat, jurusan, wali_kelas) VALUES 
('X-A', 'X', 'Umum', 'Budi Santoso, S.Pd.'),
('X-B', 'X', 'Umum', 'Siti Aminah, M.Pd.'),
('XI-IPA-1', 'XI', 'MIPA', 'Dra. Hartini');

INSERT INTO tbl_guru_staf (nip, nama_lengkap, jabatan, role_akses, mata_pelajaran, username, password_hash) VALUES
('199502142020121004', 'Rina Marlina, S.E.', 'Staf TU', 'Admin', 'Administrasi Tata Usaha', 'admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('198504122010011005', 'Budi Santoso, S.Pd.', 'Guru', 'Guru', 'Matematika Wajib', '198504122010011005', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('197508172000031004', 'Dr. H. Ahmad Hidayat, M.Pd.', 'Kepala Sekolah', 'Kepsek', 'Manajemen Sekolah', '197508172000031004', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('198203102008012004', 'Dra. Hartini', 'Guru BK', 'Guru BK', 'Bimbingan Konseling', '198203102008012004', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('199007212015032008', 'Siti Aminah, M.Pd.', 'Guru', 'Guru', 'Bahasa Inggris', '199007212015032008', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

INSERT INTO tbl_siswa (nis, nisn, nama_siswa, jenis_kelamin, id_kelas, alpa_count) VALUES
('2026001', '0081234501', 'Andi Pratama', 'L', 1, 0),
('2026002', '0081234502', 'Bella Safira', 'P', 1, 0),
('2026003', '0081234503', 'Eko Saputra', 'L', 2, 5),
('2026004', '0081234504', 'Dina Maharani', 'P', 3, 1);

INSERT INTO tbl_mapel (kode_mapel, nama_mapel, kelompok, kkm, jam_per_minggu, guru_pengampu) VALUES
('MP-01', 'Matematika Wajib', 'Wajib (A)', 75, 4, 'Budi Santoso, S.Pd.'),
('MP-02', 'Bahasa Inggris', 'Wajib (A)', 78, 3, 'Siti Aminah, M.Pd.'),
('MP-03', 'Bimbingan Konseling', 'Pengembangan Diri', 80, 2, 'Dra. Hartini');

INSERT INTO tbl_jadwal_pbm (hari, jam_pelajaran, id_kelas, mata_pelajaran, id_guru) VALUES
('Senin', '07:00 - 07:45', 1, 'Upacara Bendera', 2),
('Senin', '07:45 - 09:15', 1, 'Matematika Wajib', 2),
('Senin', '09:30 - 11:00', 2, 'Bahasa Inggris', 5);

INSERT INTO tbl_bk_catatan (tanggal, id_kelas, nama_siswa, id_guru_bk, catatan) VALUES
('2026-12-02', 1, 'Andi Pratama', 4, 'Menunjukkan kedisiplinan dan keaktifan yang baik. Perlu ditingkatkan pada aspek kepercayaan diri saat presentasi di depan kelas.'),
('2026-12-01', 2, 'Eko Saputra', 4, 'Mengalami penurunan motivasi belajar. Sudah dilakukan sesi konseling pribadi dan koordinasi dengan wali kelas untuk pendampingan.');

INSERT INTO tbl_kalender_akademik (tanggal, jenis, keterangan) VALUES
('2026-12-05', 'Kegiatan', 'Upacara Bendera & Senam Pagi'),
('2026-12-25', 'Hari Libur', 'Hari Raya Natal'),
('2027-01-01', 'Hari Libur', 'Tahun Baru 2027');

INSERT INTO tbl_atp (jumlah_atp, nilai_atp) VALUES
(3, '["Alur Tujuan Pembelajaran 1: Memahami konsep dasar...", "Alur Tujuan Pembelajaran 2: Menerapkan konsep...", "Alur Tujuan Pembelajaran 3: Mengevaluasi hasil..."]');

INSERT INTO tbl_aktivitas_harian (tanggal, id_guru_bk, keliling_kelas, laporan_temuan, catatan_laporan, tindak_lanjut, catatan_tindak_lanjut) VALUES
('2026-12-02', 4, TRUE, TRUE, 'Siswa aktif dalam PBM Matematika. Tidak ada masalah.', TRUE, 'Koordinasi dengan wali kelas untuk follow up motivasi belajar.');

-- Penilaian Siswa (Termasuk ATP)
INSERT INTO tbl_nilai_siswa (id_siswa, mata_pelajaran, nilai_tugas, nilai_uts, nilai_uas, nilai_atp) VALUES
(1, 'Matematika Wajib', 88, 85, 85, '[{"atp": 1, "nilai": 90}, {"atp": 2, "nilai": 87}, {"atp": 3, "nilai": 88}]'),
(2, 'Matematika Wajib', 92, 90, 90, '[{"atp": 1, "nilai": 92}, {"atp": 2, "nilai": 91}, {"atp": 3, "nilai": 90}]'),
(3, 'Matematika Wajib', 84, 86, 86, '[{"atp": 1, "nilai": 85}, {"atp": 2, "nilai": 86}, {"atp": 3, "nilai": 84}]'),
(4, 'Matematika Wajib', 90, 88, 88, '[{"atp": 1, "nilai": 89}, {"atp": 2, "nilai": 88}, {"atp": 3, "nilai": 90}]'),
(1, 'Bahasa Inggris', 88, 85, 85, '[{"atp": 1, "nilai": 88}, {"atp": 2, "nilai": 87}, {"atp": 3, "nilai": 86}]'),
(2, 'Bahasa Inggris', 92, 90, 90, '[{"atp": 1, "nilai": 91}, {"atp": 2, "nilai": 90}, {"atp": 3, "nilai": 89}]'),
(3, 'Bahasa Inggris', 84, 86, 86, '[{"atp": 1, "nilai": 85}, {"atp": 2, "nilai": 84}, {"atp": 3, "nilai": 83}]'),
(4, 'Bahasa Inggris', 90, 88, 88, '[{"atp": 1, "nilai": 89}, {"atp": 2, "nilai": 88}, {"atp": 3, "nilai": 90}]');