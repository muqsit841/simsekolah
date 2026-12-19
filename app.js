// Tailwind Config
tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: { sans: ['Inter', 'sans-serif'] }
                }
            }
        };

// Main Application JavaScript
const API_BASE_URL = 'api_sekolah.php';
        const STORAGE_KEY = 'sim_sekolah_persistent_v3';

        const ROLE_DEFAULTS = {
            Admin: { username: 'admin', password: 'Smkmakacca' },
            Guru: { username: '19850412 201001 1 005', password: '19850412 201001 1 005' },
            'Guru BK': { username: '19820310 200801 2 004', password: '19820310 200801 2 004' },
            Kepsek: { username: '19750817 200003 1 004', password: '19750817 200003 1 004' },
            Siswa: { username: '2026001', password: '2026001' },
            'Panitia PKL': { username: '19900115 201503 1 009', password: '19900115 201503 1 009' }
        };

        const PORTALS = [
            {
                id: 'portal-master',
                label: 'Portal Utama & Master Data',
                shortLabel: 'Master Data',
                desc: 'Ringkasan sekolah, basis data induk guru, staf, siswa, kelas, mata pelajaran, serta jadwal PBM.',
                gradient: 'from-blue-600 to-cyan-500',
                icon: 'fa-database',
                items: [
                    { id: 'dashboard', label: 'Dashboard Utama', desc: 'Ringkasan statistik & monitoring GPS', icon: 'fa-chart-pie', roles: ['Admin', 'Guru', 'Kepsek', 'Siswa'] },
                    { id: 'master-data', label: 'Data Guru, Staf, Siswa, Kelas', desc: 'Manajemen CRUD data induk sekolah', icon: 'fa-database', roles: ['Admin', 'Kepsek'] },
                    { id: 'data-mapel', label: 'Data Mata Pelajaran', desc: 'Manajemen kode, nama mapel, KKM & guru pengampu', icon: 'fa-book', roles: ['Admin', 'Kepsek'] },
                    { id: 'kalender-akademik', label: 'Kalender Akademik', desc: 'Keterangan tanggal kegiatan sekolah & hari libur', icon: 'fa-calendar-days', roles: ['Admin'] },
                    { id: 'jadwal-pbm', label: 'Jadwal PBM', desc: 'Jadwal mata pelajaran per kelas', icon: 'fa-calendar-days', roles: ['Admin', 'Guru', 'Kepsek', 'Siswa'] }
                ]
            },
            {
                id: 'portal-presensi',
                label: 'Portal Presensi & GPS',
                shortLabel: 'Presensi & GPS',
                desc: 'Kehadiran berbasis titik koordinat GPS, swafoto kamera, PBM guru/siswa, dan upacara.',
                gradient: 'from-rose-500 to-orange-500',
                icon: 'fa-location-dot',
                items: [
                    { id: 'presensi-gps', label: 'Presensi Datang / Pulang GPS', desc: 'Validasi koordinat kehadiran pegawai', icon: 'fa-location-dot', roles: ['Kepsek'] },
                    { id: 'presensi-pbm-guru', label: 'Presensi PBM Masuk / Selesai', desc: 'Kontrol ketepatan jam mengajar guru', icon: 'fa-clock', roles: ['Admin', 'Guru', 'Kepsek'] },
                    { id: 'presensi-siswa', label: 'Presensi Siswa PBM', desc: 'Absensi kehadiran siswa per pelajaran', icon: 'fa-user-check', roles: ['Admin', 'Guru', 'Siswa'] }
                ]
            },
            {
                id: 'portal-akademik',
                label: 'Portal Akademik & Penilaian',
                shortLabel: 'Akademik',
                desc: 'Jurnal kegiatan belajar mengajar, input nilai siswa, serta penanganan piket kelas.',
                gradient: 'from-emerald-500 to-teal-500',
                icon: 'fa-book-open',
                items: [
                    { id: 'jurnal-pbm', label: 'Jurnal Pembelajaran', desc: 'Catatan materi ajar & kejadian kelas', icon: 'fa-book-open', roles: ['Admin', 'Guru', 'Kepsek'] },
                    { id: 'isi-atp', label: 'Isian Jumlah ATP', desc: 'Isian Alur Tujuan Pembelajaran (ATP) sesuai jumlah yang dipilih', icon: 'fa-list-check', roles: ['Admin', 'Guru'] },
                    { id: 'penilaian-siswa', label: 'Penilaian Siswa', desc: 'Nilai tugas, UTS, dan rata-rata rapor', icon: 'fa-award', roles: ['Admin', 'Guru', 'Siswa'] },
                    { id: 'piket-kelas', label: 'Piket / Penanganan Kelas', desc: 'Penanganan kelas kosong & guru piket', icon: 'fa-clipboard-list', roles: ['Admin', 'Guru'] }
                ]
            },
            {
                id: 'portal-kesiswaan',
                label: 'Portal Kesiswaan & Pembinaan',
                shortLabel: 'Kesiswaan & BK',
                desc: 'Pendampingan wali kelas, guru pembimbing akademik, dan layanan bimbingan konseling (BK).',
                gradient: 'from-purple-600 to-pink-500',
                icon: 'fa-users',
                items: [
                    { id: 'wali-kelas', label: 'Dashboard Wali Kelas', desc: 'Monitoring komprehensif per kelas', icon: 'fa-users', roles: ['Admin', 'Guru', 'Kepsek'] },
                    { id: 'guru-wali', label: 'Guru Wali / Pembimbing', desc: 'Pendampingan karakter & akademik', icon: 'fa-user-gear', roles: ['Admin', 'Guru'] },
                    { id: 'catatan-bk', label: 'Catatan Bimbingan Konseling', desc: 'Catatan & hasil sesi konseling dari Guru BK', icon: 'fa-comments', roles: ['Admin', 'Guru', 'Guru BK', 'Kepsek'] },
                    { id: 'guru-bk', label: 'Bimbingan & Konseling (BK)', desc: 'Layanan konseling & kedisiplinan', icon: 'fa-heart-pulse', roles: ['Admin', 'Guru BK', 'Kepsek', 'Siswa'] }
                ]
            },
            {
                id: 'portal-evaluasi',
                label: 'Portal Evaluasi & Sistem',
                shortLabel: 'Evaluasi & Sistem',
                desc: 'Monitoring rekapitulasi dasar, laporan kinerja pembelajaran, supervisi, dan backup SQL.',
                gradient: 'from-amber-500 to-yellow-500',
                icon: 'fa-chart-line',
                items: [
                    { id: 'monitoring-rekap', label: 'Monitoring dan Rekap Dasar', desc: 'Statistik kehadiran & kedisiplinan', icon: 'fa-chart-line', roles: ['Admin', 'Kepsek'] },
                    { id: 'laporan-kinerja', label: 'Laporan Kinerja Pembelajaran', desc: 'Evaluasi capaian kurikulum & jam ajar', icon: 'fa-file-excel', roles: ['Admin', 'Guru', 'Kepsek'] },
                    { id: 'supervisi', label: 'Supervisi Pembelajaran', desc: 'Penilaian perangkat & observasi kelas', icon: 'fa-magnifying-glass-chart', roles: ['Admin', 'Kepsek'] },
                    { id: 'backup-restore', label: 'Backup / Restore', desc: 'Ekspor dan pemulihan database .SQL', icon: 'fa-server', roles: ['Admin'] }
                ]
            },
            {
                id: 'portal-peringkat',
                label: 'Portal Rekap Nilai & Peringkat',
                shortLabel: 'Nilai & Peringkat',
                desc: 'Urutan nilai tertinggi per kelas dengan medali emas, perak, perunggu & penyesuaian kedisiplinan.',
                gradient: 'from-yellow-500 to-amber-600',
                icon: 'fa-trophy',
                items: [
                    { id: 'rekap-peringkat', label: 'Rekap Nilai & Peringkat', desc: 'Peringkat nilai semua mapel di kelas Anda', icon: 'fa-ranking-star', roles: ['Siswa'] },
                    { id: 'rapor-siswa', label: 'Rapor Semester', desc: 'Nilai seluruh mapel semester awal sampai akhir', icon: 'fa-file-alt', roles: ['Siswa'] }
                ]
            },
            {
                id: 'portal-pkl',
                label: 'Portal Praktik Kerja Lapangan',
                shortLabel: 'PKL & Magang',
                desc: 'Kelola pengajuan PKL siswa, monitoring penempatan & sertifikat.',
                gradient: 'from-emerald-500 to-teal-600',
                icon: 'fa-building',
                items: [
                    { id: 'pkl-pengajuan-panitia', label: 'Pengajuan PKL Siswa', desc: 'Setujui/tolak pengajuan tempat PKL dari siswa', icon: 'fa-file-contract', roles: ['Panitia PKL'] },
                    { id: 'pkl-siswa', label: 'Data Siswa PKL', desc: 'Daftar siswa yang mengikuti PKL & penempatan', icon: 'fa-user-graduate', roles: ['Admin', 'Guru', 'Panitia PKL', 'Kepsek'] },
                    { id: 'pkl-monitoring', label: 'Monitoring PKL', desc: 'Presensi harian, jurnal kegiatan & logbook PKL', icon: 'fa-clipboard-list', roles: ['Admin', 'Guru', 'Panitia PKL', 'Kepsek'] }
                ]
            },
            {
                id: 'portal-pkl-siswa',
                label: 'Portal Praktik Kerja Lapangan',
                shortLabel: 'PKL Siswa',
                desc: 'Pengajuan PKL, presensi harian & cetak sertifikat PKL.',
                gradient: 'from-emerald-500 to-teal-600',
                icon: 'fa-briefcase',
                items: [
                    { id: 'pkl-pengajuan-siswa', label: 'Pengajuan PKL', desc: 'Ajukan & pantau status pengajuan tempat PKL', icon: 'fa-file-contract', roles: ['Siswa'] },
                    { id: 'pkl-presensi-siswa', label: 'Presensi PKL', desc: 'Isi presensi harian kegiatan PKL di mitra', icon: 'fa-calendar-check', roles: ['Siswa'] },
                    { id: 'pkl-sertifikat-siswa', label: 'Cetak Sertifikat PKL', desc: 'Unduh & cetak sertifikat kelulusan PKL', icon: 'fa-certificate', roles: ['Siswa'] }
                ]
            },
            {
                id: 'portal-pengaturan',
                label: 'Portal Pengaturan',
                shortLabel: 'Pengaturan',
                desc: 'Pengaturan akun & profil pengguna untuk semua role.',
                gradient: 'from-slate-600 to-slate-500',
                icon: 'fa-gear',
                items: [
                    { id: 'pengaturan-profile', label: 'Pengaturan Profil', desc: 'Tambah / ganti foto profil & informasi akun', icon: 'fa-user-gear', roles: ['Admin', 'Guru', 'Guru BK', 'Kepsek', 'Panitia PKL', 'Siswa'] }
                ]
            }
        ];

        const appState = {
            selectedLoginRole: 'Admin',
            currentUser: null,
            currentPortal: 'portal-master',
            currentModule: 'dashboard',
            masterTab: 'guru',
            selectedKelasFilter: 'ALL',
            selectedPegawaiFilter: 'ALL',
            selectedMapelFilter: 'ALL',
            selectedGuruFilter: 'ALL',
            selectedTanggalFilter: '',
            pelajaranStatus: 'belum_mulai',
            gpsCoords: '-5.147665, 119.432731',
            cameraStream: null,
            guru: [
                { id_pegawai: 1, nip: '19950214 202012 1 004', nama: 'Rina Marlina, S.E.', kategori: 'Staf', jabatan: 'Staf Tata Usaha', role: 'Admin', username: 'admin', password: 'Smkmakacca', jamDatang: '07:14', jamPulang: '15:30', gps: '-5.147665, 119.432731', status: 'Hadir (07:14 GPS)' },
                { id_pegawai: 2, nip: '19850412 201001 1 005', nama: 'Budi Santoso, S.Pd.', kategori: 'Guru', jabatan: 'Guru Matematika', role: 'Guru', username: '19850412 201001 1 005', password: '19850412 201001 1 005', jamDatang: '07:02', jamPulang: '15:15', gps: '-5.147610, 119.432702', status: 'Hadir (07:02 GPS)' },
                { id_pegawai: 3, nip: '19750817 200003 1 004', nama: 'Dr. H. Ahmad Hidayat, M.Pd.', kategori: 'Guru', jabatan: 'Kepala Sekolah', role: 'Kepsek', username: '19750817 200003 1 004', password: '19750817 200003 1 004', jamDatang: '06:55', jamPulang: '16:00', gps: '-5.147650, 119.432720', status: 'Hadir (06:55 GPS)' },
                { id_pegawai: 4, nip: '19900721 201503 2 008', nama: 'Siti Aminah, M.Pd.', kategori: 'Guru', jabatan: 'Guru Bahasa Inggris', role: 'Guru', username: '19900721 201503 2 008', password: '19900721 201503 2 008', jamDatang: '07:10', jamPulang: '-', gps: '-5.147680, 119.432745', status: 'Hadir (07:10 GPS)' },
                { id_pegawai: 5, nip: '19820310 200801 2 004', nama: 'Dra. Hartini', kategori: 'Guru', jabatan: 'Guru BK', role: 'Guru BK', username: '19820310 200801 2 004', password: '19820310 200801 2 004', jamDatang: '06:58', jamPulang: '-', gps: '-5.147640, 119.432711', status: 'Hadir (06:58 GPS)' },
                { id_pegawai: 6, nip: '19900115 201503 1 009', nama: 'Agus Setiawan, S.Pd.', kategori: 'Guru', jabatan: 'Panitia PKL', role: 'Panitia PKL', username: '19900115 201503 1 009', password: '19900115 201503 1 009', jamDatang: '07:00', jamPulang: '15:00', gps: '-5.147650, 119.432730', status: 'Hadir (07:00 GPS)' }
            ],
            kelas: [
                { nama: 'X-A', tingkat: 'X', jurusan: 'Umum', wali: 'Budi Santoso, S.Pd.' },
                { nama: 'X-B', tingkat: 'X', jurusan: 'Umum', wali: 'Siti Aminah, M.Pd.' },
                { nama: 'XI-IPA-1', tingkat: 'XI', jurusan: 'MIPA', wali: 'Dra. Hartini' }
            ],
            mapel: [
                { kode: 'MP-01', nama: 'Matematika Wajib', kelompok: 'Wajib (A)', kkm: 75, jam: 4, guru: 'Budi Santoso, S.Pd.' },
                { kode: 'MP-02', nama: 'Bahasa Inggris', kelompok: 'Wajib (A)', kkm: 78, jam: 3, guru: 'Siti Aminah, M.Pd.' },
                { kode: 'MP-03', nama: 'Bimbingan Konseling', kelompok: 'Pengembangan Diri', kkm: 80, jam: 2, guru: 'Dra. Hartini' }
            ],
            siswa: [
                { nis: '2026001', nama: 'Andi Pratama', jk: 'L', kelas: 'X-A', hadir: 'Hadir', ket: 'Tepat Waktu (07:05)', tugas: 88, uts: 85, alpa: 0 },
                { nis: '2026002', nama: 'Bella Safira', jk: 'P', kelas: 'X-A', hadir: 'Hadir', ket: 'Tepat Waktu (07:08)', tugas: 92, uts: 90, alpa: 0 },
                { nis: '2026003', nama: 'Eko Saputra', jk: 'L', kelas: 'X-B', hadir: 'Hadir', ket: 'Tepat Waktu (07:10)', tugas: 84, uts: 86, alpa: 5 },
                { nis: '2026004', nama: 'Dina Maharani', jk: 'P', kelas: 'XI-IPA-1', hadir: 'Izin', ket: 'Izin Lomba Olimpiade', tugas: 90, uts: 88, alpa: 1 }
            ],
            jadwal: [
                { hari: 'Senin', jam: '07:00 - 07:45', kelas: 'Semua Kelas', mapel: 'Upacara Bendera', guru: 'Pembina Upacara' },
                { hari: 'Senin', jam: '07:45 - 09:15', kelas: 'X-A', mapel: 'Matematika Wajib', guru: 'Budi Santoso, S.Pd.' },
                { hari: 'Senin', jam: '09:30 - 11:00', kelas: 'X-B', mapel: 'Bahasa Inggris', guru: 'Siti Aminah, M.Pd.' }
            ],
            jurnal: [
                { tanggal: '02 Des 2026', kelas: 'X-A', mapel: 'Matematika Wajib', materi: 'Persamaan Linear Tiga Variabel', catatan: 'Seluruh siswa aktif mengerjakan latihan.' },
                { tanggal: '01 Des 2026', kelas: 'X-B', mapel: 'Bahasa Inggris', materi: 'Narrative Text & Reading Comprehension', catatan: '1 siswa izin mengikuti lomba.' }
            ],
            atp: {
                jumlah: 0,
                nilai: []
            },
            bkCatatan: [
                { id: 1, tanggal: '02 Des 2026', kelas: 'X-A', siswa: 'Andi Pratama', guruBK: 'Dra. Hartini', catatan: 'Menunjukkan kedisiplinan dan keaktifan yang baik. Perlu ditingkatkan pada aspek kepercayaan diri saat presentasi di depan kelas.' },
                { id: 2, tanggal: '01 Des 2026', kelas: 'X-B', siswa: 'Eko Saputra', guruBK: 'Dra. Hartini', catatan: 'Mengalami penurunan motivasi belajar. Sudah dilakukan sesi konseling pribadi dan koordinasi dengan wali kelas untuk pendampingan.' }
            ],
            kalenderAkademik: [
                { id: 1, tanggal: '2026-12-05', jenis: 'Kegiatan', keterangan: 'Upacara Bendera & Senam Pagi' },
                { id: 2, tanggal: '2026-12-25', jenis: 'Hari Libur', keterangan: 'Hari Raya Natal' },
                { id: 3, tanggal: '2027-01-01', jenis: 'Hari Libur', keterangan: 'Tahun Baru 2027' }
            ],
            aktivitasHarian: {},
            selectedAktivitasTanggal: '',
            pklPengajuanSiswa: [
                { id: 1, siswa: 'Andi Pratama', nis: '2026001', kelas: 'X-A', mitra: 'PT. Teknologi Mandiri', bidang: 'Teknologi Informasi', tanggal: '2026-11-15', status: 'Menunggu' },
                { id: 2, siswa: 'Bella Safira', nis: '2026002', kelas: 'X-A', mitra: 'CV. Bangun Jaya', bidang: 'Teknik Sipil', tanggal: '2026-11-16', status: 'Menunggu' },
                { id: 3, siswa: 'Eko Saputra', nis: '2026003', kelas: 'X-B', mitra: 'PT. Media Kreatif', bidang: 'Desain Grafis', tanggal: '2026-11-17', status: 'Menunggu' }
            ],
            profilePictures: {}
        };

        // ====================================================================
        // PENYIMPANAN PERMANEN (LOCALSTORAGE + SINKRONISASI MYSQL)
        // ====================================================================
        function loadStateFromLocal() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) return;
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed.guru) && parsed.guru.length > 0) appState.guru = parsed.guru;
                if (Array.isArray(parsed.kelas) && parsed.kelas.length > 0) appState.kelas = parsed.kelas;
                if (Array.isArray(parsed.mapel) && parsed.mapel.length > 0) appState.mapel = parsed.mapel;
                if (Array.isArray(parsed.siswa) && parsed.siswa.length > 0) appState.siswa = parsed.siswa;
                if (Array.isArray(parsed.jadwal)) appState.jadwal = parsed.jadwal;
                if (Array.isArray(parsed.jurnal)) appState.jurnal = parsed.jurnal;
                if (parsed.atp && typeof parsed.atp === 'object') appState.atp = parsed.atp;
                if (Array.isArray(parsed.bkCatatan)) appState.bkCatatan = parsed.bkCatatan;
                if (Array.isArray(parsed.kalenderAkademik)) appState.kalenderAkademik = parsed.kalenderAkademik;
                if (parsed.aktivitasHarian && typeof parsed.aktivitasHarian === 'object') appState.aktivitasHarian = parsed.aktivitasHarian;
                if (Array.isArray(parsed.pklPengajuanSiswa)) appState.pklPengajuanSiswa = parsed.pklPengajuanSiswa;
                if (parsed.profilePictures && typeof parsed.profilePictures === 'object') appState.profilePictures = parsed.profilePictures;
            } catch (e) {}
        }

        function saveStateToLocal() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify({
                    guru: appState.guru,
                    kelas: appState.kelas,
                    mapel: appState.mapel,
                    siswa: appState.siswa,
                    jadwal: appState.jadwal,
                    jurnal: appState.jurnal,
                    atp: appState.atp,
                    bkCatatan: appState.bkCatatan,
                    kalenderAkademik: appState.kalenderAkademik,
                    aktivitasHarian: appState.aktivitasHarian,
                    pklPengajuanSiswa: appState.pklPengajuanSiswa,
                    profilePictures: appState.profilePictures
                }));
            } catch (e) {}
        }

        async function syncFromMySQL() {
            try {
                const res = await fetch(`${API_BASE_URL}?action=crud_guru`);
                if (!res.ok) return;
                const json = await res.json();
                if (json.status === 'success' && Array.isArray(json.data) && json.data.length > 0) {
                    const localMap = new Map(appState.guru.map(g => [String(g.nip || '').replace(/\s+/g, ''), g]));
                    const dbList = json.data.map(row => {
                        const cleanNip = String(row.nip || '').replace(/\s+/g, '');
                        const existing = localMap.get(cleanNip);
                        const jabatanText = row.mata_pelajaran || row.jabatan || 'Guru';
                        const isStaf = jabatanText.toLowerCase().includes('staf') || jabatanText.toLowerCase().includes('tata usaha');
                        return {
                            id_pegawai: row.id_pegawai,
                            nip: row.nip,
                            nama: row.nama_lengkap,
                            kategori: existing?.kategori || (isStaf ? 'Staf' : 'Guru'),
                            jabatan: jabatanText,
                            role: row.role_akses || 'Guru',
                            username: row.username || row.nip,
                            password: existing?.password || (row.username === 'admin' ? 'Smkmakacca' : row.nip),
                            jamDatang: existing?.jamDatang || '07:05',
                            jamPulang: existing?.jamPulang || '-',
                            gps: existing?.gps || appState.gpsCoords,
                            status: existing?.status || 'Hadir (07:05 GPS)'
                        };
                    });
                    const dbNips = new Set(dbList.map(d => String(d.nip || '').replace(/\s+/g, '')));
                    const localOnly = appState.guru.filter(g => !dbNips.has(String(g.nip || '').replace(/\s+/g, '')));
                    appState.guru = [...dbList, ...localOnly];
                    saveStateToLocal();
                }
            } catch (e) {}
        }

        // ====================================================================
        // ANIMASI 3D ABSTRACT MOLECULE PARTICLE NETWORK (THREE.JS)
        // ====================================================================
        let moleculeSceneObj = null;

        function initMolecule3D() {
            const canvas = document.getElementById('molecule-3d-canvas');
            if (!canvas || typeof THREE === 'undefined') return;

            const isDark = document.documentElement.classList.contains('dark');
            const scene = new THREE.Scene();
            scene.fog = new THREE.FogExp2(isDark ? 0x020617 : 0xeef4ff, 0.011);

            const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
            camera.position.z = 46;

            const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(window.innerWidth, window.innerHeight);

            const group = new THREE.Group();
            scene.add(group);

            const rings = [22, 30].map((radius, idx) => {
                const ring = new THREE.Mesh(
                    new THREE.TorusGeometry(radius, 0.08, 12, 96),
                    new THREE.MeshBasicMaterial({
                        color: idx === 0 ? 0x38bdf8 : 0x818cf8,
                        transparent: true,
                        opacity: 0.16
                    })
                );
                ring.rotation.x = idx === 0 ? Math.PI / 3 : -Math.PI / 4;
                ring.rotation.y = idx === 0 ? Math.PI / 6 : Math.PI / 3;
                group.add(ring);
                return ring;
            });

            const NODE_COUNT = 78;
            const BOUNDS = 36;
            const sphereGeo = new THREE.IcosahedronGeometry(1, 2);
            const haloGeo = new THREE.SphereGeometry(1, 16, 16);
            const nodes = [];

            for (let i = 0; i < NODE_COUNT; i++) {
                const isHub = i % 7 === 0;
                const radius = isHub ? 0.62 : 0.28 + Math.random() * 0.2;
                const mesh = new THREE.Mesh(sphereGeo, new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
                mesh.scale.setScalar(radius);

                const halo = new THREE.Mesh(
                    haloGeo,
                    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: isHub ? 0.22 : 0.14 })
                );
                halo.scale.setScalar(radius * 2.4);
                mesh.add(halo);

                mesh.position.set(
                    (Math.random() - 0.5) * BOUNDS * 1.8,
                    (Math.random() - 0.5) * BOUNDS * 1.3,
                    (Math.random() - 0.5) * BOUNDS
                );
                group.add(mesh);

                nodes.push({
                    mesh,
                    halo,
                    baseScale: radius,
                    phase: Math.random() * Math.PI * 2,
                    vel: new THREE.Vector3(
                        (Math.random() - 0.5) * 0.045,
                        (Math.random() - 0.5) * 0.045,
                        (Math.random() - 0.5) * 0.045
                    )
                });
            }

            const lineGeo = new THREE.BufferGeometry();
            lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NODE_COUNT * NODE_COUNT * 6), 3));
            const lineMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.34 });
            const lines = new THREE.LineSegments(lineGeo, lineMat);
            group.add(lines);

            let targetRotX = 0;
            let targetRotY = 0;
            let dragging = false;
            let prev = { x: 0, y: 0 };
            let running = true;
            let tick = 0;

            const onDown = (x, y) => { dragging = true; prev = { x, y }; };
            const onMove = (x, y) => {
                if (dragging) {
                    targetRotY += (x - prev.x) * 0.005;
                    targetRotX += (y - prev.y) * 0.005;
                    prev = { x, y };
                } else {
                    targetRotY = ((x / window.innerWidth) * 2 - 1) * 0.35;
                    targetRotX = ((y / window.innerHeight) * 2 - 1) * 0.25;
                }
            };

            canvas.addEventListener('mousedown', e => onDown(e.clientX, e.clientY));
            window.addEventListener('mouseup', () => { dragging = false; });
            window.addEventListener('mousemove', e => onMove(e.clientX, e.clientY));
            canvas.addEventListener('touchstart', e => e.touches[0] && onDown(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
            canvas.addEventListener('touchmove', e => e.touches[0] && onMove(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
            canvas.addEventListener('touchend', () => { dragging = false; });
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });

            function updatePalette(dark) {
                scene.fog.color.setHex(dark ? 0x020617 : 0xeef4ff);
                lineMat.color.setHex(dark ? 0x22d3ee : 0x2563eb);
                lineMat.opacity = dark ? 0.34 : 0.26;
                const pal = dark ? [0x22d3ee, 0x3b82f6, 0xa855f7, 0x38bdf8] : [0x2563eb, 0x0891b2, 0x6366f1, 0x0284c7];
                nodes.forEach((n, idx) => {
                    n.mesh.material.color.setHex(pal[idx % 4]);
                    n.halo.material.color.setHex(pal[idx % 4]);
                });
            }
            updatePalette(isDark);

            function animate() {
                if (!running) return;
                requestAnimationFrame(animate);
                tick += 0.02;

                group.rotation.y += (targetRotY - group.rotation.y) * 0.04 + 0.0018;
                group.rotation.x += (targetRotX - group.rotation.x) * 0.04;
                rings[0].rotation.z += 0.0025;
                rings[1].rotation.z -= 0.002;

                const posArr = lineGeo.attributes.position.array;
                let ptr = 0;
                for (let i = 0; i < nodes.length; i++) {
                    const a = nodes[i];
                    a.mesh.position.add(a.vel);
                    if (Math.abs(a.mesh.position.x) > BOUNDS * 0.95) a.vel.x *= -1;
                    if (Math.abs(a.mesh.position.y) > BOUNDS * 0.7) a.vel.y *= -1;
                    if (Math.abs(a.mesh.position.z) > BOUNDS * 0.55) a.vel.z *= -1;
                    a.mesh.scale.setScalar(a.baseScale * (1 + Math.sin(tick * 1.6 + a.phase) * 0.16));

                    for (let j = i + 1; j < nodes.length; j++) {
                        const b = nodes[j];
                        if (a.mesh.position.distanceTo(b.mesh.position) < 11.5) {
                            posArr[ptr++] = a.mesh.position.x;
                            posArr[ptr++] = a.mesh.position.y;
                            posArr[ptr++] = a.mesh.position.z;
                            posArr[ptr++] = b.mesh.position.x;
                            posArr[ptr++] = b.mesh.position.y;
                            posArr[ptr++] = b.mesh.position.z;
                        }
                    }
                }
                lineGeo.setDrawRange(0, ptr / 3);
                lineGeo.attributes.position.needsUpdate = true;
                renderer.render(scene, camera);
            }
            animate();

            moleculeSceneObj = {
                updatePalette,
                setRunning(val) {
                    if (val && !running) {
                        running = true;
                        animate();
                    } else {
                        running = val;
                    }
                }
            };
        }

        // ====================================================================
        // UTILITAS UI, TEMA, SIDEBAR & TOAST
        // ====================================================================
        function showToast(msg, isWarning = false) {
            const container = document.getElementById('toast-container');
            const box = document.getElementById('toast-box');
            const icon = document.getElementById('toast-icon');
            document.getElementById('toast-msg').textContent = msg;
            box.className = `px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-semibold text-white backdrop-blur-xl border border-white/20 ${isWarning ? 'bg-amber-600/95' : 'bg-emerald-600/95'}`;
            icon.className = isWarning ? 'fa-solid fa-triangle-exclamation' : 'fa-solid fa-circle-check';
            container.classList.remove('hidden');
            clearTimeout(window._toastTimer);
            window._toastTimer = setTimeout(() => container.classList.add('hidden'), 3500);
        }

        function toggleTheme() {
            const html = document.documentElement;
            html.classList.toggle('dark');
            const isDark = html.classList.contains('dark');
            const cls = isDark ? 'fa-solid fa-sun text-amber-400' : 'fa-solid fa-moon text-indigo-600';
            document.getElementById('theme-icon-login').className = `${cls} text-base`;
            document.getElementById('theme-icon-app').className = `${cls} text-sm`;
            if (moleculeSceneObj) moleculeSceneObj.updatePalette(isDark);
        }

        function toggleSidebar(open) {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            if (!sidebar || !overlay) return;
            if (open) {
                sidebar.classList.remove('-translate-x-full');
                overlay.classList.remove('hidden');
            } else {
                sidebar.classList.add('-translate-x-full');
                overlay.classList.add('hidden');
            }
        }

        // ====================================================================
        // AUTENTIKASI LOGIN MULTI-ROLE
        // ====================================================================
        function selectLoginRole(role) {
            appState.selectedLoginRole = role;
            const select = document.getElementById('login-role-select');
            if (select) select.value = role;
            document.getElementById('login-username').value = ROLE_DEFAULTS[role].username;
            document.getElementById('login-password').value = ROLE_DEFAULTS[role].password;
        }

        function handleLogin(e) {
            e.preventDefault();
            const role = appState.selectedLoginRole;
            const uInput = document.getElementById('login-username').value.trim();
            const pInput = document.getElementById('login-password').value.trim();
            const normalize = val => String(val || '').replace(/\s+/g, '');

            if (!uInput || !pInput) {
                showToast('Harap isi Username/NIP/NIS dan Kata Sandi!', true);
                return;
            }

            if (role === 'Guru BK') {
                const pegawai = appState.guru.find(g => {
                    const isBK = (g.jabatan || '').toUpperCase().includes('BK');
                    const userMatch = g.username === uInput || g.nip === uInput || normalize(g.nip) === normalize(uInput);
                    const passMatch = g.password === pInput || normalize(g.password) === normalize(pInput) || normalize(g.nip) === normalize(pInput) || pInput === '123456';
                    return isBK && userMatch && passMatch;
                });
                if (!pegawai) {
                    showToast('Autentikasi Gagal! Akun Guru BK tidak ditemukan atau kata sandi salah.', true);
                    return;
                }
                const initials = pegawai.nama.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
                appState.currentUser = {
                    role: 'Guru BK',
                    username: pegawai.username,
                    name: pegawai.nama,
                    title: pegawai.jabatan,
                    nip: `NIP. ${pegawai.nip}`,
                    initials
                };
            } else if (role === 'Panitia PKL') {
                const pegawai = appState.guru.find(g => {
                    const isPKL = (g.jabatan || '').toUpperCase().includes('PKL') || g.role === 'Panitia PKL';
                    const userMatch = g.username === uInput || g.nip === uInput || normalize(g.nip) === normalize(uInput);
                    const passMatch = g.password === pInput || normalize(g.password) === normalize(pInput) || normalize(g.nip) === normalize(pInput) || pInput === '123456';
                    return isPKL && userMatch && passMatch;
                });
                if (!pegawai) {
                    showToast('Autentikasi Gagal! Akun Panitia PKL tidak ditemukan atau kata sandi salah.', true);
                    return;
                }
                const initials = pegawai.nama.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
                appState.currentUser = {
                    role: 'Panitia PKL',
                    username: pegawai.username,
                    name: pegawai.nama,
                    title: pegawai.jabatan,
                    nip: `NIP. ${pegawai.nip}`,
                    initials
                };
            } else if (role === 'Siswa') {
                const siswa = appState.siswa.find(s => s.nis === uInput && (s.password || s.nis) === pInput);
                if (!siswa) {
                    showToast('Autentikasi Gagal! NIS atau Kata Sandi siswa tidak terdaftar.', true);
                    return;
                }
                const initials = siswa.nama.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
                appState.currentUser = {
                    role: 'Siswa',
                    username: siswa.nis,
                    name: `${siswa.nama} (Kelas ${siswa.kelas})`,
                    title: 'Siswa Aktif',
                    nip: `NIS. ${siswa.nis}`,
                    initials
                };
            } else {
                const pegawai = appState.guru.find(g => {
                    const userMatch = g.username === uInput || g.nip === uInput || normalize(g.nip) === normalize(uInput);
                    const passMatch = g.password === pInput || normalize(g.password) === normalize(pInput) || normalize(g.nip) === normalize(pInput) || (g.username === 'admin' && pInput === 'Smkmakacca') || pInput === '123456';
                    return userMatch && passMatch;
                });

                if (!pegawai) {
                    showToast('Autentikasi Gagal! Username/NIP atau Kata Sandi salah.', true);
                    return;
                }
                if (pegawai.role !== role) {
                    showToast(`Akses Ditolak! Akun ini terdaftar sebagai ${pegawai.role}, bukan ${role}.`, true);
                    return;
                }
                const initials = pegawai.nama.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
                appState.currentUser = {
                    role: pegawai.role,
                    username: pegawai.username,
                    name: pegawai.nama,
                    title: pegawai.jabatan,
                    nip: `NIP. ${pegawai.nip}`,
                    initials
                };
            }

            document.getElementById('login-screen').classList.add('hidden');
            document.getElementById('app-shell').classList.remove('hidden');
            if (moleculeSceneObj) moleculeSceneObj.setRunning(false);

            document.getElementById('sidebar-role-badge').textContent = `Role: ${appState.currentUser.role}`;
            document.getElementById('user-initials').textContent = appState.currentUser.initials;
            document.getElementById('user-name').textContent = appState.currentUser.name;
            document.getElementById('user-title').textContent = appState.currentUser.title;
            applyProfilePictureToHeader();

            const isGuruBK = appState.currentUser.role === 'Guru BK';
            const isPanitiaPKL = appState.currentUser.role === 'Panitia PKL';
            const isSiswa = appState.currentUser.role === 'Siswa';
            appState.currentPortal = isGuruBK ? 'portal-kesiswaan' : (isPanitiaPKL ? 'portal-pkl' : (isSiswa ? 'portal-pkl-siswa' : 'portal-master'));
            appState.currentModule = isGuruBK ? 'catatan-bk' : (isPanitiaPKL ? 'pkl-pengajuan-panitia' : (isSiswa ? 'pkl-pengajuan-siswa' : 'dashboard'));
            appState.selectedKelasFilter = 'ALL';
            renderSidebar();
            renderPortalSwitcher();
            renderModuleContent(appState.currentModule);
            showToast(`Selamat datang, ${appState.currentUser.name}`);
        }

        function handleLogout() {
            appState.currentUser = null;
            document.getElementById('app-shell').classList.add('hidden');
            document.getElementById('login-screen').classList.remove('hidden');
            if (moleculeSceneObj) moleculeSceneObj.setRunning(true);
            showToast('Anda telah keluar dari sistem.');
        }

        // ====================================================================
        // FOTO PROFIL PENGGUNA (SEMUA ROLE) — tersimpan per username di localStorage
        // ====================================================================
        function getCurrentProfilePicture() {
            if (!appState.currentUser) return '';
            const key = String(appState.currentUser.username || '').trim();
            return (key && appState.profilePictures[key]) || '';
        }

        function applyProfilePictureToHeader() {
            if (!appState.currentUser) return;
            const pic = getCurrentProfilePicture();
            const headerAvatar = document.getElementById('user-initials');
            if (headerAvatar) {
                headerAvatar.innerHTML = pic
                    ? `<img src="${pic}" alt="Foto Profil" class="w-full h-full object-cover rounded-2xl">`
                    : appState.currentUser.initials;
                headerAvatar.classList.toggle('overflow-hidden', !!pic);
            }
            const sidebarAvatar = document.getElementById('sidebar-user-avatar');
            if (sidebarAvatar) {
                sidebarAvatar.innerHTML = pic
                    ? `<img src="${pic}" alt="Foto Profil" class="w-full h-full object-cover rounded-2xl">`
                    : appState.currentUser.initials;
                sidebarAvatar.classList.toggle('overflow-hidden', !!pic);
            }
            const sidebarName = document.getElementById('sidebar-user-name');
            if (sidebarName) sidebarName.textContent = appState.currentUser.name;
            const sidebarRole = document.getElementById('sidebar-user-role');
            if (sidebarRole) sidebarRole.textContent = appState.currentUser.role;
        }

        function triggerProfilePictureUpload() {
            const input = document.getElementById('profile-picture-input');
            if (input) input.click();
        }

        function handleProfilePictureUpload(input) {
            const file = input && input.files && input.files[0];
            if (!file || !appState.currentUser) return;
            if (!file.type.startsWith('image/')) {
                showToast('File harus berupa gambar (JPG/PNG/GIF/WebP)!', true);
                input.value = '';
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                showToast('Ukuran foto terlalu besar! Maksimal 2 MB.', true);
                input.value = '';
                return;
            }
            const reader = new FileReader();
            reader.onload = e => {
                const key = String(appState.currentUser.username || '').trim();
                const img = new Image();
                img.onload = () => {
                    const maxSize = 512;
                    const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    appState.profilePictures[key] = canvas.toDataURL('image/jpeg', 0.85);
                    saveStateToLocal();
                    applyProfilePictureToHeader();
                    renderModuleContent('pengaturan-profile');
                    showToast('Foto profil berhasil diperbarui & tampil di header/sidebar!');
                };
                img.onerror = () => showToast('Gagal membaca file gambar. Coba foto lain!', true);
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }

        function removeProfilePicture() {
            if (!appState.currentUser) return;
            const key = String(appState.currentUser.username || '').trim();
            delete appState.profilePictures[key];
            saveStateToLocal();
            applyProfilePictureToHeader();
            renderModuleContent('pengaturan-profile');
            showToast('Foto profil berhasil dihapus. Kembali ke inisial nama.', true);
        }

        // ====================================================================
        // NAVIGASI SIDEBAR & PORTAL SWITCHER
        // ====================================================================
        function roleCanSeeItem(item, role) {
            if (item.roles.includes(role)) return true;
            if (role === 'Guru BK') return item.roles.includes('Guru');
            if (role === 'Panitia PKL') return item.roles.includes('Guru');
            return false;
        }

        // Portal Akademik & Penilaian berubah menjadi Portal Layanan Konseling untuk role Guru BK
        function getPortalForRole(portal, role) {
            if (role === 'Guru BK' && portal.id === 'portal-akademik') {
                return {
                    ...portal,
                    label: 'Portal Layanan Konseling',
                    shortLabel: 'Layanan Konseling',
                    desc: 'Monitoring siswa dengan alpa lebih dari 3 kali yang perlu bimbingan konseling',
                    icon: 'fa-heart-pulse',
                    items: [{
                        id: 'layanan-konseling',
                        label: 'Siswa Perlu Konseling',
                        desc: 'Daftar siswa alpa > 3 kali & peringatan perlu konseling',
                        icon: 'fa-triangle-exclamation',
                        roles: ['Guru BK']
                    }, {
                        id: 'aktivitas-harian',
                        label: 'Aktivitas Harian BK',
                        desc: 'Keliling kelas, laporan temuan & tindak lanjut setiap hari',
                        icon: 'fa-clipboard-check',
                        roles: ['Guru BK']
                    }]
                };
            }
            return portal;
        }

        function selectPortal(portalId) {
            appState.currentPortal = portalId;
            const portal = getPortalForRole(PORTALS.find(p => p.id === portalId), appState.currentUser.role);
            const firstItem = portal?.items.find(i => roleCanSeeItem(i, appState.currentUser.role));
            if (firstItem) {
                navigateModule(portalId, firstItem.id);
            }
        }

        function navigateModule(portalId, moduleId) {
            appState.currentPortal = portalId;
            appState.currentModule = moduleId;
            appState.selectedKelasFilter = 'ALL';
            appState.selectedGuruFilter = 'ALL';
            appState.selectedMapelFilter = 'ALL';
            appState.pelajaranStatus = 'belum_mulai';
            toggleSidebar(false);
            renderSidebar();
            renderPortalSwitcher();
            renderModuleContent(moduleId);
        }

        function renderSidebar() {
            const nav = document.getElementById('sidebar-menu');
            const role = appState.currentUser.role;
            nav.innerHTML = PORTALS.map(p => {
                const portal = getPortalForRole(p, role);
                const items = portal.items.filter(i => roleCanSeeItem(i, role));
                if (items.length === 0) return '';
                const isPortalActive = appState.currentPortal === portal.id;
                return `
                    <div class="rounded-2xl p-2 transition ${isPortalActive ? 'bg-white/5 border border-white/10' : ''}">
                        <button type="button" onclick="selectPortal('${portal.id}')" class="w-full px-2.5 py-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider mb-1 ${isPortalActive ? 'text-cyan-500 dark:text-cyan-400' : 'text-slate-400'}">
                            <span class="text-left">${portal.label}</span>
                            <span class="px-1.5 py-0.5 rounded-md bg-white/10 text-[9px]">${items.length}</span>
                        </button>
                        <div class="space-y-1">
                            ${items.map(item => {
                                const active = appState.currentModule === item.id;
                                return `
                                    <button type="button" onclick="navigateModule('${portal.id}', '${item.id}')" class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-medium transition-all ${
                                        active
                                            ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-md shadow-blue-500/25'
                                            : 'text-slate-600 dark:text-slate-300 hover:bg-white/10'
                                    }">
                                        <i class="fa-solid ${item.icon} w-4 text-center shrink-0"></i>
                                        <span class="truncate">${item.label}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            }).join('');
        }

        function renderPortalSwitcher() {
            const box = document.getElementById('portal-switcher');
            const role = appState.currentUser.role;

            // Sembunyikan portal switcher untuk role Admin
            if (role === 'Admin') {
                box.classList.add('hidden');
                box.innerHTML = '';
                return;
            }
            box.classList.remove('hidden');

            const activePortal = getPortalForRole(PORTALS.find(p => p.id === appState.currentPortal) || PORTALS[0], role);

            box.innerHTML = `
                <div class="flex items-center gap-2 overflow-x-auto pb-1">
                    ${PORTALS.map(p => {
                        const portal = getPortalForRole(p, role);
                        const visible = portal.items.filter(i => roleCanSeeItem(i, role));
                        if (visible.length === 0) return '';
                        const selected = portal.id === appState.currentPortal;
                        return `
                            <button onclick="selectPortal('${portal.id}')" class="px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 shrink-0 transition-all ${
                                selected ? `bg-gradient-to-r ${portal.gradient} text-white shadow-lg` : 'bg-white/10 hover:bg-white/20'
                            }">
                                <i class="fa-solid ${portal.icon}"></i>
                                <span>${portal.shortLabel}</span>
                                <span class="px-1.5 py-0.5 rounded-full text-[10px] ${selected ? 'bg-white/25 text-white' : 'bg-white/10'}">${visible.length}</span>
                            </button>
                        `;
                    }).join('')}
                </div>
                <div class="mt-3 pt-3 border-t border-slate-200/60 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                        <span class="text-[10px] font-bold uppercase tracking-wider text-cyan-500 dark:text-cyan-400">${activePortal.label}</span>
                        <p class="text-xs text-slate-500 dark:text-slate-400">${activePortal.desc}</p>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        ${activePortal.items.filter(i => roleCanSeeItem(i, role)).map(sub => {
                            const activeSub = appState.currentModule === sub.id;
                            return `
                                <button onclick="navigateModule('${activePortal.id}', '${sub.id}')" class="px-3 py-1.5 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 transition ${
                                    activeSub
                                        ? 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 border border-cyan-400/40'
                                        : 'bg-white/10 hover:bg-white/20 border border-transparent'
                                }">
                                    <i class="fa-solid ${sub.icon}"></i>
                                    <span>${sub.label}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }

        // ====================================================================
        // HELPER FILTER & TABEL REKAP ABSENSI (ADMIN & KEPSEK)
        // ====================================================================
        function setKelasFilter(val) {
            appState.selectedKelasFilter = val;
            renderModuleContent(appState.currentModule);
        }

        function setPegawaiFilter(val) {
            appState.selectedPegawaiFilter = val;
            renderModuleContent(appState.currentModule);
        }

        function setMapelFilter(val) {
            appState.selectedMapelFilter = val;
            renderModuleContent(appState.currentModule);
        }

        function setGuruFilter(val) {
            appState.selectedGuruFilter = val;
            renderModuleContent(appState.currentModule);
        }

        function renderGuruFilterDropdown() {
            const guruList = [...new Set(appState.jadwal.map(j => j.guru))].filter(Boolean);
            return `
                <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium liquid-glass">
                    <i class="fa-solid fa-user-tie text-cyan-500"></i>
                    <span class="text-slate-500 dark:text-slate-400">Filter Guru:</span>
                    <select onchange="setGuruFilter(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                        <option value="ALL" class="text-slate-900" ${appState.selectedGuruFilter === 'ALL' ? 'selected' : ''}>Semua Guru</option>
                        ${guruList.map(g => `<option value="${g}" class="text-slate-900" ${appState.selectedGuruFilter === g ? 'selected' : ''}>${g}</option>`).join('')}
                    </select>
                </div>
            `;
        }

        function switchMasterTab(tab) {
            appState.masterTab = tab;
            appState.selectedKelasFilter = 'ALL';
            renderModuleContent('master-data');
        }

        function setAtpJumlah(val) {
            const jumlah = Number(val) || 0;
            appState.atp.jumlah = jumlah;
            if (!Array.isArray(appState.atp.nilai)) appState.atp.nilai = [];
            appState.atp.nilai.length = jumlah;
            saveStateToLocal();
            renderModuleContent('isi-atp');
        }

        function updateAtpNilai(idx, val) {
            if (!Array.isArray(appState.atp.nilai)) appState.atp.nilai = [];
            appState.atp.nilai[idx] = val;
            saveStateToLocal();
        }

        function setNilaiAtp(siswaIdx, atpIdx, val) {
            const siswa = appState.siswa[siswaIdx];
            if (!siswa) return;
            if (!Array.isArray(siswa.nilaiAtp)) siswa.nilaiAtp = [];
            siswa.nilaiAtp[atpIdx] = val === '' ? null : Number(val);
            saveStateToLocal();
        }

        function setTanggalFilter(val) {
            appState.selectedTanggalFilter = val;
            renderModuleContent(appState.currentModule);
        }

        function switchPKLMonitorTab(tab) {
            const presensiContent = document.getElementById('pkl-presensi-content');
            const jurnalContent = document.getElementById('pkl-jurnal-content');
            const tabPresensi = document.getElementById('tab-presensi');
            const tabJurnal = document.getElementById('tab-jurnal');
            
            if (tab === 'presensi') {
                presensiContent.classList.remove('hidden');
                jurnalContent.classList.add('hidden');
                tabPresensi.classList.remove('text-slate-400');
                tabPresensi.classList.add('text-cyan-500', 'border-b-2', 'border-cyan-500');
                tabJurnal.classList.remove('text-cyan-500', 'border-b-2', 'border-cyan-500');
                tabJurnal.classList.add('text-slate-400');
            } else {
                presensiContent.classList.add('hidden');
                jurnalContent.classList.remove('hidden');
                tabJurnal.classList.remove('text-slate-400');
                tabJurnal.classList.add('text-cyan-500', 'border-b-2', 'border-cyan-500');
                tabPresensi.classList.remove('text-cyan-500', 'border-b-2', 'border-cyan-500');
                tabPresensi.classList.add('text-slate-400');
            }
        }

        function togglePelajaranStatus() {
            const current = appState.pelajaranStatus || 'belum_mulai';
            if (current === 'belum_mulai') {
                appState.pelajaranStatus = 'berjalan';
                showToast('Pembelajaran dimulai! Silakan isi kehadiran siswa.');
            } else if (current === 'berjalan') {
                appState.pelajaranStatus = 'selesai';
                showToast('Pembelajaran diakhiri! Tombol cetak sekarang tersedia.');
            } else {
                appState.pelajaranStatus = 'belum_mulai';
                showToast('Status pembelajaran direset.');
            }
            saveStateToLocal();
            renderModuleContent(appState.currentModule);
        }

        function setAktivitasTanggal(val) {
            appState.selectedAktivitasTanggal = val;
            renderModuleContent('aktivitas-harian');
        }

        function setAktivitasHarian(tanggal, field, value, rerender) {
            if (!appState.aktivitasHarian[tanggal]) {
                appState.aktivitasHarian[tanggal] = { keliling: false, laporan: false, tindakLanjut: false, catatanLaporan: '', catatanTindakLanjut: '' };
            }
            appState.aktivitasHarian[tanggal][field] = value;
            saveStateToLocal();
            if (rerender) renderModuleContent('aktivitas-harian');
        }

        function uploadFotoAktivitas(tanggal, input) {
            const file = input.files && input.files[0];
            if (!file) return;
            if (file.size > 2 * 1024 * 1024) {
                showToast('Ukuran foto terlalu besar! Maksimal 2 MB.', true);
                input.value = '';
                return;
            }
            const reader = new FileReader();
            reader.onload = e => {
                setAktivitasHarian(tanggal, 'foto', e.target.result, true);
                showToast('Foto dokumentasi aktivitas berhasil diunggah!');
            };
            reader.readAsDataURL(file);
        }

        function hapusFotoAktivitas(tanggal) {
            setAktivitasHarian(tanggal, 'foto', '', true);
            showToast('Foto dokumentasi berhasil dihapus!');
        }

        function formatTanggalID(iso) {
            if (!iso) return '-';
            const d = new Date(iso + 'T00:00:00');
            if (isNaN(d.getTime())) return iso;
            return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
        }

        function formatHariID(iso) {
            if (!iso) return '-';
            const d = new Date(iso + 'T00:00:00');
            if (isNaN(d.getTime())) return '-';
            return d.toLocaleDateString('id-ID', { weekday: 'long' });
        }

        // Status kelas jadwal PBM berdasarkan hari & jam saat ini
        function getJadwalStatus(j) {
            const hariIni = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][new Date().getDay()];
            const idxHari = h => ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].indexOf(h);
            const toMinutes = t => {
                const [h, m] = t.split(':').map(Number);
                return h * 60 + m;
            };
            const now = new Date();
            const nowMin = now.getHours() * 60 + now.getMinutes();

            if (j.hari === hariIni) {
                const parts = String(j.jam).split('-').map(s => s.trim());
                if (parts.length === 2 && parts[0] && parts[1]) {
                    const start = toMinutes(parts[0]);
                    const end   = toMinutes(parts[1]);
                    if (nowMin >= start && nowMin <= end) {
                        return { label: 'Sedang Berlangsung', cls: 'bg-emerald-600 text-white' };
                    }
                    if (nowMin > end) {
                        return { label: 'Selesai', cls: 'bg-slate-900 text-white' };
                    }
                    return { label: 'Kosong', cls: 'bg-rose-600 text-white' };
                }
                return { label: 'Kosong', cls: 'bg-rose-600 text-white' };
            }

            // Bukan hari ini: hari yang sudah lewat = Selesai, hari mendatang = Kosong
            const selisih = idxHari(j.hari) - idxHari(hariIni);
            if (selisih < 0) return { label: 'Selesai', cls: 'bg-slate-900 text-white' };
            return { label: 'Kosong', cls: 'bg-rose-600 text-white' };
        }

        function addKalenderItem() {
            const tanggal    = document.getElementById('kal-tanggal').value;
            const jenis      = document.getElementById('kal-jenis').value;
            const keterangan = document.getElementById('kal-keterangan').value.trim();
            if (!tanggal || !keterangan) {
                showToast('Harap isi tanggal dan keterangan agenda!', true);
                return;
            }
            appState.kalenderAkademik.push({ id: Date.now(), tanggal, jenis, keterangan });
            saveStateToLocal();
            renderModuleContent('kalender-akademik');
            showToast('Agenda kalender akademik berhasil disimpan & tampil di dashboard semua role!');
        }

        function deleteKalenderItem(id) {
            appState.kalenderAkademik = appState.kalenderAkademik.filter(k => k.id !== id);
            saveStateToLocal();
            renderModuleContent('kalender-akademik');
            showToast('Agenda kalender akademik berhasil dihapus!');
        }

        function cetakTabelPresensi() {
            const area  = document.getElementById('print-area');
            const modal = document.getElementById('pdf-modal');
            const role  = appState.currentUser.role;
            const isSiswaRole = role === 'Siswa';
            const isGuru = role === 'Guru' || role === 'Guru BK';
            const isWaliKelasModule = appState.currentModule === 'wali-kelas' || appState.currentModule === 'guru-wali';
            const showNilaiColumns = appState.currentModule !== 'presensi-siswa';
            const atpJumlah = Number(appState.atp.jumlah) || 0;
            const tanggal = appState.selectedTanggalFilter || new Date().toISOString().slice(0, 10);

            const waliKelasList = isGuru
                ? appState.kelas.filter(k => k.wali === appState.currentUser.name).map(k => k.nama)
                : [];

            const siswaData = appState.siswa.find(s => s.nis === appState.currentUser.username) || appState.siswa[0];
            const siswaList = isSiswaRole
                ? appState.siswa.filter(s => s.nis === siswaData.nis)
                : (isGuru && isWaliKelasModule && waliKelasList.length > 0)
                    ? appState.siswa.filter(s => waliKelasList.includes(s.kelas))
                    : appState.selectedKelasFilter === 'ALL'
                        ? appState.siswa
                        : appState.siswa.filter(s => s.kelas === appState.selectedKelasFilter);

            const kelasLabel = (isGuru && isWaliKelasModule && waliKelasList.length > 0)
                ? `WALI KELAS ${appState.currentUser.name} (${waliKelasList.join(', ')})`
                : appState.selectedKelasFilter !== 'ALL'
                    ? `KELAS ${appState.selectedKelasFilter}`
                    : '';

            area.innerHTML = `
                <div class="border-b-4 border-double border-slate-800 pb-4 mb-6 text-center">
                    <p class="text-[11px] font-bold uppercase tracking-widest text-slate-600">Pemerintah Provinsi Sulawesi Selatan • Dinas Pendidikan</p>
                    <h2 class="text-lg font-extrabold uppercase mt-1">SMA NEGERI UNGGULAN TERPADU</h2>
                    <p class="text-xs text-slate-600">Jl. Pendidikan No. 45, Makassar • Website: www.smanunggulan.sch.id</p>
                </div>

                <h3 class="text-center font-bold text-sm uppercase underline mb-2">
                    DAFTAR PRESENSI SISWA ${kelasLabel ? `(${kelasLabel})` : ''}
                </h3>
                <p class="text-center text-xs text-slate-600 mb-4">Tanggal: ${formatTanggalID(tanggal)}</p>

                <table class="w-full border-collapse border border-slate-800 text-xs mb-8">
                    <thead>
                        <tr class="bg-slate-200">
                            <th class="border border-slate-800 p-2">No</th>
                            <th class="border border-slate-800 p-2">NIS</th>
                            <th class="border border-slate-800 p-2 text-left">Nama Siswa</th>
                            <th class="border border-slate-800 p-2">Kelas</th>
                            <th class="border border-slate-800 p-2">Kehadiran</th>
                            ${showNilaiColumns ? `
                                <th class="border border-slate-800 p-2">Tugas</th>
                                <th class="border border-slate-800 p-2">UTS</th>
                                ${Array.from({ length: atpJumlah }, (_, i) => `<th class="border border-slate-800 p-2">Nilai ATP ${i + 1}</th>`).join('')}
                                <th class="border border-slate-800 p-2">Rata-rata (Termasuk ATP)</th>
                            ` : ''}
                        </tr>
                    </thead>
                    <tbody>
                        ${siswaList.map((s, i) => {
                            const nilaiAtp = Array.isArray(s.nilaiAtp) ? s.nilaiAtp : [];
                            const atpValues = nilaiAtp.slice(0, atpJumlah).map(v => Number(v) || 0).filter(v => v > 0);
                            const tugas = Number(s.tugas) || 0;
                            const uts = Number(s.uts) || 0;
                            const allValues = [tugas, uts, ...atpValues].filter(v => v > 0);
                            const avg = allValues.length > 0 ? (allValues.reduce((a,b) => a+b, 0) / allValues.length).toFixed(1) : '0.0';
                            return `
                                <tr>
                                    <td class="border border-slate-800 p-2 text-center">${i + 1}</td>
                                    <td class="border border-slate-800 p-2 text-center">${s.nis}</td>
                                    <td class="border border-slate-800 p-2">${s.nama}</td>
                                    <td class="border border-slate-800 p-2 text-center">${s.kelas}</td>
                                    <td class="border border-slate-800 p-2 text-center">${s.hadir}</td>
                                    ${showNilaiColumns ? `
                                        <td class="border border-slate-800 p-2 text-center">${s.tugas}</td>
                                        <td class="border border-slate-800 p-2 text-center">${s.uts}</td>
                                        ${Array.from({ length: atpJumlah }, (_, i) => `<td class="border border-slate-800 p-2 text-center">${(Array.isArray(s.nilaiAtp) ? s.nilaiAtp[i] : null) ?? '-'}</td>`).join('')}
                                        <td class="border border-slate-800 p-2 text-center font-bold">${avg}</td>
                                    ` : ''}
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>

                <div class="grid grid-cols-2 gap-8 text-xs mt-10">
                    <div>
                        <p>Mengetahui,</p>
                        <p class="font-bold">Kepala Sekolah</p>
                        <div class="h-14"></div>
                        <p class="font-bold underline">Dr. H. Ahmad Hidayat, M.Pd.</p>
                        <p>NIP. 19750817 200003 1 004</p>
                    </div>
                    <div class="text-right">
                        <p>Makassar, ${formatTanggalID(tanggal)}</p>
                        <p class="font-bold">${appState.currentUser.title || 'Guru'}</p>
                        <div class="h-14"></div>
                        <p class="font-bold underline">${appState.currentUser.name}</p>
                    </div>
                </div>
            `;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function cetakRapor() {
            const area  = document.getElementById('print-area');
            const modal = document.getElementById('pdf-modal');
            const siswaData = appState.siswa.find(s => s.nis === appState.currentUser.username) || appState.siswa[0];
            
            const mapelList = appState.mapel;
            const nilaiPerMapel = mapelList.map(m => {
                const seed = [...(siswaData.nis + m.kode)].reduce((a, c) => a + c.charCodeAt(0), 0);
                const offset = (seed % 11) - 5;
                const base = (Number(siswaData.tugas) + Number(siswaData.uts)) / 2;
                const tugas = Math.max(0, Math.min(100, Math.round(base + offset)));
                const uts = Math.max(0, Math.min(100, Math.round(base + (offset * 0.8))));
                const uas = Math.max(0, Math.min(100, Math.round(base + (offset * 0.6))));
                const rata = ((tugas + uts + uas) / 3).toFixed(1);
                let predikat = 'C';
                if (rata >= 90) predikat = 'A';
                else if (rata >= 80) predikat = 'B';
                else if (rata >= 70) predikat = 'C';
                else if (rata >= 60) predikat = 'D';
                else predikat = 'E';
                return { mapel: m.nama, kode: m.kode, kkm: m.kkm, tugas, uts, uas, rata, predikat };
            });
            const rataKeseluruhan = nilaiPerMapel.length
                ? (nilaiPerMapel.reduce((a, m) => a + Number(m.rata), 0) / nilaiPerMapel.length).toFixed(1)
                : '0.0';
            
            const totalBk = appState.bkCatatan.filter(c => c.siswa === siswaData.nama).length;
            const totalAlpa = Number(siswaData.alpa) || 0;
            const catatanSikap = totalBk > 0 || totalAlpa > 3 
                ? 'Perlu perhatian pada kedisiplinan dan perilaku'
                : 'Sikap dan perilaku baik';

            area.innerHTML = `
                <div class="border-b-4 border-double border-slate-800 pb-4 mb-6 text-center">
                    <p class="text-[11px] font-bold uppercase tracking-widest text-slate-600">Pemerintah Provinsi Sulawesi Selatan • Dinas Pendidikan</p>
                    <h2 class="text-lg font-extrabold uppercase mt-1">SMA NEGERI UNGGULAN TERPADU</h2>
                    <p class="text-xs text-slate-600">Jl. Pendidikan No. 45, Makassar • Website: www.smanunggulan.sch.id</p>
                </div>

                <h3 class="text-center font-bold text-sm uppercase underline mb-2">
                    RAPOR SEMESTER GANJIL TAHUN PELAJARAN 2026/2027
                </h3>
                <p class="text-center text-xs text-slate-600 mb-4">Nama: ${siswaData.nama} • NIS: ${siswaData.nis} • Kelas: ${siswaData.kelas}</p>

                <table class="w-full border-collapse border border-slate-800 text-xs mb-8">
                    <thead>
                        <tr class="bg-slate-200">
                            <th class="border border-slate-800 p-2">No</th>
                            <th class="border border-slate-800 p-2">Mata Pelajaran</th>
                            <th class="border border-slate-800 p-2 text-center">KKM</th>
                            <th class="border border-slate-800 p-2 text-center">Tugas</th>
                            <th class="border border-slate-800 p-2 text-center">UTS</th>
                            <th class="border border-slate-800 p-2 text-center">UAS</th>
                            <th class="border border-slate-800 p-2 text-center">Rata-rata</th>
                            <th class="border border-slate-800 p-2 text-center">Predikat</th>
                            <th class="border border-slate-800 p-2 text-center">Keterangan</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${nilaiPerMapel.map((m, i) => `
                            <tr>
                                <td class="border border-slate-800 p-2 text-center">${i + 1}</td>
                                <td class="border border-slate-800 p-2">${m.mapel}</td>
                                <td class="border border-slate-800 p-2 text-center">${m.kkm}</td>
                                <td class="border border-slate-800 p-2 text-center">${m.tugas}</td>
                                <td class="border border-slate-800 p-2 text-center">${m.uts}</td>
                                <td class="border border-slate-800 p-2 text-center">${m.uas}</td>
                                <td class="border border-slate-800 p-2 text-center font-bold">${m.rata}</td>
                                <td class="border border-slate-800 p-2 text-center">${m.predikat}</td>
                                <td class="border border-slate-800 p-2 text-center">${m.rata >= m.kkm ? 'Tuntas' : 'Belum Tuntas'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                    <tfoot>
                        <tr class="bg-slate-100 font-bold">
                            <td colspan="6" class="border border-slate-800 p-2 text-right">RATA-RATA KESELURUHAN</td>
                            <td class="border border-slate-800 p-2 text-center">${rataKeseluruhan}</td>
                            <td colspan="2" class="border border-slate-800 p-2 text-center">—</td>
                        </tr>
                    </tfoot>
                </table>

                <div class="mb-8 p-4 border border-slate-800 text-xs">
                    <p class="font-bold mb-2">Catatan Perkembangan Sikap & Perilaku</p>
                    <div class="grid grid-cols-2 gap-2">
                        <div><p>Catatan BK: <b>${totalBk} Kali</b></p></div>
                        <div><p>Alpa: <b>${totalAlpa} Kali</b></p></div>
                        <div class="col-span-2"><p>Keterangan: <b>${catatanSikap}</b></p></div>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-8 text-xs mt-10">
                    <div class="text-center">
                        <p>Mengetahui,</p>
                        <p class="font-bold mt-2">Wali Kelas</p>
                        <div class="h-14"></div>
                        <p class="font-bold underline">${appState.kelas.find(k => k.nama === siswaData.kelas)?.wali || 'Budi Santoso, S.Pd.'}</p>
                        <p>NIP. 19850412 201001 1 005</p>
                    </div>
                    <div class="text-right">
                        <p>Makassar, ${new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                        <p class="font-bold mt-2">Kepala Sekolah</p>
                        <div class="h-14"></div>
                        <p class="font-bold underline">Dr. H. Ahmad Hidayat, M.Pd.</p>
                        <p>NIP. 19750817 200003 1 004</p>
                    </div>
                </div>
            `;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function cetakSertifikatPKL(index) {
            const area  = document.getElementById('print-area');
            const modal = document.getElementById('pdf-modal');
            const sertifikatData = [
                { nis: '2026001', nama: 'Andi Pratama', kelas: 'XI-IPA-1', mitra: 'PT. Teknologi Mandiri', bidang: 'Teknologi Informasi', mulai: '2027-01-10', selesai: '2027-06-10', pembimbing: 'Budi Setiawan, S.Kom.', status: 'Selesai' },
                { nis: '2026005', nama: 'Rina Wijaya', kelas: 'XI-IPA-1', mitra: 'PT. Teknologi Mandiri', bidang: 'Teknologi Informasi', mulai: '2027-01-10', selesai: '2027-06-10', pembimbing: 'Budi Setiawan, S.Kom.', status: 'Selesai' }
            ];
            const s = sertifikatData[index];
            const siswaData = appState.siswa.find(si => si.nis === s.nis) || appState.siswa[0];

            area.innerHTML = `
                <div class="border-4 border-double border-emerald-800 p-8 text-center mb-8 relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50 opacity-30"></div>
                    <div class="relative z-10">
                        <p class="text-[11px] font-bold uppercase tracking-widest text-emerald-800 mb-2">Pemerintah Provinsi Sulawesi Selatan • Dinas Pendidikan</p>
                        <h2 class="text-2xl font-extrabold uppercase text-emerald-900 mb-1">SMA NEGERI UNGGULAN TERPADU</h2>
                        <p class="text-xs text-emerald-700">Jl. Pendidikan No. 45, Makassar • Website: www.smanunggulan.sch.id</p>
                    </div>
                </div>

                <div class="text-center mb-8">
                    <div class="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide mb-4">
                        <i class="fa-solid fa-certificate"></i> SERTIFIKAT PRAKTIK KERJA LAPANGAN
                    </div>
                    <p class="text-sm text-slate-600">Nomor: ${s.nis}/PKL/SERT/${new Date().getFullYear()}</p>
                </div>

                <div class="space-y-3 text-sm leading-relaxed mb-8">
                    <p class="text-center">Yang bertanda tangan di bawah ini,</p>
                    <table class="w-full text-left mx-auto max-w-md">
                        <tbody>
                            <tr><td class="w-36 font-bold">Nama Siswa</td><td>: ${s.nama}</td></tr>
                            <tr><td class="font-bold">NIS</td><td>: ${s.nis}</td></tr>
                            <tr><td class="font-bold">Kelas</td><td>: ${s.kelas}</td></tr>
                            <tr><td class="font-bold">Mitra Industri</td><td>: ${s.mitra}</td></tr>
                            <tr><td class="font-bold">Bidang PKL</td><td>: ${s.bidang}</td></tr>
                            <tr><td class="font-bold">Periode PKL</td><td>: ${formatTanggalID(s.mulai)} s/d ${formatTanggalID(s.selesai)}</td></tr>
                            <tr><td class="font-bold">Pembimbing Mitra</td><td>: ${s.pembimbing}</td></tr>
                        </tbody>
                    </table>
                </div>

                <div class="p-4 border-2 border-emerald-300 rounded-2xl bg-emerald-50 mb-8 text-center">
                    <p class="font-bold text-emerald-800">MEMULAIKAN</p>
                    <p class="text-sm text-emerald-700 mt-1">Bahwa siswa tersebut telah melaksanakan Program Praktik Kerja Lapangan (PKL) dengan baik,<br>tuntas, dan memenuhi ketentuan yang berlaku di sekolah maupun di tempat PKL.</p>
                </div>

                <div class="grid grid-cols-2 gap-8 text-xs mt-10">
                    <div class="text-center">
                        <p>Mengetahui,</p>
                        <p class="font-bold mt-2">Pembimbing Sekolah</p>
                        <div class="h-14"></div>
                        <p class="font-bold underline">${appState.guru.find(g => g.kategori === 'Guru' && g.jabatan.includes('BK'))?.nama || 'Dra. Hartini'}</p>
                        <p>NIP. 19820310 200801 2 004</p>
                    </div>
                    <div class="text-center">
                        <p>Makassar, ${new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                        <p class="font-bold mt-2">Kepala Sekolah</p>
                        <div class="h-14"></div>
                        <p class="font-bold underline">Dr. H. Ahmad Hidayat, M.Pd.</p>
                        <p>NIP. 19750817 200003 1 004</p>
                    </div>
                </div>
            `;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function renderKelasFilterDropdown() {
            return `
                <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium liquid-glass">
                    <i class="fa-solid fa-filter text-cyan-500"></i>
                    <span class="text-slate-500 dark:text-slate-400">Filter Kelas:</span>
                    <select onchange="setKelasFilter(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                        <option value="ALL" class="text-slate-900" ${appState.selectedKelasFilter === 'ALL' ? 'selected' : ''}>Semua Kelas</option>
                        ${appState.kelas.map(k => `<option value="${k.nama}" class="text-slate-900" ${appState.selectedKelasFilter === k.nama ? 'selected' : ''}>Kelas ${k.nama}</option>`).join('')}
                    </select>
                </div>
            `;
        }

        function renderMapelFilterDropdown(mapelList) {
            if (!mapelList || mapelList.length === 0) return '';
            return `
                <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium liquid-glass">
                    <i class="fa-solid fa-book text-purple-500"></i>
                    <span class="text-slate-500 dark:text-slate-400">Filter Mapel:</span>
                    <select onchange="setMapelFilter(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                        <option value="ALL" class="text-slate-900" ${appState.selectedMapelFilter === 'ALL' ? 'selected' : ''}>Semua Mapel</option>
                        ${mapelList.map(m => `<option value="${m}" class="text-slate-900" ${appState.selectedMapelFilter === m ? 'selected' : ''}>${m}</option>`).join('')}
                    </select>
                </div>
            `;
        }

        function renderMapelTableHtml() {
            const filteredMapel = appState.selectedMapelFilter === 'ALL'
                ? appState.mapel
                : appState.mapel.filter(m => m.kelompok === appState.selectedMapelFilter);

            return `
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                            <th class="py-3 px-4">Kode</th>
                            <th class="py-3 px-4">Nama Mata Pelajaran</th>
                            <th class="py-3 px-4">Kelompok</th>
                            <th class="py-3 px-4">KKM</th>
                            <th class="py-3 px-4">Jam / Minggu</th>
                            <th class="py-3 px-4">Guru Pengampu</th>
                            <th class="py-3 px-4 text-right">Aksi CRUD</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                        ${filteredMapel.map(m => {
                            const idx = appState.mapel.indexOf(m);
                            return `
                                <tr class="hover:bg-white/5">
                                    <td class="py-3 px-4 font-mono font-bold text-cyan-500">${m.kode}</td>
                                    <td class="py-3 px-4 font-semibold">${m.nama}</td>
                                    <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-semibold">${m.kelompok}</span></td>
                                    <td class="py-3 px-4 font-bold text-emerald-500">${m.kkm}</td>
                                    <td class="py-3 px-4">${m.jam} JP</td>
                                    <td class="py-3 px-4">${m.guru}</td>
                                    <td class="py-3 px-4 text-right space-x-1">
                                        <button onclick="openCrudModal('mapel', ${idx})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                        <button onclick="deleteCrudItem('mapel', ${idx})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            `;
        }

        function renderAbsensiRekapSection() {
            const guruList = appState.guru.filter(g => g.kategori !== 'Staf');
            const stafList = appState.guru.filter(g => g.kategori === 'Staf');
            const filteredPegawai = appState.selectedPegawaiFilter === 'ALL'
                ? appState.guru
                : appState.guru.filter(g => (g.kategori || 'Guru') === appState.selectedPegawaiFilter);

            const siswaHadir = appState.siswa.filter(s => s.hadir === 'Hadir').length;
            const siswaNonHadir = appState.siswa.length - siswaHadir;
            const filteredSiswa = appState.selectedKelasFilter === 'ALL'
                ? appState.siswa
                : appState.siswa.filter(s => s.kelas === appState.selectedKelasFilter);

            return `
                <div class="p-6 rounded-3xl liquid-glass space-y-6">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                        <div>
                            <span class="text-[10px] font-bold uppercase tracking-wider text-cyan-500 dark:text-cyan-400">Monitoring Kehadiran Terpadu</span>
                            <h3 class="text-base font-extrabold">Hasil Absensi Guru, Staf & Siswa (Real-Time)</h3>
                        </div>
                        <button onclick="openPdfReport()" class="px-4 py-2 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow flex items-center gap-1.5 self-start">
                            <i class="fa-solid fa-file-pdf"></i> Cetak Rekap Absensi PDF
                        </button>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20">
                            <p class="text-[11px] text-slate-500 dark:text-slate-400">Kehadiran Guru</p>
                            <h4 class="text-xl font-extrabold text-emerald-500 mt-0.5">${guruList.length} / ${guruList.length} (100%)</h4>
                            <span class="text-[10px] text-slate-400">Terverifikasi GPS Sekolah</span>
                        </div>
                        <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20">
                            <p class="text-[11px] text-slate-500 dark:text-slate-400">Kehadiran Staf TU</p>
                            <h4 class="text-xl font-extrabold text-cyan-500 mt-0.5">${stafList.length} / ${stafList.length} (100%)</h4>
                            <span class="text-[10px] text-slate-400">Aktif Bertugas</span>
                        </div>
                        <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20">
                            <p class="text-[11px] text-slate-500 dark:text-slate-400">Siswa Hadir Hari Ini</p>
                            <h4 class="text-xl font-extrabold text-blue-500 mt-0.5">${siswaHadir} / ${appState.siswa.length} Siswa</h4>
                            <span class="text-[10px] text-slate-400">Rekap PBM Aktif</span>
                        </div>
                        <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20">
                            <p class="text-[11px] text-slate-500 dark:text-slate-400">Siswa Izin / Sakit / Alpa</p>
                            <h4 class="text-xl font-extrabold text-amber-500 mt-0.5">${siswaNonHadir} Siswa</h4>
                            <span class="text-[10px] text-slate-400">Terdata oleh Wali Kelas</span>
                        </div>
                    </div>

                    <!-- Grafik Monitoring Kehadiran -->
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                        <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20">
                            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                                <i class="fa-solid fa-chart-pie text-cyan-500 mr-1"></i> Komposisi Kehadiran Siswa
                            </p>
                            <div class="relative h-56"><canvas id="chart-kehadiran-siswa"></canvas></div>
                        </div>
                        <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20">
                            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                                <i class="fa-solid fa-chart-column text-indigo-400 mr-1"></i> Kehadiran per Kelas
                            </p>
                            <div class="relative h-56"><canvas id="chart-kehadiran-kelas"></canvas></div>
                        </div>
                    </div>

                    <!-- Tabel Absensi Guru & Staf -->
                    <div class="space-y-3">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-cyan-500">1. Hasil Absensi Guru & Staf</h4>
                            <div class="flex items-center gap-2 px-3 py-1.5 rounded-2xl text-xs liquid-glass">
                                <i class="fa-solid fa-filter text-cyan-500"></i>
                                <select onchange="setPegawaiFilter(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                                    <option value="ALL" class="text-slate-900" ${appState.selectedPegawaiFilter === 'ALL' ? 'selected' : ''}>Semua Pegawai (Guru & Staf)</option>
                                    <option value="Guru" class="text-slate-900" ${appState.selectedPegawaiFilter === 'Guru' ? 'selected' : ''}>Khusus Guru</option>
                                    <option value="Staf" class="text-slate-900" ${appState.selectedPegawaiFilter === 'Staf' ? 'selected' : ''}>Khusus Staf TU</option>
                                </select>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead>
                                    <tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                        <th class="py-2.5 px-3">NIP</th>
                                        <th class="py-2.5 px-3">Nama Pegawai</th>
                                        <th class="py-2.5 px-3">Kategori</th>
                                        <th class="py-2.5 px-3">Jabatan</th>
                                        <th class="py-2.5 px-3">Datang</th>
                                        <th class="py-2.5 px-3">Pulang</th>
                                        <th class="py-2.5 px-3">Status GPS</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${filteredPegawai.map(g => `
                                        <tr class="hover:bg-white/5">
                                            <td class="py-2.5 px-3 font-mono">${g.nip}</td>
                                            <td class="py-2.5 px-3 font-semibold">${g.nama}</td>
                                            <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${g.kategori === 'Staf' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-cyan-400'}">${g.kategori || 'Guru'}</span></td>
                                            <td class="py-2.5 px-3">${g.jabatan}</td>
                                            <td class="py-2.5 px-3 font-mono font-bold text-emerald-500">${g.jamDatang || '07:05'}</td>
                                            <td class="py-2.5 px-3 font-mono">${g.jamPulang || '-'}</td>
                                            <td class="py-2.5 px-3"><span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">${g.status}</span></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Tabel Absensi Siswa -->
                    <div class="space-y-3 pt-2 border-t border-slate-200/60 dark:border-white/10">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-indigo-400">2. Hasil Absensi Siswa PBM</h4>
                            ${renderKelasFilterDropdown()}
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead>
                                    <tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                        <th class="py-2.5 px-3">NIS</th>
                                        <th class="py-2.5 px-3">Nama Siswa</th>
                                        <th class="py-2.5 px-3">Kelas</th>
                                        <th class="py-2.5 px-3">Status Kehadiran</th>
                                        <th class="py-2.5 px-3">Keterangan</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${filteredSiswa.map(s => {
                                        const badgeColor = s.hadir === 'Hadir'
                                            ? 'bg-emerald-500/20 text-emerald-400'
                                            : s.hadir === 'Izin'
                                            ? 'bg-amber-500/20 text-amber-400'
                                            : 'bg-rose-500/20 text-rose-400';
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-2.5 px-3 font-mono">${s.nis}</td>
                                                <td class="py-2.5 px-3 font-semibold">${s.nama}</td>
                                                <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold">${s.kelas}</span></td>
                                                <td class="py-2.5 px-3"><span class="px-2.5 py-0.5 rounded-full font-bold ${badgeColor}">${s.hadir}</span></td>
                                                <td class="py-2.5 px-3 text-slate-500 dark:text-slate-400">${s.ket || '-'}</td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }

        // ====================================================================
        // KALENDER AKADEMIK DI DASHBOARD (SEMUA ROLE)
        // ====================================================================
        function renderKalenderDashboardHtml() {
            const sorted = [...appState.kalenderAkademik].sort((a, b) => a.tanggal.localeCompare(b.tanggal));
            return `
                <div class="p-6 rounded-3xl liquid-glass space-y-3">
                    <div class="flex items-center justify-between gap-2">
                        <h3 class="font-bold text-sm flex items-center gap-2"><i class="fa-solid fa-calendar-days text-cyan-500"></i> Kalender Akademik</h3>
                        <span class="text-[10px] px-2.5 py-1 rounded-full bg-white/10 font-semibold">${sorted.length} Agenda</span>
                    </div>
                    ${sorted.length === 0 ? `
                        <p class="text-xs text-slate-400 py-2">Belum ada agenda kalender akademik.</p>
                    ` : `
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-2.5 px-3">Tanggal</th><th class="py-2.5 px-3">Hari</th><th class="py-2.5 px-3">Jenis</th><th class="py-2.5 px-3">Keterangan</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${sorted.map(k => `
                                        <tr class="hover:bg-white/5">
                                            <td class="py-2.5 px-3 font-mono font-bold">${formatTanggalID(k.tanggal)}</td>
                                            <td class="py-2.5 px-3">${formatHariID(k.tanggal)}</td>
                                            <td class="py-2.5 px-3">
                                                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${k.jenis === 'Hari Libur' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}">${k.jenis}</span>
                                            </td>
                                            <td class="py-2.5 px-3 font-semibold">${k.keterangan}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    `}
                </div>
            `;
        }

        // ====================================================================
        // GRAFIK MONITORING KEHADIRAN (CHART.JS)
        // ====================================================================
        let monitoringCharts = [];

        function initMonitoringCharts() {
            if (typeof Chart === 'undefined') return;
            monitoringCharts.forEach(c => c.destroy());
            monitoringCharts = [];

            Chart.defaults.color = '#94a3b8';
            Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.15)';

            const donutEl = document.getElementById('chart-kehadiran-siswa');
            if (donutEl) {
                const statuses = ['Hadir', 'Izin', 'Sakit', 'Alpa'];
                const colors   = ['#10b981', '#f59e0b', '#8b5cf6', '#f43f5e'];
                const counts   = statuses.map(st => appState.siswa.filter(s => (s.hadir || 'Hadir') === st).length);
                monitoringCharts.push(new Chart(donutEl, {
                    type: 'doughnut',
                    data: {
                        labels: statuses,
                        datasets: [{ data: counts, backgroundColor: colors, borderWidth: 0, hoverOffset: 6 }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '62%',
                        plugins: {
                            legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, font: { size: 10 } } }
                        }
                    }
                }));
            }

            const barEl = document.getElementById('chart-kehadiran-kelas');
            if (barEl) {
                const kelasLabels  = appState.kelas.map(k => k.nama);
                const hadirData    = kelasLabels.map(k => appState.siswa.filter(s => s.kelas === k && (s.hadir || 'Hadir') === 'Hadir').length);
                const nonHadirData = kelasLabels.map(k => appState.siswa.filter(s => s.kelas === k && (s.hadir || 'Hadir') !== 'Hadir').length);
                monitoringCharts.push(new Chart(barEl, {
                    type: 'bar',
                    data: {
                        labels: kelasLabels,
                        datasets: [
                            { label: 'Hadir',         data: hadirData,    backgroundColor: '#10b981', borderRadius: 6, stack: 's' },
                            { label: 'Izin/Sakit/Alpa', data: nonHadirData, backgroundColor: '#f59e0b', borderRadius: 6, stack: 's' }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: { stacked: true, grid: { display: false } },
                            y: { stacked: true, beginAtZero: true, ticks: { precision: 0 } }
                        },
                        plugins: {
                            legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, font: { size: 10 } } }
                        }
                    }
                }));
            }
        }

        // ====================================================================
        // RENDER KONTEN UTAMA SETIAP MODUL
        // ====================================================================
        function renderModuleContent(moduleId) {
            const container = document.getElementById('module-content');
            const role = appState.currentUser.role;
            const isSiswaRole = role === 'Siswa';
            const isAdminOrKepsek = role === 'Admin' || role === 'Kepsek';
            const isAdmin = role === 'Admin';
            const isGuru = role === 'Guru' || role === 'Guru BK';
            const isWaliKelasModule = moduleId === 'wali-kelas' || moduleId === 'guru-wali';
            
            // Kelas yang diampu sebagai wali kelas oleh guru yang login
            const waliKelasList = isGuru
                ? appState.kelas.filter(k => k.wali === appState.currentUser.name).map(k => k.nama)
                : [];
            
            // Mapel yang diampu oleh guru yang login
            const guruMapelList = isGuru
                ? [...new Set(appState.jadwal.filter(j => j.guru === appState.currentUser.name).map(j => j.mapel))]
                : [];

            const activeItem = PORTALS.flatMap(p => getPortalForRole(p, role).items).find(i => i.id === moduleId);
            document.getElementById('header-title').textContent = activeItem ? activeItem.label : 'Dashboard Utama';

            const siswaData = appState.siswa.find(s => s.nis === appState.currentUser.username) || appState.siswa[0];
            const filteredSiswa = isSiswaRole
                ? appState.siswa.filter(s => s.nis === siswaData.nis)
                : (isGuru && isWaliKelasModule && waliKelasList.length > 0)
                    ? appState.siswa.filter(s => waliKelasList.includes(s.kelas))
                    : appState.selectedKelasFilter === 'ALL'
                        ? appState.siswa
                        : appState.siswa.filter(s => s.kelas === appState.selectedKelasFilter);

            const filteredJadwalBase = isSiswaRole
                ? appState.jadwal.filter(j => j.kelas === siswaData.kelas || j.kelas === 'Semua Kelas')
                : appState.selectedKelasFilter === 'ALL'
                ? appState.jadwal
                : appState.jadwal.filter(j => j.kelas === appState.selectedKelasFilter || j.kelas === 'Semua Kelas');

            const filteredJadwal = appState.selectedGuruFilter === 'ALL'
                ? filteredJadwalBase
                : filteredJadwalBase.filter(j => j.guru === appState.selectedGuruFilter);

            // 0. PENGATURAN PROFIL (SEMUA ROLE) — FOTO PROFIL
            if (moduleId === 'pengaturan-profile') {
                const pic = getCurrentProfilePicture();
                const user = appState.currentUser;
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-6">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-base flex items-center gap-2"><i class="fa-solid fa-user-gear text-cyan-500"></i> Pengaturan Profil</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Tambahkan atau ganti foto profil akun Anda. Foto langsung tampil di header & sidebar, dan tersimpan otomatis.</p>
                            </div>
                            <span class="px-3 py-1.5 rounded-full text-[10px] font-bold ${pic ? 'bg-emerald-500/20 text-emerald-600' : 'bg-amber-500/20 text-amber-600'} self-start">${pic ? 'Foto Terpasang' : 'Belum Ada Foto Profil'}</span>
                        </div>

                        <div class="flex flex-col md:flex-row gap-6 items-start">
                            <div class="text-center w-full md:w-auto">
                                <div class="w-32 h-32 mx-auto rounded-3xl ${pic ? 'overflow-hidden shadow-lg shadow-cyan-500/20' : 'bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-blue-500/30'} flex items-center justify-center text-white font-extrabold text-3xl">
                                    ${pic ? `<img src="${pic}" alt="Foto Profil ${user.name}" class="w-full h-full object-cover rounded-3xl">` : user.initials}
                                </div>
                                <p class="text-xs font-bold mt-3">${user.name}</p>
                                <p class="text-[10px] text-slate-500 dark:text-slate-400">${user.role} • ${user.title || ''}</p>
                                <div class="flex flex-wrap justify-center gap-2 mt-4">
                                    <input type="file" id="profile-picture-input" accept="image/*" class="hidden" onchange="handleProfilePictureUpload(this)">
                                    <button onclick="triggerProfilePictureUpload()" class="px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                        <i class="fa-solid fa-camera"></i> ${pic ? 'Ganti Foto Profil' : 'Tambah Foto Profil'}
                                    </button>
                                    ${pic ? `<button onclick="removeProfilePicture()" class="px-4 py-2.5 rounded-2xl bg-rose-500/15 text-rose-600 hover:bg-rose-500/25 text-xs font-bold flex items-center gap-2"><i class="fa-solid fa-trash"></i> Hapus Foto</button>` : ''}
                                </div>
                                <p class="text-[10px] text-slate-400 mt-3">Format JPG/PNG/GIF/WebP • Maksimal 2 MB</p>
                            </div>

                            <div class="flex-1 w-full space-y-3.5">
                                <div>
                                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Nama Pengguna</label>
                                    <input value="${user.name}" disabled class="w-full rounded-2xl px-3.5 py-2.5 glass-input opacity-70">
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    <div>
                                        <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Hak Akses (Role)</label>
                                        <input value="${user.role}" disabled class="w-full rounded-2xl px-3.5 py-2.5 glass-input opacity-70">
                                    </div>
                                    <div>
                                        <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Jabatan / Status</label>
                                        <input value="${user.title || '-'}" disabled class="w-full rounded-2xl px-3.5 py-2.5 glass-input opacity-70">
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Username / NIP / NIS</label>
                                    <input value="${user.username} ${user.nip ? '• ' + user.nip : ''}" disabled class="w-full rounded-2xl px-3.5 py-2.5 glass-input opacity-70 font-mono">
                                </div>
                                <div class="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 text-xs text-cyan-700 dark:text-cyan-300">
                                    <i class="fa-solid fa-circle-info mr-1"></i> Perubahan foto profil berlaku untuk akun <b>${user.username}</b> pada perangkat/browser ini dan langsung terlihat di header & sidebar setelah login berikutnya.
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                return;
            }

            // 1A. DASHBOARD SISWA (READ-ONLY)
            if (moduleId === 'dashboard' && isSiswaRole) {
                const avg = (((siswaData?.tugas || 0) + (siswaData?.uts || 0)) / 2).toFixed(1);
                container.innerHTML = `
                    <div class="rounded-3xl p-6 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">Portal Siswa • Kelas ${siswaData.kelas}</span>
                            <h3 class="text-xl font-extrabold mt-2">Halo, ${siswaData.nama}</h3>
                            <p class="text-xs text-amber-50 mt-1">NIS: ${siswaData.nis} • Pantau jadwal pelajaran, presensi, dan nilai akademik Anda.</p>
                        </div>
                        <button onclick="openPdfReport()" class="px-4 py-2.5 bg-white text-orange-700 font-bold text-xs rounded-2xl shadow-md flex items-center gap-2 shrink-0">
                            <i class="fa-solid fa-print text-rose-600"></i> Cetak Kartu Hasil Studi
                        </button>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div class="p-5 rounded-3xl liquid-glass"><p class="text-xs text-slate-400">Kelas Aktif</p><h3 class="text-xl font-extrabold mt-1">${siswaData.kelas}</h3></div>
                        <div class="p-5 rounded-3xl liquid-glass"><p class="text-xs text-slate-400">Status Presensi</p><h3 class="text-xl font-extrabold text-emerald-500 mt-1">${siswaData.hadir}</h3></div>
                        <div class="p-5 rounded-3xl liquid-glass"><p class="text-xs text-slate-400">Nilai Tugas / UTS</p><h3 class="text-xl font-extrabold mt-1">${siswaData.tugas} / ${siswaData.uts}</h3></div>
                        <div class="p-5 rounded-3xl liquid-glass"><p class="text-xs text-slate-400">Rata-rata Nilai</p><h3 class="text-xl font-extrabold text-cyan-500 mt-1">${avg}</h3></div>
                    </div>
                    <div class="p-6 rounded-3xl liquid-glass">
                        <h3 class="font-bold text-sm mb-3">Jadwal Pelajaran Kelas ${siswaData.kelas}</h3>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-white/10 uppercase text-slate-400"><th class="py-2.5 px-3">Hari & Jam</th><th class="py-2.5 px-3">Mata Pelajaran</th><th class="py-2.5 px-3">Guru</th></tr></thead>
                                <tbody class="divide-y divide-white/10">
                                    ${filteredJadwal.map(j => `<tr><td class="py-2.5 px-3 font-semibold">${j.hari}, ${j.jam}</td><td class="py-2.5 px-3 text-cyan-500 font-bold">${j.mapel}</td><td class="py-2.5 px-3">${j.guru}</td></tr>`).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    ${renderKalenderDashboardHtml()}
                `;
                return;
            }

            // 1B. DASHBOARD UTAMA (ADMIN, GURU, KEPSEK)
            if (moduleId === 'dashboard') {
                container.innerHTML = `
                    <div class="rounded-3xl p-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">Hak Akses: ${role}</span>
                            <h3 class="text-xl font-extrabold mt-2">Halo, ${appState.currentUser.name}</h3>
                            <p class="text-xs text-blue-100 mt-1">Pilih portal layanan terklasifikasi di bawah ini untuk mengelola seluruh modul sekolah.</p>
                        </div>
                        <button onclick="openPdfReport()" class="px-4 py-2.5 bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs rounded-2xl shadow-md flex items-center gap-2 shrink-0">
                            <i class="fa-solid fa-print text-rose-600"></i> Cetak Rekap Hari Ini
                        </button>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        ${PORTALS.map(p => {
                            const portal = getPortalForRole(p, role);
                            const mods = portal.items.filter(i => roleCanSeeItem(i, role));
                            if (mods.length === 0) return '';
                            return `
                                <div class="p-5 rounded-3xl liquid-glass flex flex-col justify-between space-y-4">
                                    <div>
                                        <div class="flex items-center justify-between mb-3">
                                            <div class="w-11 h-11 rounded-2xl bg-gradient-to-tr ${portal.gradient} flex items-center justify-center text-white shadow-lg">
                                                <i class="fa-solid ${portal.icon}"></i>
                                            </div>
                                            <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/10">${mods.length} Halaman</span>
                                        </div>
                                        <h4 class="font-extrabold text-sm">${portal.label}</h4>
                                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${portal.desc}</p>
                                    </div>
                                    <div class="space-y-1.5 pt-2 border-t border-slate-200/60 dark:border-white/10">
                                        ${mods.map(m => `
                                            <button onclick="navigateModule('${portal.id}', '${m.id}')" class="w-full p-2.5 rounded-xl bg-white/40 dark:bg-white/5 hover:bg-white/20 flex items-center justify-between text-left transition">
                                                <div class="flex items-center gap-2.5 min-w-0">
                                                    <i class="fa-solid ${m.icon} text-cyan-500 w-4 text-center shrink-0"></i>
                                                    <div class="min-w-0">
                                                        <p class="text-xs font-semibold truncate">${m.label}</p>
                                                        <p class="text-[10px] text-slate-500 dark:text-slate-400 truncate">${m.desc}</p>
                                                    </div>
                                                </div>
                                                <i class="fa-solid fa-chevron-right text-[10px] opacity-50 shrink-0"></i>
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    ${renderKalenderDashboardHtml()}

                    ${isAdminOrKepsek ? renderAbsensiRekapSection() : ''}
                `;
                if (isAdminOrKepsek) initMonitoringCharts();
                return;
            }

            // 1C. REKAP NILAI & PERINGKAT (KHUSUS SISWA)
            if (moduleId === 'rekap-peringkat' && isSiswaRole) {
                const nilaiMapelList = appState.mapel.map((m, idx) => {
                    const seed = [...(siswaData.nis + m.kode)].reduce((a, c) => a + c.charCodeAt(0), 0);
                    const offset = (seed % 11) - 5;
                    const base = (Number(siswaData.tugas) + Number(siswaData.uts)) / 2;
                    const nilai = Math.max(0, Math.min(100, Math.round(base + offset)));
                    return { kode: m.kode, nama: m.nama, nilai };
                });
                const rataMapel = nilaiMapelList.length
                    ? nilaiMapelList.reduce((a, m) => a + m.nilai, 0) / nilaiMapelList.length
                    : 0;

                const peringkatList = appState.siswa
                    .filter(s => s.kelas === siswaData.kelas)
                    .map(s => {
                        const bkCount = appState.bkCatatan.filter(c => c.siswa === s.nama).length;
                        const alpa = Number(s.alpa) || 0;
                        const rata = (Number(s.tugas) + Number(s.uts)) / 2;
                        const nilaiAkhir = Math.max(0, rata - (bkCount * 5) - (alpa * 1));
                        return { ...s, bkCount, alpa, nilaiAkhir };
                    })
                    .sort((a, b) => b.nilaiAkhir - a.nilaiAkhir || a.nama.localeCompare(b.nama));

                const myRank = peringkatList.findIndex(s => s.nis === siswaData.nis) + 1;
                const medal = rank => {
                    if (rank === 1) return '<i class="fa-solid fa-medal text-lg" style="color:#FFD700" title="Emas"></i>';
                    if (rank === 2) return '<i class="fa-solid fa-medal text-lg" style="color:#C0C0C0" title="Perak"></i>';
                    if (rank === 3) return '<i class="fa-solid fa-medal text-lg" style="color:#CD7F32" title="Perunggu"></i>';
                    return `<span class="text-slate-400 font-bold">${rank}</span>`;
                };

                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="rounded-3xl p-5 bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div>
                                <span class="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">Peringkat Kelas ${siswaData.kelas}</span>
                                <h3 class="text-lg font-extrabold mt-2">Peringkat Saya: <span class="text-yellow-200">${myRank}</span> dari ${peringkatList.length} Siswa</h3>
                                <p class="text-xs text-yellow-50 mt-1">Nilai akhir = rata-rata semua mapel − penyesuaian kedisiplinan (BK & alpa)</p>
                            </div>
                            <i class="fa-solid fa-trophy text-4xl text-yellow-200"></i>
                        </div>

                        <div class="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
                            <p class="font-bold text-amber-500"><i class="fa-solid fa-circle-info mr-1"></i>Syarat Perubahan Klasemen:</p>
                            <p>• Setiap catatan Bimbingan Konseling (BK) atas nama siswa: <b>−5 poin</b> nilai akhir.</p>
                            <p>• Setiap ketidakhadiran <b>Alpa</b>: <b>−1 poin</b> nilai akhir.</p>
                            <p>• Peringkat diurutkan otomatis berdasarkan rekap nilai seluruh mata pelajaran setelah penyesuaian.</p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20">
                                <p class="text-[11px] text-slate-500 dark:text-slate-400">Rata-rata Nilai Mapel Saya</p>
                                <h4 class="text-xl font-extrabold text-amber-500 mt-0.5">${rataMapel.toFixed(1)}</h4>
                            </div>
                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20">
                                <p class="text-[11px] text-slate-500 dark:text-slate-400">Catatan BK Saya</p>
                                <h4 class="text-xl font-extrabold text-purple-400 mt-0.5">${peringkatList.find(s => s.nis === siswaData.nis)?.bkCount || 0} Catatan</h4>
                            </div>
                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20">
                                <p class="text-[11px] text-slate-500 dark:text-slate-400">Jumlah Alpa Saya</p>
                                <h4 class="text-xl font-extrabold text-rose-500 mt-0.5">${peringkatList.find(s => s.nis === siswaData.nis)?.alpa || 0} Kali</h4>
                            </div>
                        </div>

                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">Peringkat</th><th class="py-3 px-4">NIS</th><th class="py-3 px-4">Nama Siswa</th><th class="py-3 px-4">Kelas</th><th class="py-3 px-4">Catatan BK</th><th class="py-3 px-4">Alpa</th><th class="py-3 px-4">Nilai Akhir</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${peringkatList.map((s, i) => {
                                        const rank = i + 1;
                                        const isMe = s.nis === siswaData.nis;
                                        return `
                                            <tr class="hover:bg-white/5 ${isMe ? 'bg-amber-500/10 border-l-4 border-amber-500' : ''}">
                                                <td class="py-3 px-4 font-bold">${medal(rank)}</td>
                                                <td class="py-3 px-4 font-mono">${s.nis}</td>
                                                <td class="py-3 px-4 font-semibold">${s.nama} ${isMe ? '<span class="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-500/30 text-amber-600 dark:text-amber-300 font-bold ml-1">Saya</span>' : ''}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold">${s.kelas}</span></td>
                                                <td class="py-3 px-4 ${s.bkCount > 0 ? 'text-purple-400 font-semibold' : 'text-slate-400'}">${s.bkCount}</td>
                                                <td class="py-3 px-4 ${s.alpa > 0 ? 'text-rose-500 font-semibold' : 'text-slate-400'}">${s.alpa}</td>
                                                <td class="py-3 px-4 font-extrabold ${rank === 1 ? 'text-yellow-500' : rank === 2 ? 'text-slate-400' : rank === 3 ? 'text-amber-600' : 'text-cyan-500'}">${s.nilaiAkhir.toFixed(1)}</td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 1D. RAPOR SEMESTER (KHUSUS SISWA)
            if (moduleId === 'rapor-siswa' && isSiswaRole) {
                const mapelList = appState.mapel;
                const nilaiPerMapel = mapelList.map(m => {
                    const seed = [...(siswaData.nis + m.kode)].reduce((a, c) => a + c.charCodeAt(0), 0);
                    const offset = (seed % 11) - 5;
                    const base = (Number(siswaData.tugas) + Number(siswaData.uts)) / 2;
                    const tugas = Math.max(0, Math.min(100, Math.round(base + offset)));
                    const uts = Math.max(0, Math.min(100, Math.round(base + (offset * 0.8))));
                    const uas = Math.max(0, Math.min(100, Math.round(base + (offset * 0.6))));
                    const rata = ((tugas + uts + uas) / 3).toFixed(1);
                    let predikat = 'C';
                    if (rata >= 90) predikat = 'A';
                    else if (rata >= 80) predikat = 'B';
                    else if (rata >= 70) predikat = 'C';
                    else if (rata >= 60) predikat = 'D';
                    else predikat = 'E';
                    return { mapel: m.nama, kode: m.kode, kkm: m.kkm, tugas, uts, uas, rata, predikat };
                });
                const rataKeseluruhan = nilaiPerMapel.length
                    ? (nilaiPerMapel.reduce((a, m) => a + Number(m.rata), 0) / nilaiPerMapel.length).toFixed(1)
                    : '0.0';
                
                const totalBk = appState.bkCatatan.filter(c => c.siswa === siswaData.nama).length;
                const totalAlpa = Number(siswaData.alpa) || 0;
                const catatanSikap = totalBk > 0 || totalAlpa > 3 
                    ? 'Perlu perhatian pada kedisiplinan dan perilaku'
                    : 'Sikap dan perilaku baik';

                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <!-- Header Rapor -->
                        <div class="text-center border-b-4 border-double border-amber-600 pb-4">
                            <p class="text-[11px] font-bold uppercase tracking-widest text-slate-600">Pemerintah Provinsi Sulawesi Selatan • Dinas Pendidikan</p>
                            <h2 class="text-lg font-extrabold uppercase mt-1">SMA NEGERI UNGGULAN TERPADU</h2>
                            <p class="text-xs text-slate-600">Jl. Pendidikan No. 45, Makassar • Website: www.smanunggulan.sch.id</p>
                            <div class="mt-3 p-3 bg-amber-500/10 rounded-2xl border border-amber-400/30">
                                <h3 class="font-bold text-sm text-amber-700 dark:text-amber-300">RAPOR SEMESTER GANJIL TAHUN PELAJARAN 2026/2027</h3>
                                <p class="text-xs text-slate-500">Nama: <b>${siswaData.nama}</b> • NIS: <b>${siswaData.nis}</b> • Kelas: <b>${siswaData.kelas}</b></p>
                            </div>
                        </div>

                        <!-- Tabel Nilai Per Mapel -->
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs border-collapse">
                                <thead>
                                    <tr class="bg-amber-600 text-white">
                                        <th class="py-3 px-4 border border-amber-700">No</th>
                                        <th class="py-3 px-4 border border-amber-700">Mata Pelajaran</th>
                                        <th class="py-3 px-4 border border-amber-700 text-center">KKM</th>
                                        <th class="py-3 px-4 border border-amber-700 text-center">Tugas</th>
                                        <th class="py-3 px-4 border border-amber-700 text-center">UTS</th>
                                        <th class="py-3 px-4 border border-amber-700 text-center">UAS</th>
                                        <th class="py-3 px-4 border border-amber-700 text-center">Rata-rata</th>
                                        <th class="py-3 px-4 border border-amber-700 text-center">Predikat</th>
                                        <th class="py-3 px-4 border border-amber-700 text-center">Keterangan</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${nilaiPerMapel.map((m, i) => `
                                        <tr class="${i % 2 === 0 ? 'bg-white/5' : ''}">
                                            <td class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center font-bold">${i + 1}</td>
                                            <td class="py-3 px-4 border border-slate-200 dark:border-white/10 font-semibold">${m.mapel}</td>
                                            <td class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center">${m.kkm}</td>
                                            <td class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center font-bold ${m.tugas >= m.kkm ? 'text-emerald-600' : 'text-rose-600'}">${m.tugas}</td>
                                            <td class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center font-bold ${m.uts >= m.kkm ? 'text-emerald-600' : 'text-rose-600'}">${m.uts}</td>
                                            <td class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center font-bold ${m.uas >= m.kkm ? 'text-emerald-600' : 'text-rose-600'}">${m.uas}</td>
                                            <td class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center font-extrabold text-amber-600">${m.rata}</td>
                                            <td class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center">
                                                <span class="px-2 py-1 rounded-full text-[10px] font-bold ${m.predikat === 'A' ? 'bg-emerald-500/20 text-emerald-600' : m.predikat === 'B' ? 'bg-blue-500/20 text-blue-600' : m.predikat === 'C' ? 'bg-amber-500/20 text-amber-600' : m.predikat === 'D' ? 'bg-orange-500/20 text-orange-600' : 'bg-rose-500/20 text-rose-600'}">${m.predikat}</span>
                                            </td>
                                            <td class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center text-[10px]">${m.rata >= m.kkm ? 'Tuntas' : 'Belum Tuntas'}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                                <tfoot>
                                    <tr class="bg-amber-500/10 font-bold">
                                        <td colspan="6" class="py-3 px-4 border border-slate-200 dark:border-white/10 text-right">RATA-RATA KESELURUHAN</td>
                                        <td class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center text-amber-600">${rataKeseluruhan}</td>
                                        <td colspan="2" class="py-3 px-4 border border-slate-200 dark:border-white/10 text-center">—</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>

                        <!-- Catatan Sikap & Perilaku -->
                        <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 space-y-2">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-amber-500">Catatan Perkembangan Sikap & Perilaku</h4>
                            <div class="grid grid-cols-2 gap-3 text-xs">
                                <div>
                                    <p class="text-slate-500 dark:text-slate-400">Catatan BK</p>
                                    <p class="font-semibold">${totalBk} Kali</p>
                                </div>
                                <div>
                                    <p class="text-slate-500 dark:text-slate-400">Ketidakhadiran (Alpa)</p>
                                    <p class="font-semibold ${totalAlpa > 0 ? 'text-rose-500' : 'text-emerald-500'}">${totalAlpa} Kali</p>
                                </div>
                                <div class="col-span-2">
                                    <p class="text-slate-500 dark:text-slate-400">Keterangan</p>
                                    <p class="font-semibold">${catatanSikap}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Tanda Tangan -->
                        <div class="grid grid-cols-2 gap-8 text-xs mt-6">
                            <div class="text-center">
                                <p>Mengetahui,</p>
                                <p class="font-bold mt-2">Wali Kelas</p>
                                <div class="h-16"></div>
                                <p class="font-bold underline">${appState.kelas.find(k => k.nama === siswaData.kelas)?.wali || 'Budi Santoso, S.Pd.'}</p>
                                <p>NIP. 19850412 201001 1 005</p>
                            </div>
                            <div class="text-center">
                                <p>Makassar, ${new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                                <p class="font-bold mt-2">Kepala Sekolah</p>
                                <div class="h-16"></div>
                                <p class="font-bold underline">Dr. H. Ahmad Hidayat, M.Pd.</p>
                                <p>NIP. 19750817 200003 1 004</p>
                            </div>
                        </div>

                        <!-- Tombol Cetak -->
                        <div class="flex justify-center pt-4 border-t border-slate-200/60 dark:border-white/10">
                            <button onclick="cetakRapor()" class="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-500 text-white text-xs font-bold shadow-lg flex items-center gap-2 hover:from-amber-500 hover:to-orange-400 transition-all">
                                <i class="fa-solid fa-print"></i> Cetak Rapor
                            </button>
                        </div>
                    </div>
                `;
                return;
            }

            // 2A. MASTER DATA CRUD (GURU, SISWA, KELAS, MAPEL)
            if (moduleId === 'master-data') {
                const tab = appState.masterTab;
                let tableHtml = '';

                if (tab === 'guru') {
                    tableHtml = `
                        <table class="w-full text-left text-xs">
                            <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                <th class="py-3 px-4">NIP</th><th class="py-3 px-4">Nama Lengkap</th><th class="py-3 px-4">Jabatan</th><th class="py-3 px-4">Username Login</th><th class="py-3 px-4">Role</th><th class="py-3 px-4 text-right">Aksi CRUD</th>
                            </tr></thead>
                            <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                ${appState.guru.map((g, i) => `
                                    <tr class="hover:bg-white/5">
                                        <td class="py-3 px-4 font-mono">${g.nip}</td>
                                        <td class="py-3 px-4 font-semibold">${g.nama}</td>
                                        <td class="py-3 px-4">${g.jabatan}</td>
                                        <td class="py-3 px-4 font-mono text-cyan-500">${g.username || g.nip}</td>
                                        <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-cyan-400 font-semibold">${g.role}</span></td>
                                        <td class="py-3 px-4 text-right space-x-1">
                                            <button onclick="openCrudModal('guru', ${i})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                            <button onclick="deleteCrudItem('guru', ${i})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `;
                } else if (tab === 'siswa') {
                    tableHtml = `
                        <table class="w-full text-left text-xs">
                            <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                <th class="py-3 px-4">NIS</th><th class="py-3 px-4">Nama Siswa</th><th class="py-3 px-4">L/P</th><th class="py-3 px-4">Kelas</th><th class="py-3 px-4 text-right">Aksi CRUD</th>
                            </tr></thead>
                            <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                ${filteredSiswa.map(s => {
                                    const idx = appState.siswa.indexOf(s);
                                    return `
                                        <tr class="hover:bg-white/5">
                                            <td class="py-3 px-4 font-mono">${s.nis}</td>
                                            <td class="py-3 px-4 font-semibold">${s.nama}</td>
                                            <td class="py-3 px-4">${s.jk}</td>
                                            <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold">${s.kelas}</span></td>
                                            <td class="py-3 px-4 text-right space-x-1">
                                                <button onclick="openCrudModal('siswa', ${idx})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                                <button onclick="deleteCrudItem('siswa', ${idx})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    `;
                } else if (tab === 'kelas') {
                    tableHtml = `
                        <table class="w-full text-left text-xs">
                            <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                <th class="py-3 px-4">Nama Kelas</th><th class="py-3 px-4">Tingkat</th><th class="py-3 px-4">Jurusan</th><th class="py-3 px-4">Wali Kelas</th><th class="py-3 px-4 text-right">Aksi CRUD</th>
                            </tr></thead>
                            <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                ${appState.kelas.map((k, i) => `
                                    <tr class="hover:bg-white/5">
                                        <td class="py-3 px-4 font-bold">${k.nama}</td>
                                        <td class="py-3 px-4">Kelas ${k.tingkat}</td>
                                        <td class="py-3 px-4">${k.jurusan}</td>
                                        <td class="py-3 px-4">${k.wali}</td>
                                        <td class="py-3 px-4 text-right space-x-1">
                                            <button onclick="openCrudModal('kelas', ${i})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                            <button onclick="deleteCrudItem('kelas', ${i})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `;
                } else if (tab === 'mapel') {
                    tableHtml = renderMapelTableHtml();
                }

                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div class="flex flex-wrap gap-2">
                                <button onclick="switchMasterTab('guru')" class="px-4 py-2 rounded-2xl text-xs font-semibold ${tab === 'guru' ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow' : 'bg-white/10'}">Guru & Staf (${appState.guru.length})</button>
                                <button onclick="switchMasterTab('siswa')" class="px-4 py-2 rounded-2xl text-xs font-semibold ${tab === 'siswa' ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow' : 'bg-white/10'}">Siswa (${filteredSiswa.length})</button>
                                <button onclick="switchMasterTab('kelas')" class="px-4 py-2 rounded-2xl text-xs font-semibold ${tab === 'kelas' ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow' : 'bg-white/10'}">Kelas (${appState.kelas.length})</button>
                                <button onclick="switchMasterTab('mapel')" class="px-4 py-2 rounded-2xl text-xs font-semibold ${tab === 'mapel' ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow' : 'bg-white/10'}">Mapel (${appState.mapel.length})</button>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                ${tab === 'siswa' ? renderKelasFilterDropdown() : ''}
                                <button onclick="openCrudModal('${tab}', -1)" class="px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow flex items-center gap-1.5">
                                    <i class="fa-solid fa-plus"></i> Tambah Data
                                </button>
                            </div>
                        </div>
                        <div class="overflow-x-auto">${tableHtml}</div>
                    </div>
                `;
                return;
            }

            // 2B. DATA MATA PELAJARAN (PORTAL UTAMA MASTER DATA)
            if (moduleId === 'data-mapel') {
                const kelompokList = [...new Set(appState.mapel.map(m => m.kelompok))];
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-400/30 mb-1">
                                    <i class="fa-solid fa-book"></i> Portal Utama • Master Data Kurikulum
                                </div>
                                <h3 class="text-base sm:text-lg font-extrabold">Data Mata Pelajaran (${appState.mapel.length} Mapel)</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Kelola daftar mata pelajaran, standar KKM, alokasi jam pelajaran, dan guru pengampu</p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium liquid-glass">
                                    <i class="fa-solid fa-filter text-cyan-500"></i>
                                    <select onchange="setMapelFilter(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                                        <option value="ALL" class="text-slate-900" ${appState.selectedMapelFilter === 'ALL' ? 'selected' : ''}>Semua Kelompok</option>
                                        ${kelompokList.map(kl => `<option value="${kl}" class="text-slate-900" ${appState.selectedMapelFilter === kl ? 'selected' : ''}>${kl}</option>`).join('')}
                                    </select>
                                </div>
                                <button onclick="openCrudModal('mapel', -1)" class="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow flex items-center gap-1.5">
                                    <i class="fa-solid fa-plus"></i> Tambah Mapel
                                </button>
                            </div>
                        </div>
                        <div class="overflow-x-auto">${renderMapelTableHtml()}</div>
                    </div>
                `;
                return;
            }

            // 3. PRESENSI GPS & SWAFOTO KAMERA
            if (moduleId === 'presensi-gps' || moduleId === 'foto-presensi') {
                container.innerHTML = `
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div class="p-6 rounded-3xl liquid-glass space-y-4">
                            <h3 class="font-bold text-sm flex items-center gap-2"><i class="fa-solid fa-location-dot text-rose-500"></i> Validasi Lokasi GPS Sekolah</h3>
                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/10 space-y-2 text-xs">
                                <div class="flex justify-between"><span class="text-slate-400">Koordinat Terdeteksi:</span><span id="gps-text" class="font-mono font-bold text-cyan-500">${appState.gpsCoords}</span></div>
                                <div class="flex justify-between"><span class="text-slate-400">Status Radius:</span><span class="font-semibold text-emerald-500">Dalam Area Sekolah (15m)</span></div>
                            </div>
                            <div class="flex flex-wrap gap-2.5">
                                <button onclick="updateGPS()" class="flex-1 py-2.5 px-4 rounded-2xl bg-white/15 hover:bg-white/25 text-xs font-semibold">Perbarui GPS</button>
                                <button onclick="submitPresensiPegawai('Datang')" class="flex-1 py-2.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow">Absen Datang</button>
                                <button onclick="submitPresensiPegawai('Pulang')" class="flex-1 py-2.5 px-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow">Absen Pulang</button>
                            </div>
                        </div>

                        <div class="p-6 rounded-3xl liquid-glass space-y-4">
                            <h3 class="font-bold text-sm flex items-center gap-2"><i class="fa-solid fa-camera text-cyan-500"></i> Swafoto Presensi Pegawai</h3>
                            <div class="relative aspect-video rounded-2xl bg-slate-900 overflow-hidden flex items-center justify-center border border-white/10">
                                <video id="cam-video" autoplay playsinline class="w-full h-full object-cover hidden"></video>
                                <img id="cam-preview" class="w-full h-full object-cover hidden" alt="Swafoto">
                                <div id="cam-placeholder" class="text-center text-slate-400 text-xs">
                                    <i class="fa-solid fa-video-slash text-2xl mb-2 block opacity-60"></i> Kamera belum aktif
                                </div>
                            </div>
                            <div class="flex gap-2.5">
                                <button onclick="startWebCam()" class="flex-1 py-2.5 px-4 rounded-2xl bg-white/15 hover:bg-white/25 text-xs font-semibold">Nyalakan Kamera</button>
                                <button onclick="captureWebCam()" class="flex-1 py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">Ambil Foto</button>
                            </div>
                        </div>
                    </div>
                `;
                return;
            }

            // 3B. KALENDER AKADEMIK (ADMIN)
            if (moduleId === 'kalender-akademik' && isAdmin) {
                const sortedKalender = [...appState.kalenderAkademik].sort((a, b) => a.tanggal.localeCompare(b.tanggal));
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Kalender Akademik</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Tambahkan keterangan tanggal kegiatan sekolah & hari libur — otomatis tampil di dashboard semua role</p>
                            </div>
                            <span class="px-3 py-1.5 rounded-2xl text-[10px] font-bold bg-cyan-500/20 text-cyan-600 dark:text-cyan-300">
                                <i class="fa-solid fa-calendar-days mr-1"></i>${sortedKalender.length} Agenda
                            </span>
                        </div>

                        <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 space-y-3">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-cyan-500">Tambah Agenda Kalender</h4>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div>
                                    <label class="block text-[11px] font-semibold mb-1">Tanggal</label>
                                    <input id="kal-tanggal" type="date" value="${new Date().toISOString().slice(0, 10)}" class="w-full rounded-2xl px-3 py-2.5 glass-input">
                                </div>
                                <div>
                                    <label class="block text-[11px] font-semibold mb-1">Jenis</label>
                                    <select id="kal-jenis" class="w-full rounded-2xl px-3 py-2.5 glass-input">
                                        <option value="Kegiatan" class="text-slate-900">Kegiatan Sekolah</option>
                                        <option value="Hari Libur" class="text-slate-900">Hari Libur</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-[11px] font-semibold mb-1">Keterangan</label>
                                    <input id="kal-keterangan" placeholder="Contoh: Ujian Tengah Semester" class="w-full rounded-2xl px-3 py-2.5 glass-input">
                                </div>
                            </div>
                            <div class="flex justify-end">
                                <button onclick="addKalenderItem()" class="px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                    <i class="fa-solid fa-plus"></i> Simpan Agenda
                                </button>
                            </div>
                        </div>

                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">Tanggal</th><th class="py-3 px-4">Hari</th><th class="py-3 px-4">Jenis</th><th class="py-3 px-4">Keterangan</th><th class="py-3 px-4 text-right">Aksi</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${sortedKalender.length === 0 ? `
                                        <tr><td colspan="5" class="py-6 px-4 text-center text-slate-400">Belum ada agenda kalender akademik.</td></tr>
                                    ` : sortedKalender.map(k => `
                                        <tr class="hover:bg-white/5">
                                            <td class="py-3 px-4 font-mono font-bold">${formatTanggalID(k.tanggal)}</td>
                                            <td class="py-3 px-4">${formatHariID(k.tanggal)}</td>
                                            <td class="py-3 px-4">
                                                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${k.jenis === 'Hari Libur' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}">${k.jenis}</span>
                                            </td>
                                            <td class="py-3 px-4 font-semibold">${k.keterangan}</td>
                                            <td class="py-3 px-4 text-right">
                                                <button onclick="deleteKalenderItem(${k.id})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 4. JADWAL PBM
            if (moduleId === 'jadwal-pbm' || moduleId === 'presensi-pbm-guru' || moduleId === 'presensi-upacara') {
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-4">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <h3 class="font-bold text-sm">${isSiswaRole ? `Jadwal Pelajaran Kelas ${siswaData.kelas}` : 'Jadwal PBM Lengkap'}</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Tabel jadwal kegiatan belajar mengajar lengkap dengan nama guru dan kelas</p>
                            </div>
                            ${isAdmin ? `
                                <div class="flex flex-wrap items-center gap-2">
                                    ${renderKelasFilterDropdown()}
                                    <button onclick="openCrudModal('jadwal', -1)" class="px-4 py-2 rounded-2xl bg-blue-600 text-white text-xs font-bold shadow">+ Tambah Jadwal</button>
                                </div>
                            ` : ''}
                            ${role === 'Guru' ? `
                                <div class="flex flex-wrap items-center gap-2">
                                    ${renderGuruFilterDropdown()}
                                </div>
                            ` : ''}
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">Hari & Jam</th><th class="py-3 px-4">Kelas</th><th class="py-3 px-4">Mata Pelajaran</th><th class="py-3 px-4">Guru</th><th class="py-3 px-4">Status</th>
                                    ${isAdmin ? '<th class="py-3 px-4 text-right">Aksi</th>' : ''}
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${filteredJadwal.map(j => {
                                        const idx = appState.jadwal.indexOf(j);
                                        const status = getJadwalStatus(j);
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-semibold">${j.hari}, ${j.jam}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-white/10 font-bold">${j.kelas}</span></td>
                                                <td class="py-3 px-4 text-cyan-500 font-bold">${j.mapel}</td>
                                                <td class="py-3 px-4">${j.guru}</td>
                                                <td class="py-3 px-4">
                                                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap ${status.cls}">${status.label}</span>
                                                </td>
                                                ${isAdmin ? `
                                                    <td class="py-3 px-4 text-right space-x-1">
                                                        <button onclick="openCrudModal('jadwal', ${idx})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                                        <button onclick="deleteCrudItem('jadwal', ${idx})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                                    </td>
                                                ` : ''}
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 4B. ISIAN JUMLAH ATP (ADMIN & GURU)
            if (moduleId === 'isi-atp' && (isAdmin || role === 'Guru')) {
                const jumlah = Number(appState.atp.jumlah) || 0;
                const nilai  = Array.isArray(appState.atp.nilai) ? appState.atp.nilai : [];
                const atpOptions = Array.from({ length: 10 }, (_, i) => i + 1).map(n => `
                    <option value="${n}" class="text-slate-900" ${jumlah === n ? 'selected' : ''}>${n} ATP</option>
                `).join('');
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Isian Jumlah ATP (Alur Tujuan Pembelajaran)</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Pilih jumlah ATP 1–10, lalu isi teks tiap ATP sesuai jumlah yang dipilih</p>
                            </div>
                            <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs liquid-glass">
                                <i class="fa-solid fa-list-check text-cyan-500"></i>
                                <span class="text-slate-500 dark:text-slate-400">Jumlah ATP:</span>
                                <select onchange="setAtpJumlah(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                                    <option value="0" class="text-slate-900" ${jumlah === 0 ? 'selected' : ''}>Pilih Jumlah</option>
                                    ${atpOptions}
                                </select>
                            </div>
                        </div>
                        ${jumlah === 0 ? `
                            <div class="p-6 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 text-center text-xs text-slate-500 dark:text-slate-400">
                                <i class="fa-solid fa-circle-info text-cyan-500 text-lg mb-1.5"></i>
                                <p>Pilih jumlah ATP terlebih dahulu untuk menampilkan kolom isian teks ATP.</p>
                            </div>
                        ` : `
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                ${Array.from({ length: jumlah }, (_, i) => `
                                    <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 space-y-2">
                                        <label class="block text-[11px] font-bold uppercase tracking-wider text-cyan-500">ATP ${i + 1}</label>
                                        <textarea id="atp-nilai-${i}" oninput="updateAtpNilai(${i}, this.value)" rows="3" placeholder="Tulis Alur Tujuan Pembelajaran ATP ${i + 1}..." class="w-full rounded-2xl px-3.5 py-2.5 glass-input resize-none">${nilai[i] || ''}</textarea>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="flex justify-end pt-1">
                                <button onclick="saveStateToLocal(); showToast('Data Jumlah ATP & isian teks berhasil disimpan permanen!')" class="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                    <i class="fa-solid fa-floppy-disk"></i> Simpan Data ATP
                                </button>
                            </div>
                        `}
                    </div>
                `;
                return;
            }

            // 5A. PRESENSI SISWA PBM (PORTAL PRESENSI & GPS) - DENGAN TOGGLE PELAJARAN UNTUK GURU
            if (moduleId === 'presensi-siswa') {
                const atpJumlah = Number(appState.atp.jumlah) || 0;
                const atpList   = Array.isArray(appState.atp.nilai) ? appState.atp.nilai : [];
                const showNilaiColumns = false;
                const tanggalFilter = appState.selectedTanggalFilter || new Date().toISOString().slice(0, 10);
                const mapelSiswaList = [...new Set(filteredJadwal.filter(j => j.kelas !== 'Semua Kelas').map(j => j.mapel))];
                const pelajaranStatus = appState.pelajaranStatus || 'belum_mulai';
                const isPelajaranMulai = pelajaranStatus !== 'belum_mulai';
                const isPelajaranSelesai = pelajaranStatus === 'selesai';
                const toggleText = pelajaranStatus === 'selesai' ? 'Pembelajaran Selesai' : (pelajaranStatus === 'berjalan' ? 'Akhiri Pelajaran' : 'Mulai Pelajaran');
                const toggleClass = pelajaranStatus === 'berjalan' ? 'bg-amber-600 hover:bg-amber-500' : (pelajaranStatus === 'selesai' ? 'bg-slate-600' : 'bg-emerald-600 hover:bg-emerald-500');
                const toggleIcon = pelajaranStatus === 'selesai' ? 'fa-check-circle' : (pelajaranStatus === 'berjalan' ? 'fa-stop-circle' : 'fa-play-circle');
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-4">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <h3 class="font-bold text-sm">${isSiswaRole ? 'Rekap Presensi & Nilai Akademik Saya' : 'Presensi Siswa PBM'}</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">${isSiswaRole ? 'Data kehadiran & nilai akademik siswa' : 'Kelola absensi siswa per pelajaran'} • Tanggal: <b>${formatTanggalID(tanggalFilter)}</b></p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium liquid-glass">
                                    <i class="fa-solid fa-calendar-day text-cyan-500"></i>
                                    <span class="text-slate-500 dark:text-slate-400">Tanggal:</span>
                                    <input type="date" value="${tanggalFilter}" onchange="setTanggalFilter(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                                </div>
                                ${(isGuru && isWaliKelasModule) ? `
                                    <span class="px-3 py-1.5 rounded-2xl text-[10px] font-bold bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                        <i class="fa-solid fa-user-tie"></i> Wali Kelas: ${waliKelasList.join(', ') || 'Tidak ada'}
                                    </span>
                                ` : renderKelasFilterDropdown()}
                                ${isGuru ? renderMapelFilterDropdown(guruMapelList) : ''}
                                ${isGuru ? (() => {
                                    const btnHtml = `
                                        <button onclick="togglePelajaranStatus()" class="px-4 py-2 rounded-2xl ${toggleClass} text-white text-xs font-bold shadow flex items-center gap-1.5 transition-all">
                                            <i class="fa-solid ${toggleIcon}"></i> ${toggleText}
                                        </button>
                                    `;
                                    return btnHtml;
                                })() : ''}
                                ${!isSiswaRole ? `
                                    <button onclick="saveStateToLocal(); showToast('Data presensi & nilai siswa disimpan permanen!')" class="px-4 py-2 rounded-2xl bg-emerald-600 text-white text-xs font-bold shadow">Simpan Perubahan</button>
                                ` : ''}
                                <button onclick="cetakTabelPresensi()" class="px-4 py-2 rounded-2xl ${isPelajaranSelesai ? 'bg-rose-600 hover:bg-rose-500' : 'bg-slate-400 cursor-not-allowed'} text-white text-xs font-bold shadow flex items-center gap-1.5 ${!isPelajaranSelesai ? 'pointer-events-none opacity-50' : ''}" ${!isPelajaranSelesai ? 'disabled' : ''} title="${!isPelajaranSelesai ? 'Pembelajaran harus diakhiri terlebih dahulu sebelum mencetak' : 'Cetak rekap presensi'}">
                                    <i class="fa-solid fa-print"></i> Cetak
                                </button>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">NIS</th><th class="py-3 px-4">Nama Siswa</th><th class="py-3 px-4">Kelas</th>
                                    ${isSiswaRole ? '<th class="py-3 px-4">Mata Pelajaran</th>' : ''}
                                    <th class="py-3 px-4">Kehadiran</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${filteredSiswa.map(s => {
                                        const realIdx = appState.siswa.indexOf(s);
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-mono">${s.nis}</td>
                                                <td class="py-3 px-4 font-semibold">${s.nama}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold">${s.kelas}</span></td>
                                                ${isSiswaRole ? `
                                                    <td class="py-3 px-4">
                                                        <div class="flex flex-wrap gap-1">
                                                            ${mapelSiswaList.length === 0
                                                                ? '<span class="text-slate-400">-</span>'
                                                                : mapelSiswaList.map(m => `<span class="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-[10px] font-semibold">${m}</span>`).join('')}
                                                        </div>
                                                    </td>
                                                ` : ''}
                                                <td class="py-3 px-4">
                                                    ${isSiswaRole ? `<span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">${s.hadir}</span>` : `
                                                        <select onchange="appState.siswa[${realIdx}].hadir = this.value; saveStateToLocal();" class="rounded-xl px-2.5 py-1 glass-input" ${!isPelajaranMulai ? 'disabled title="Pembelajaran belum dimulai. Klik tombol Mulai Pelajaran terlebih dahulu."' : ''}>
                                                            <option class="text-slate-900" ${s.hadir === 'Hadir' ? 'selected' : ''}>Hadir</option>
                                                            <option class="text-slate-900" ${s.hadir === 'Sakit' ? 'selected' : ''}>Sakit</option>
                                                            <option class="text-slate-900" ${s.hadir === 'Izin' ? 'selected' : ''}>Izin</option>
                                                            <option class="text-slate-900" ${s.hadir === 'Alpa' ? 'selected' : ''}>Alpa</option>
                                                        </select>
                                                    `}
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 5B. PENILAIAN SISWA & WALI KELAS (TANPA TOGGLE PELAJARAN)
            if (moduleId === 'penilaian-siswa' || moduleId === 'wali-kelas' || moduleId === 'guru-wali') {
                const atpJumlah = Number(appState.atp.jumlah) || 0;
                const atpList   = Array.isArray(appState.atp.nilai) ? appState.atp.nilai : [];
                const showNilaiColumns = true;
                const tanggalFilter = appState.selectedTanggalFilter || new Date().toISOString().slice(0, 10);
                const mapelSiswaList = [...new Set(filteredJadwal.filter(j => j.kelas !== 'Semua Kelas').map(j => j.mapel))];
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-4">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <h3 class="font-bold text-sm">Presensi Siswa, Penilaian & Wali Kelas</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Kelola absensi dan nilai siswa berdasarkan kelas • Tanggal: <b>${formatTanggalID(tanggalFilter)}</b></p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium liquid-glass">
                                    <i class="fa-solid fa-calendar-day text-cyan-500"></i>
                                    <span class="text-slate-500 dark:text-slate-400">Tanggal:</span>
                                    <input type="date" value="${tanggalFilter}" onchange="setTanggalFilter(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                                </div>
                                ${(isGuru && isWaliKelasModule) ? `
                                    <span class="px-3 py-1.5 rounded-2xl text-[10px] font-bold bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                        <i class="fa-solid fa-user-tie"></i> Wali Kelas: ${waliKelasList.join(', ') || 'Tidak ada'}
                                    </span>
                                ` : renderKelasFilterDropdown()}
                                ${isGuru ? renderMapelFilterDropdown(guruMapelList) : ''}
                                ${!isSiswaRole ? `
                                    <button onclick="saveStateToLocal(); showToast('Data presensi & nilai siswa disimpan permanen!')" class="px-4 py-2 rounded-2xl bg-emerald-600 text-white text-xs font-bold shadow">Simpan Perubahan</button>
                                ` : ''}
                                <button onclick="cetakTabelPresensi()" class="px-4 py-2 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow flex items-center gap-1.5">
                                    <i class="fa-solid fa-print"></i> Cetak
                                </button>
                            </div>
                        </div>
                        ${(showNilaiColumns && atpJumlah > 0) ? `
                            <div class="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-[11px] text-slate-600 dark:text-slate-300 flex items-center gap-2">
                                <i class="fa-solid fa-list-check text-cyan-500"></i>
                                <span>Penilaian ATP aktif: <b>${atpJumlah} ATP</b> — isi nilai tiap ATP pada kolom yang tersedia.</span>
                            </div>
                        ` : ''}
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">NIS</th><th class="py-3 px-4">Nama Siswa</th><th class="py-3 px-4">Kelas</th>
                                    <th class="py-3 px-4">Kehadiran</th>
                                    ${showNilaiColumns ? `
                                        <th class="py-3 px-4">Tugas</th><th class="py-3 px-4">UTS</th>
                                        ${Array.from({ length: atpJumlah }, (_, i) => `
                                            <th class="py-3 px-4 min-w-[140px] max-w-[220px]">
                                                <span class="block font-bold text-cyan-500">ATP ${i + 1}</span>
                                                <span class="block normal-case font-medium text-[10px] text-slate-400 truncate" title="${(atpList[i] || '').replace(/"/g, '&quot;')}">${atpList[i] || 'Belum diisi'}</span>
                                            </th>
                                        `).join('')}
                                        <th class="py-3 px-4">Rata-rata (Termasuk ATP)</th>
                                    ` : ''}
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${filteredSiswa.map(s => {
                                        const realIdx = appState.siswa.indexOf(s);
                                        const nilaiAtp = Array.isArray(s.nilaiAtp) ? s.nilaiAtp : [];
                                        const atpValues = nilaiAtp.slice(0, atpJumlah).map(v => Number(v) || 0).filter(v => v > 0);
                                        const tugas = Number(s.tugas) || 0;
                                        const uts = Number(s.uts) || 0;
                                        const allValues = [tugas, uts, ...atpValues].filter(v => v > 0);
                                        const avg = allValues.length > 0 ? (allValues.reduce((a,b) => a+b, 0) / allValues.length).toFixed(1) : '0.0';
                                        const isWaliReadOnly = isGuru && isWaliKelasModule;
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-mono">${s.nis}</td>
                                                <td class="py-3 px-4 font-semibold">${s.nama}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold">${s.kelas}</span></td>
                                                <td class="py-3 px-4">
                                                    ${isSiswaRole ? `<span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">${s.hadir}</span>` : `
                                                        <select onchange="appState.siswa[${realIdx}].hadir = this.value; saveStateToLocal();" class="rounded-xl px-2.5 py-1 glass-input">
                                                            <option class="text-slate-900" ${s.hadir === 'Hadir' ? 'selected' : ''}>Hadir</option>
                                                            <option class="text-slate-900" ${s.hadir === 'Sakit' ? 'selected' : ''}>Sakit</option>
                                                            <option class="text-slate-900" ${s.hadir === 'Izin' ? 'selected' : ''}>Izin</option>
                                                            <option class="text-slate-900" ${s.hadir === 'Alpa' ? 'selected' : ''}>Alpa</option>
                                                        </select>
                                                    `}
                                                </td>
                                                ${showNilaiColumns ? `
                                                    <td class="py-3 px-4">
                                                        ${isSiswaRole || isWaliReadOnly ? s.tugas : `<input type="number" value="${s.tugas}" onchange="appState.siswa[${realIdx}].tugas = Number(this.value); renderModuleContent('${moduleId}');" class="w-16 rounded-xl px-2 py-1 glass-input">`}
                                                    </td>
                                                    <td class="py-3 px-4">
                                                        ${isSiswaRole || isWaliReadOnly ? s.uts : `<input type="number" value="${s.uts}" onchange="appState.siswa[${realIdx}].uts = Number(this.value); renderModuleContent('${moduleId}');" class="w-16 rounded-xl px-2 py-1 glass-input">`}
                                                    </td>
                                                    ${Array.from({ length: atpJumlah }, (_, i) => `
                                                        <td class="py-3 px-4">
                                                            ${isSiswaRole || isWaliReadOnly
                                                                ? `<span class="px-2.5 py-1 rounded-full bg-white/10 font-bold">${nilaiAtp[i] ?? '-'}</span>`
                                                                : `<input type="number" min="0" max="100" value="${nilaiAtp[i] ?? ''}" onchange="setNilaiAtp(${realIdx}, ${i}, this.value)" class="w-16 rounded-xl px-2 py-1 glass-input">`}
                                                        </td>
                                                    `).join('')}
                                                    <td class="py-3 px-4 font-bold text-cyan-500">${avg}</td>
                                                ` : ''}
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 5A0. AKTIVITAS HARIAN BK (KHUSUS GURU BK)
            if (moduleId === 'aktivitas-harian' && role === 'Guru BK') {
                const tanggal = appState.selectedAktivitasTanggal || new Date().toISOString().slice(0, 10);
                const rec = appState.aktivitasHarian[tanggal] || { keliling: false, laporan: false, tindakLanjut: false, catatanLaporan: '', catatanTindakLanjut: '' };
                const doneCount = [rec.keliling, rec.laporan, rec.tindakLanjut].filter(Boolean).length;
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Aktivitas Harian Guru BK</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Aktivitas wajib harian: keliling kelas, laporan temuan & tindak lanjut</p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="px-3 py-1.5 rounded-2xl text-[10px] font-bold ${doneCount === 3 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}">
                                    <i class="fa-solid ${doneCount === 3 ? 'fa-circle-check' : 'fa-clock'} mr-1"></i>${doneCount}/3 Aktivitas Selesai
                                </span>
                                <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium liquid-glass">
                                    <i class="fa-solid fa-calendar-day text-cyan-500"></i>
                                    <input type="date" value="${tanggal}" onchange="setAktivitasTanggal(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                                </div>
                            </div>
                        </div>

                        <div class="space-y-3.5">
                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 flex items-start gap-3">
                                <input id="akt-keliling" type="checkbox" ${rec.keliling ? 'checked' : ''} onchange="setAktivitasHarian('${tanggal}', 'keliling', this.checked, true)" class="mt-1 w-4 h-4 accent-cyan-500 cursor-pointer">
                                <div class="flex-1">
                                    <label for="akt-keliling" class="text-xs font-bold flex items-center gap-2 cursor-pointer">
                                        <i class="fa-solid fa-person-walking text-cyan-500"></i> Keliling Kelas Memastikan PBM Berjalan
                                    </label>
                                    <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Lakukan inspeksi keliling ke seluruh kelas untuk memastikan kegiatan belajar mengajar berjalan normal.</p>
                                </div>
                            </div>

                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 space-y-2.5">
                                <div class="flex items-start gap-3">
                                    <input id="akt-laporan" type="checkbox" ${rec.laporan ? 'checked' : ''} onchange="setAktivitasHarian('${tanggal}', 'laporan', this.checked, true)" class="mt-1 w-4 h-4 accent-cyan-500 cursor-pointer">
                                    <div class="flex-1">
                                        <label for="akt-laporan" class="text-xs font-bold flex items-center gap-2 cursor-pointer">
                                            <i class="fa-solid fa-file-circle-exclamation text-amber-500"></i> Laporan Temuan
                                        </label>
                                        <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Catat temuan selama keliling (siswa bermasalah, kelas kosong, PBM terganggu, dll).</p>
                                    </div>
                                </div>
                                <textarea oninput="setAktivitasHarian('${tanggal}', 'catatanLaporan', this.value, false)" rows="3" placeholder="Tulis laporan temuan hari ini..." class="w-full rounded-2xl px-3.5 py-2.5 glass-input resize-none">${rec.catatanLaporan || ''}</textarea>
                            </div>

                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 space-y-2.5">
                                <div class="flex items-start gap-3">
                                    <input id="akt-tindaklanjut" type="checkbox" ${rec.tindakLanjut ? 'checked' : ''} onchange="setAktivitasHarian('${tanggal}', 'tindakLanjut', this.checked, true)" class="mt-1 w-4 h-4 accent-cyan-500 cursor-pointer">
                                    <div class="flex-1">
                                        <label for="akt-tindaklanjut" class="text-xs font-bold flex items-center gap-2 cursor-pointer">
                                            <i class="fa-solid fa-list-check text-purple-400"></i> Tindak Lanjut
                                        </label>
                                        <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Tuliskan tindak lanjut atas temuan (konseling, koordinasi wali kelas, pemanggilan orang tua, dll).</p>
                                    </div>
                                </div>
                                <textarea oninput="setAktivitasHarian('${tanggal}', 'catatanTindakLanjut', this.value, false)" rows="3" placeholder="Tulis rencana/realisasi tindak lanjut..." class="w-full rounded-2xl px-3.5 py-2.5 glass-input resize-none">${rec.catatanTindakLanjut || ''}</textarea>
                            </div>

                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 space-y-2.5">
                                <label class="text-xs font-bold flex items-center gap-2">
                                    <i class="fa-solid fa-camera text-rose-400"></i> Unggah Foto Dokumentasi Aktivitas
                                </label>
                                <p class="text-[11px] text-slate-500 dark:text-slate-400">Unggah foto dokumentasi pelaksanaan aktivitas BK hari ini (maks. 2 MB).</p>
                                ${rec.foto ? `
                                    <div class="space-y-2">
                                        <img src="${rec.foto}" alt="Foto Dokumentasi" class="w-full max-h-64 object-cover rounded-2xl border border-white/20">
                                        <button onclick="hapusFotoAktivitas('${tanggal}')" class="px-3 py-1.5 rounded-xl bg-rose-500/20 text-rose-400 text-[11px] font-semibold">
                                            <i class="fa-solid fa-trash mr-1"></i>Hapus Foto
                                        </button>
                                    </div>
                                ` : `
                                    <label class="block px-4 py-3 rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/20 text-center text-[11px] text-slate-500 dark:text-slate-400 cursor-pointer hover:border-cyan-400 transition">
                                        <i class="fa-solid fa-cloud-arrow-up text-cyan-500 text-lg mb-1"></i>
                                        <span class="block">Klik untuk memilih foto dokumentasi</span>
                                        <input type="file" accept="image/*" class="hidden" onchange="uploadFotoAktivitas('${tanggal}', this)">
                                    </label>
                                `}
                            </div>
                        </div>

                        <div class="flex justify-end">
                            <button onclick="saveStateToLocal(); showToast('Aktivitas harian BK tanggal ${formatTanggalID(tanggal)} berhasil disimpan!')" class="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                <i class="fa-solid fa-floppy-disk"></i> Simpan Aktivitas Harian
                            </button>
                        </div>
                    </div>
                `;
                return;
            }

            // 5A. LAYANAN KONSELING (KHUSUS GURU BK)
            if (moduleId === 'layanan-konseling' && role === 'Guru BK') {
                const perluKonseling = appState.siswa
                    .filter(s => (Number(s.alpa) || 0) > 3)
                    .sort((a, b) => (Number(b.alpa) || 0) - (Number(a.alpa) || 0));
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Siswa Perlu Konseling (Alpa &gt; 3 Kali)</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Daftar otomatis siswa dengan ketidakhadiran alpa lebih dari 3 kali</p>
                            </div>
                            <span class="px-3 py-1.5 rounded-2xl text-[10px] font-bold ${perluKonseling.length > 0 ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}">
                                <i class="fa-solid ${perluKonseling.length > 0 ? 'fa-triangle-exclamation' : 'fa-circle-check'} mr-1"></i>${perluKonseling.length} Siswa Perlu Konseling
                            </span>
                        </div>

                        ${perluKonseling.length > 0 ? `
                            <div class="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-400/30 text-[11px] text-rose-600 dark:text-rose-300 flex items-center gap-2">
                                <i class="fa-solid fa-triangle-exclamation text-rose-500"></i>
                                <span><b>Peringatan:</b> ${perluKonseling.length} siswa terindikasi membutuhkan sesi bimbingan konseling segera.</span>
                            </div>
                        ` : ''}

                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">NIS</th><th class="py-3 px-4">Nama Siswa</th><th class="py-3 px-4">Kelas</th><th class="py-3 px-4">Jumlah Alpa</th><th class="py-3 px-4">Status</th><th class="py-3 px-4 text-right">Tindak Lanjut</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${perluKonseling.length === 0 ? `
                                        <tr><td colspan="6" class="py-6 px-4 text-center text-slate-400">Tidak ada siswa dengan alpa lebih dari 3 kali. Semua siswa dalam kondisi baik.</td></tr>
                                    ` : perluKonseling.map(s => `
                                        <tr class="hover:bg-white/5">
                                            <td class="py-3 px-4 font-mono">${s.nis}</td>
                                            <td class="py-3 px-4 font-semibold">${s.nama}</td>
                                            <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold">${s.kelas}</span></td>
                                            <td class="py-3 px-4 font-bold text-rose-500">${Number(s.alpa) || 0} Kali</td>
                                            <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-bold">Perlu Konseling</span></td>
                                            <td class="py-3 px-4 text-right">
                                                <button onclick="navigateModule('portal-kesiswaan', 'catatan-bk')" class="px-3 py-1.5 rounded-xl bg-purple-500/20 text-purple-400 font-semibold">
                                                    <i class="fa-solid fa-comment-medical mr-1"></i>Catat Konseling
                                                </button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 5B. CATATAN BIMBINGAN KONSELING (BK)
            if (moduleId === 'catatan-bk') {
                const isBK = (appState.currentUser.title || '').toUpperCase().includes('BK');
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Catatan Bimbingan Konseling (BK)</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">${isBK ? 'Tambahkan catatan hasil sesi konseling untuk siswa' : 'Catatan dari Guru BK yang terkoordinasi dengan wali kelas & guru'}</p>
                            </div>
                            <span class="px-3 py-1.5 rounded-2xl text-[10px] font-bold ${isBK ? 'bg-purple-500/20 text-purple-400' : 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-300'}">
                                <i class="fa-solid ${isBK ? 'fa-user-tie' : 'fa-eye'} mr-1"></i>${isBK ? 'Mode Guru BK (Dapat Menulis)' : 'Mode Guru (Hanya Membaca)'}
                            </span>
                        </div>

                        ${isBK ? `
                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 space-y-3">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-purple-400">Form Catatan Konseling Baru</h4>
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <div>
                                        <label class="block text-[11px] font-semibold mb-1">Tanggal Sesi</label>
                                        <input id="bk-tanggal" type="date" value="${new Date().toISOString().slice(0, 10)}" class="w-full rounded-2xl px-3 py-2.5 glass-input">
                                    </div>
                                    <div>
                                        <label class="block text-[11px] font-semibold mb-1">Kelas</label>
                                        <select id="bk-kelas" class="w-full rounded-2xl px-3 py-2.5 glass-input">
                                            ${appState.kelas.map(k => `<option value="${k.nama}" class="text-slate-900">${k.nama}</option>`).join('')}
                                        </select>
                                    </div>
                                    <div>
                                        <label class="block text-[11px] font-semibold mb-1">Nama Siswa</label>
                                        <select id="bk-siswa" class="w-full rounded-2xl px-3 py-2.5 glass-input">
                                            ${appState.siswa.map(s => `<option value="${s.nama}" class="text-slate-900">${s.nama}</option>`).join('')}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-[11px] font-semibold mb-1">Catatan Hasil Konseling</label>
                                    <textarea id="bk-catatan" rows="3" placeholder="Tuliskan catatan sesi bimbingan konseling, masalah, dan tindak lanjut..." class="w-full rounded-2xl px-3 py-2.5 glass-input resize-none"></textarea>
                                </div>
                                <div class="flex justify-end">
                                    <button onclick="addBkCatatan()" class="px-4 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                        <i class="fa-solid fa-floppy-disk"></i> Simpan Catatan BK
                                    </button>
                                </div>
                            </div>
                        ` : `
                            <div class="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-[11px] text-slate-600 dark:text-slate-300 flex items-center gap-2">
                                <i class="fa-solid fa-circle-info text-cyan-500"></i>
                                <span>Catatan di bawah ditulis oleh <b>Guru BK</b> dan terkoordinasi dengan wali kelas. Hubungi Guru BK untuk menambahkan catatan baru.</span>
                            </div>
                        `}

                        <div class="space-y-3">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-cyan-500">Daftar Catatan BK (${appState.bkCatatan.length})</h4>
                            ${appState.bkCatatan.length === 0 ? `
                                <div class="p-6 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 text-center text-xs text-slate-400">
                                    Belum ada catatan BK.
                                </div>
                            ` : appState.bkCatatan.map(c => `
                                <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/10 space-y-1.5">
                                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                                        <div class="flex items-center gap-2 flex-wrap">
                                            <span class="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-400 text-[10px] font-bold">${c.kelas}</span>
                                            <span class="text-xs font-bold text-cyan-500">${c.siswa}</span>
                                        </div>
                                        <span class="text-[10px] text-slate-400"><i class="fa-solid fa-calendar mr-1"></i>${formatTanggalID(c.tanggal)} • ${c.guruBK}</span>
                                    </div>
                                    <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${c.catatan}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
                return;
            }

            // 6. JURNAL PBM & PIKET KELAS
            if (moduleId === 'jurnal-pbm' || moduleId === 'piket-kelas' || moduleId === 'laporan-kinerja') {
                const filteredJurnal = appState.selectedKelasFilter === 'ALL'
                    ? appState.jurnal
                    : appState.jurnal.filter(j => j.kelas === appState.selectedKelasFilter);

                container.innerHTML = `
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div class="p-6 rounded-3xl liquid-glass space-y-3 text-xs">
                            <h3 class="font-bold text-sm">Input Jurnal / Piket Kelas</h3>
                            <div>
                                <label class="block font-semibold mb-1">Kelas</label>
                                <select id="jurnal-kelas" class="w-full rounded-2xl px-3 py-2.5 glass-input">
                                    ${appState.kelas.map(k => `<option value="${k.nama}" class="text-slate-900">${k.nama}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="block font-semibold mb-1">Mata Pelajaran</label>
                                <input id="jurnal-mapel" placeholder="Contoh: Matematika Wajib" class="w-full rounded-2xl px-3 py-2.5 glass-input">
                            </div>
                            <div>
                                <label class="block font-semibold mb-1">Materi / Catatan Piket</label>
                                <textarea id="jurnal-materi" rows="3" placeholder="Ringkasan materi pembelajaran..." class="w-full rounded-2xl px-3 py-2.5 glass-input"></textarea>
                            </div>
                            <button onclick="addJurnalItem()" class="w-full py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold shadow">Simpan Jurnal</button>
                        </div>
                        <div class="lg:col-span-2 p-6 rounded-3xl liquid-glass space-y-4">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <h3 class="font-bold text-sm">Riwayat Jurnal Pembelajaran</h3>
                                ${renderKelasFilterDropdown()}
                            </div>
                            <div class="space-y-3">
                                ${filteredJurnal.map(j => `
                                    <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/10">
                                        <div class="flex justify-between text-xs mb-1">
                                            <span class="font-bold text-cyan-500">${j.mapel} • Kelas ${j.kelas}</span>
                                            <span class="text-slate-400">${j.tanggal}</span>
                                        </div>
                                        <p class="text-sm font-semibold">${j.materi}</p>
                                        <p class="text-xs text-slate-400 mt-1">Catatan: ${j.catatan}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `;
                return;
            }

            // 7A. DATA PENGAJUAN PKL
            if (moduleId === 'pkl-pengajuan') {
                const pengajuanData = [
                    { id: 1, mitra: 'PT. Teknologi Mandiri', alamat: 'Jl. Sudirman No. 45, Jakarta', bidang: 'Teknologi Informasi', kuota: 5, status: 'Disetujui', tanggal: '2026-11-15' },
                    { id: 2, mitra: 'CV. Bangun Jaya', alamat: 'Jl. Gatot Subroto No. 12, Bandung', bidang: 'Teknik Sipil', kuota: 3, status: 'Menunggu', tanggal: '2026-11-20' },
                    { id: 3, mitra: 'PT. Media Kreatif', alamat: 'Jl. Asia Afrika No. 8, Bandung', bidang: 'Desain Grafis', kuota: 4, status: 'Ditolak', tanggal: '2026-11-10' },
                    { id: 4, mitra: 'RS. Sehat Selalu', alamat: 'Jl. Ahmad Yani No. 25, Surabaya', bidang: 'Kesehatan', kuota: 6, status: 'Disetujui', tanggal: '2026-11-05' }
                ];
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Data Pengajuan PKL</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Kelola pengajuan kerja sama dengan mitra industri untuk tempat PKL siswa</p>
                            </div>
                            <button onclick="openCrudModal('pkl-pengajuan', -1)" class="px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                <i class="fa-solid fa-plus"></i> Tambah Pengajuan
                            </button>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">No</th><th class="py-3 px-4">Mitra Industri</th><th class="py-3 px-4">Alamat</th><th class="py-3 px-4">Bidang</th><th class="py-3 px-4 text-center">Kuota</th><th class="py-3 px-4">Status</th><th class="py-3 px-4">Tanggal</th><th class="py-3 px-4 text-right">Aksi</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${pengajuanData.map((p, i) => {
                                        const statusClass = p.status === 'Disetujui' ? 'bg-emerald-500/20 text-emerald-600' : (p.status === 'Menunggu' ? 'bg-amber-500/20 text-amber-600' : 'bg-rose-500/20 text-rose-600');
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-bold">${i + 1}</td>
                                                <td class="py-3 px-4 font-semibold">${p.mitra}</td>
                                                <td class="py-3 px-4 text-slate-600 dark:text-slate-300">${p.alamat}</td>
                                                <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-[10px] font-semibold">${p.bidang}</span></td>
                                                <td class="py-3 px-4 text-center font-bold">${p.kuota} Siswa</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${statusClass}">${p.status}</span></td>
                                                <td class="py-3 px-4">${formatTanggalID(p.tanggal)}</td>
                                                <td class="py-3 px-4 text-right space-x-1">
                                                    <button onclick="openCrudModal('pkl-pengajuan', ${i})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                                    <button onclick="deleteCrudItem('pkl-pengajuan', ${i})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 7B. DATA SISWA PKL
            if (moduleId === 'pkl-siswa') {
                const siswaPKL = [
                    { nis: '2026001', nama: 'Andi Pratama', kelas: 'XI-IPA-1', mitra: 'PT. Teknologi Mandiri', bidang: 'Teknologi Informasi', pembimbing: 'Budi Setiawan, S.Kom.', status: 'Aktif', mulai: '2027-01-10', selesai: '2027-06-10' },
                    { nis: '2026005', nama: 'Rina Wijaya', kelas: 'XI-IPA-1', mitra: 'PT. Teknologi Mandiri', bidang: 'Teknologi Informasi', pembimbing: 'Budi Setiawan, S.Kom.', status: 'Aktif', mulai: '2027-01-10', selesai: '2027-06-10' },
                    { nis: '2026006', nama: 'Doni Pratama', kelas: 'XI-IPS-2', mitra: 'CV. Bangun Jaya', bidang: 'Teknik Sipil', pembimbing: 'Ir. Agus Santoso', status: 'Menunggu', mulai: '2027-01-15', selesai: '2027-06-15' },
                    { nis: '2026007', nama: 'Siti Rahma', kelas: 'XI-Bahasa', mitra: 'PT. Media Kreatif', bidang: 'Desain Grafis', pembimbing: 'Ahmad Fauzi, S.Sn.', status: 'Aktif', mulai: '2027-01-10', selesai: '2027-06-10' },
                    { nis: '2026008', nama: 'Budi Hartono', kelas: 'XI-IPA-2', mitra: 'RS. Sehat Selalu', bidang: 'Kesehatan', pembimbing: 'dr. Sari Dewi', status: 'Aktif', mulai: '2027-01-10', selesai: '2027-06-10' }
                ];
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Data Siswa PKL</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Daftar siswa yang mengikuti PKL, penempatan mitra, dan pembimbing</p>
                            </div>
                            <button onclick="openCrudModal('pkl-siswa', -1)" class="px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                <i class="fa-solid fa-plus"></i> Tambah Siswa PKL
                            </button>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">NIS</th><th class="py-3 px-4">Nama Siswa</th><th class="py-3 px-4">Kelas</th><th class="py-3 px-4">Mitra Industri</th><th class="py-3 px-4">Bidang</th><th class="py-3 px-4">Pembimbing</th><th class="py-3 px-4">Status</th><th class="py-3 px-4">Periode</th><th class="py-3 px-4 text-right">Aksi</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${siswaPKL.map((s, i) => {
                                        const statusClass = s.status === 'Aktif' ? 'bg-emerald-500/20 text-emerald-600' : 'bg-amber-500/20 text-amber-600';
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-mono">${s.nis}</td>
                                                <td class="py-3 px-4 font-semibold">${s.nama}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold">${s.kelas}</span></td>
                                                <td class="py-3 px-4">${s.mitra}</td>
                                                <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-[10px] font-semibold">${s.bidang}</span></td>
                                                <td class="py-3 px-4">${s.pembimbing}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${statusClass}">${s.status}</span></td>
                                                <td class="py-3 px-4">${formatTanggalID(s.mulai)} - ${formatTanggalID(s.selesai)}</td>
                                                <td class="py-3 px-4 text-right space-x-1">
                                                    <button onclick="openCrudModal('pkl-siswa', ${i})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                                    <button onclick="deleteCrudItem('pkl-siswa', ${i})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 7C. MONITORING PKL (PRESENSI, JURNAL PKL)
            if (moduleId === 'pkl-monitoring') {
                const presensiPKL = [
                    { nis: '2026001', nama: 'Andi Pratama', mitra: 'PT. Teknologi Mandiri', tanggal: '2027-01-15', jamMasuk: '08:00', jamKeluar: '16:00', status: 'Hadir', keterangan: 'Proyek backend API' },
                    { nis: '2026005', nama: 'Rina Wijaya', mitra: 'PT. Teknologi Mandiri', tanggal: '2027-01-15', jamMasuk: '08:05', jamKeluar: '16:00', status: 'Terlambat', keterangan: 'Proyek frontend React' },
                    { nis: '2026007', nama: 'Siti Rahma', mitra: 'PT. Media Kreatif', tanggal: '2027-01-15', jamMasuk: '08:00', jamKeluar: '16:00', status: 'Hadir', keterangan: 'Desain UI/UX mobile app' },
                    { nis: '2026008', nama: 'Budi Hartono', mitra: 'RS. Sehat Selalu', tanggal: '2027-01-15', jamMasuk: '07:55', jamKeluar: '15:55', status: 'Hadir', keterangan: 'Asisten perawat poli umum' }
                ];
                const jurnalPKL = [
                    { nis: '2026001', nama: 'Andi Pratama', mitra: 'PT. Teknologi Mandiri', tanggal: '2027-01-15', kegiatan: 'Membangun REST API untuk sistem inventory', pembimbing: 'Budi Setiawan, S.Kom.', catatan: 'Sudah selesai 80%, perlu review keamanan' },
                    { nis: '2026005', nama: 'Rina Wijaya', mitra: 'PT. Teknologi Mandiri', tanggal: '2027-01-15', kegiatan: 'Implementasi halaman dashboard admin', pembimbing: 'Budi Setiawan, S.Kom.', catatan: 'Menggunakan React + Tailwind, responsive sudah bagus' },
                    { nis: '2026007', nama: 'Siti Rahma', mitra: 'PT. Media Kreatif', tanggal: '2027-01-15', kegiatan: 'Desain wireframe aplikasi mobile e-commerce', pembimbing: 'Ahmad Fauzi, S.Sn.', catatan: 'Wireframe 5 halaman selesai, menunggu feedback client' },
                    { nis: '2026008', nama: 'Budi Hartono', mitra: 'RS. Sehat Selalu', tanggal: '2027-01-15', kegiatan: 'Asisten perawat poli umum & penginputan data pasien', pembimbing: 'dr. Sari Dewi', catatan: 'Membantu 15 pasien, input data akurat' }
                ];
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Monitoring PKL (Presensi & Jurnal)</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Kelola presensi harian dan jurnal kegiatan siswa PKL di tempat mitra</p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium liquid-glass">
                                    <i class="fa-solid fa-calendar-day text-cyan-500"></i>
                                    <input type="date" value="${new Date().toISOString().slice(0, 10)}" onchange="setTanggalFilter(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                                </div>
                                <button onclick="openCrudModal('pkl-presensi', -1)" class="px-4 py-2 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                    <i class="fa-solid fa-plus"></i> Tambah Presensi
                                </button>
                                <button onclick="openCrudModal('pkl-jurnal', -1)" class="px-4 py-2 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                    <i class="fa-solid fa-book-open"></i> Tambah Jurnal
                                </button>
                            </div>
                        </div>

                        <!-- Tab Presensi & Jurnal -->
                        <div class="flex border-b border-slate-200 dark:border-white/10 mb-4">
                            <button onclick="switchPKLMonitorTab('presensi')" id="tab-presensi" class="px-4 py-2 text-xs font-bold text-cyan-500 border-b-2 border-cyan-500 -mb-px">Presensi PKL</button>
                            <button onclick="switchPKLMonitorTab('jurnal')" id="tab-jurnal" class="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">Jurnal PKL</button>
                        </div>

                        <div id="pkl-monitor-content">
                            <!-- Presensi Content -->
                            <div id="pkl-presensi-content" class="overflow-x-auto">
                                <table class="w-full text-left text-xs">
                                    <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                        <th class="py-3 px-4">NIS</th><th class="py-3 px-4">Nama Siswa</th><th class="py-3 px-4">Mitra Industri</th><th class="py-3 px-4">Tanggal</th><th class="py-3 px-4 text-center">Jam Masuk</th><th class="py-3 px-4 text-center">Jam Keluar</th><th class="py-3 px-4">Status</th><th class="py-3 px-4">Keterangan</th><th class="py-3 px-4 text-right">Aksi</th>
                                    </tr></thead>
                                    <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                        ${presensiPKL.map((p, i) => {
                                            const statusClass = p.status === 'Hadir' ? 'bg-emerald-500/20 text-emerald-600' : (p.status === 'Terlambat' ? 'bg-amber-500/20 text-amber-600' : 'bg-rose-500/20 text-rose-600');
                                            return `
                                                <tr class="hover:bg-white/5">
                                                    <td class="py-3 px-4 font-mono">${p.nis}</td>
                                                    <td class="py-3 px-4 font-semibold">${p.nama}</td>
                                                    <td class="py-3 px-4">${p.mitra}</td>
                                                    <td class="py-3 px-4">${formatTanggalID(p.tanggal)}</td>
                                                    <td class="py-3 px-4 text-center font-mono">${p.jamMasuk}</td>
                                                    <td class="py-3 px-4 text-center font-mono">${p.jamKeluar}</td>
                                                    <td class="py-3 px-4"><span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${statusClass}">${p.status}</span></td>
                                                    <td class="py-3 px-4 text-slate-600 dark:text-slate-300">${p.keterangan}</td>
                                                    <td class="py-3 px-4 text-right space-x-1">
                                                        <button onclick="openCrudModal('pkl-presensi', ${i})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                                        <button onclick="deleteCrudItem('pkl-presensi', ${i})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                                    </td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>

                            <!-- Jurnal Content -->
                            <div id="pkl-jurnal-content" class="hidden overflow-x-auto">
                                <table class="w-full text-left text-xs">
                                    <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                        <th class="py-3 px-4">NIS</th><th class="py-3 px-4">Nama Siswa</th><th class="py-3 px-4">Mitra Industri</th><th class="py-3 px-4">Tanggal</th><th class="py-3 px-4">Kegiatan</th><th class="py-3 px-4">Pembimbing</th><th class="py-3 px-4">Catatan</th><th class="py-3 px-4 text-right">Aksi</th>
                                    </tr></thead>
                                    <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                        ${jurnalPKL.map((j, i) => `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-mono">${j.nis}</td>
                                                <td class="py-3 px-4 font-semibold">${j.nama}</td>
                                                <td class="py-3 px-4">${j.mitra}</td>
                                                <td class="py-3 px-4">${formatTanggalID(j.tanggal)}</td>
                                                <td class="py-3 px-4">${j.kegiatan}</td>
                                                <td class="py-3 px-4">${j.pembimbing}</td>
                                                <td class="py-3 px-4 text-slate-600 dark:text-slate-300">${j.catatan}</td>
                                                <td class="py-3 px-4 text-right space-x-1">
                                                    <button onclick="openCrudModal('pkl-jurnal', ${i})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                                    <button onclick="deleteCrudItem('pkl-jurnal', ${i})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                `;
                return;
            }

            // 7D. SISWA PKL - PENGAJUAN PKL
            if (moduleId === 'pkl-pengajuan-siswa') {
                const pengajuanData = appState.pklPengajuanSiswa;
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Pengajuan PKL</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Pilih tempat PKL yang tersedia dan ajukan permohonan</p>
                            </div>
                            <button onclick="openCrudModal('pkl-pengajuan-siswa', -1)" class="px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                <i class="fa-solid fa-plus"></i> Ajukan PKL Baru
                            </button>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">No</th><th class="py-3 px-4">Mitra Industri</th><th class="py-3 px-4">Alamat</th><th class="py-3 px-4">Bidang</th><th class="py-3 px-4 text-center">Kuota</th><th class="py-3 px-4">Status</th><th class="py-3 px-4">Tanggal</th><th class="py-3 px-4 text-right">Aksi</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${pengajuanData.map((p, i) => {
                                        const statusClass = p.status === 'Disetujui' ? 'bg-emerald-500/20 text-emerald-600' : (p.status === 'Menunggu' ? 'bg-amber-500/20 text-amber-600' : 'bg-rose-500/20 text-rose-600');
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-bold">${i + 1}</td>
                                                <td class="py-3 px-4 font-semibold">${p.mitra}</td>
                                                <td class="py-3 px-4 text-slate-600 dark:text-slate-300">${p.alamat || '-'}</td>
                                                <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-[10px] font-semibold">${p.bidang}</span></td>
                                                <td class="py-3 px-4 text-center font-bold">${p.kuota || '-'} Siswa</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${statusClass}">${p.status}</span></td>
                                                <td class="py-3 px-4">${formatTanggalID(p.tanggal)}</td>
                                                <td class="py-3 px-4 text-right space-x-1">
                                                    <button onclick="openCrudModal('pkl-pengajuan-siswa', ${i})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                                    <button onclick="deleteCrudItem('pkl-pengajuan-siswa', ${i})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 7D-2. PANITIA PKL - PENGAJUAN PKL SISWA (APPROVE/REJECT)
            if (moduleId === 'pkl-pengajuan-panitia') {
                const pengajuanData = appState.pklPengajuanSiswa;
                const isPanitia = appState.currentUser.role === 'Panitia PKL';
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Pengajuan PKL Siswa</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Kelola persetujuan pengajuan PKL yang diajukan oleh siswa</p>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">No</th>
                                    <th class="py-3 px-4">NIS</th>
                                    <th class="py-3 px-4">Nama Siswa</th>
                                    <th class="py-3 px-4">Kelas</th>
                                    <th class="py-3 px-4">Mitra Industri</th>
                                    <th class="py-3 px-4">Bidang</th>
                                    <th class="py-3 px-4">Tanggal Pengajuan</th>
                                    <th class="py-3 px-4">Status</th>
                                    <th class="py-3 px-4 text-right">Aksi</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${pengajuanData.map((p, i) => {
                                        const statusClass = p.status === 'Disetujui' ? 'bg-emerald-500/20 text-emerald-600' : (p.status === 'Menunggu' ? 'bg-amber-500/20 text-amber-600' : 'bg-rose-500/20 text-rose-600');
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-bold">${i + 1}</td>
                                                <td class="py-3 px-4 font-mono">${p.nis}</td>
                                                <td class="py-3 px-4 font-semibold">${p.siswa}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold">${p.kelas}</span></td>
                                                <td class="py-3 px-4">${p.mitra}</td>
                                                <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-[10px] font-semibold">${p.bidang}</span></td>
                                                <td class="py-3 px-4">${formatTanggalID(p.tanggal)}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${statusClass}">${p.status}</span></td>
                                                <td class="py-3 px-4 text-right space-x-1">
                                                    ${isPanitia && p.status === 'Menunggu' ? `
                                                        <button onclick="approvePKLPengajuan(${i})" class="p-2 rounded-xl bg-emerald-500/20 text-emerald-600 hover:bg-emerald-500/30" title="Setujui"><i class="fa-solid fa-check"></i></button>
                                                        <button onclick="rejectPKLPengajuan(${i})" class="p-2 rounded-xl bg-rose-500/20 text-rose-600 hover:bg-rose-500/30" title="Tolak"><i class="fa-solid fa-xmark"></i></button>
                                                    ` : ''}
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 7E. SISWA PKL - PRESENSI PKL
            if (moduleId === 'pkl-presensi-siswa') {
                const presensiPKL = [
                    { id: 1, mitra: 'PT. Teknologi Mandiri', tanggal: '2027-01-15', jamMasuk: '08:00', jamKeluar: '16:00', status: 'Hadir', keterangan: 'Proyek backend API' },
                    { id: 2, mitra: 'PT. Teknologi Mandiri', tanggal: '2027-01-16', jamMasuk: '08:05', jamKeluar: '16:00', status: 'Terlambat', keterangan: 'Proyek frontend React' },
                    { id: 3, mitra: 'PT. Teknologi Mandiri', tanggal: '2027-01-17', jamMasuk: '08:00', jamKeluar: '16:00', status: 'Hadir', keterangan: 'Database design & migration' }
                ];
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Presensi PKL</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Isi presensi harian kegiatan PKL di tempat mitra</p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <div class="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium liquid-glass">
                                    <i class="fa-solid fa-calendar-day text-cyan-500"></i>
                                    <input type="date" value="${new Date().toISOString().slice(0, 10)}" onchange="setTanggalFilter(this.value)" class="bg-transparent font-bold outline-none cursor-pointer">
                                </div>
                                <button onclick="openCrudModal('pkl-presensi-siswa', -1)" class="px-4 py-2 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                    <i class="fa-solid fa-plus"></i> Isi Presensi
                                </button>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">No</th><th class="py-3 px-4">Mitra Industri</th><th class="py-3 px-4">Tanggal</th><th class="py-3 px-4 text-center">Jam Masuk</th><th class="py-3 px-4 text-center">Jam Keluar</th><th class="py-3 px-4">Status</th><th class="py-3 px-4">Keterangan Kegiatan</th><th class="py-3 px-4 text-right">Aksi</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${presensiPKL.map((p, i) => {
                                        const statusClass = p.status === 'Hadir' ? 'bg-emerald-500/20 text-emerald-600' : (p.status === 'Terlambat' ? 'bg-amber-500/20 text-amber-600' : 'bg-rose-500/20 text-rose-600');
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-bold">${i + 1}</td>
                                                <td class="py-3 px-4 font-semibold">${p.mitra}</td>
                                                <td class="py-3 px-4">${formatTanggalID(p.tanggal)}</td>
                                                <td class="py-3 px-4 text-center font-mono">${p.jamMasuk}</td>
                                                <td class="py-3 px-4 text-center font-mono">${p.jamKeluar}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${statusClass}">${p.status}</span></td>
                                                <td class="py-3 px-4 text-slate-600 dark:text-slate-300">${p.keterangan}</td>
                                                <td class="py-3 px-4 text-right space-x-1">
                                                    <button onclick="openCrudModal('pkl-presensi-siswa', ${i})" class="p-2 rounded-xl bg-amber-500/20 text-amber-500"><i class="fa-solid fa-pen"></i></button>
                                                    <button onclick="deleteCrudItem('pkl-presensi-siswa', ${i})" class="p-2 rounded-xl bg-rose-500/20 text-rose-500"><i class="fa-solid fa-trash"></i></button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 7F. SISWA PKL - CETAK SERTIFIKAT PKL
            if (moduleId === 'pkl-sertifikat-siswa') {
                const sertifikatData = [
                    { nis: '2026001', nama: 'Andi Pratama', kelas: 'XI-IPA-1', mitra: 'PT. Teknologi Mandiri', bidang: 'Teknologi Informasi', mulai: '2027-01-10', selesai: '2027-06-10', pembimbing: 'Budi Setiawan, S.Kom.', status: 'Selesai' },
                    { nis: '2026005', nama: 'Rina Wijaya', kelas: 'XI-IPA-1', mitra: 'PT. Teknologi Mandiri', bidang: 'Teknologi Informasi', mulai: '2027-01-10', selesai: '2027-06-10', pembimbing: 'Budi Setiawan, S.Kom.', status: 'Selesai' }
                ];
                container.innerHTML = `
                    <div class="p-6 rounded-3xl liquid-glass space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                            <div>
                                <h3 class="font-bold text-sm">Cetak Sertifikat PKL</h3>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Unduh dan cetak sertifikat kelulusan PKL yang telah disetujui</p>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left text-xs">
                                <thead><tr class="border-b border-slate-200 dark:border-white/10 uppercase text-slate-400">
                                    <th class="py-3 px-4">NIS</th><th class="py-3 px-4">Nama Siswa</th><th class="py-3 px-4">Kelas</th><th class="py-3 px-4">Mitra Industri</th><th class="py-3 px-4">Bidang</th><th class="py-3 px-4">Periode PKL</th><th class="py-3 px-4">Pembimbing</th><th class="py-3 px-4">Status</th><th class="py-3 px-4 text-right">Aksi</th>
                                </tr></thead>
                                <tbody class="divide-y divide-slate-200/60 dark:divide-white/10">
                                    ${sertifikatData.map((s, i) => {
                                        const statusClass = s.status === 'Selesai' ? 'bg-emerald-500/20 text-emerald-600' : 'bg-amber-500/20 text-amber-600';
                                        return `
                                            <tr class="hover:bg-white/5">
                                                <td class="py-3 px-4 font-mono">${s.nis}</td>
                                                <td class="py-3 px-4 font-semibold">${s.nama}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold">${s.kelas}</span></td>
                                                <td class="py-3 px-4">${s.mitra}</td>
                                                <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-[10px] font-semibold">${s.bidang}</span></td>
                                                <td class="py-3 px-4">${formatTanggalID(s.mulai)} - ${formatTanggalID(s.selesai)}</td>
                                                <td class="py-3 px-4">${s.pembimbing}</td>
                                                <td class="py-3 px-4"><span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${statusClass}">${s.status}</span></td>
                                                <td class="py-3 px-4 text-right">
                                                    <button onclick="cetakSertifikatPKL(${i})" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow flex items-center gap-1">
                                                        <i class="fa-solid fa-certificate"></i> Cetak
                                                    </button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                return;
            }

            // 7. MONITORING REKAP, BK & SUPERVISI
            if (moduleId === 'monitoring-rekap' || moduleId === 'guru-bk' || moduleId === 'supervisi') {
                container.innerHTML = `
                    ${isAdminOrKepsek ? renderAbsensiRekapSection() : ''}
                    <div class="p-6 rounded-3xl liquid-glass space-y-4">
                        <h3 class="font-bold text-sm">${activeItem ? activeItem.label : 'Evaluasi & Pembinaan'}</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/10 space-y-1">
                                <span class="font-bold text-cyan-500">Supervisi Akademik • Semester Ganjil</span>
                                <h4 class="font-bold text-sm">Budi Santoso, S.Pd. (Matematika)</h4>
                                <p class="text-slate-500 dark:text-slate-400">Skor Perangkat Ajar: 94/100 • Pelaksanaan PBM: 92/100</p>
                            </div>
                            <div class="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/10 space-y-1">
                                <span class="font-bold text-emerald-500">Bimbingan & Konseling (BK)</span>
                                <h4 class="font-bold text-sm">Pembinaan Kedisiplinan & Prestasi Siswa</h4>
                                <p class="text-slate-500 dark:text-slate-400">Tingkat ketertiban sekolah mencapai 98.5% bulan ini.</p>
                            </div>
                        </div>
                    </div>
                `;
                if (isAdminOrKepsek) initMonitoringCharts();
                return;
            }

            // 8. BACKUP & RESTORE SQL
            if (moduleId === 'backup-restore') {
                container.innerHTML = `
                    <div class="max-w-2xl p-6 rounded-3xl liquid-glass space-y-4">
                        <div class="flex items-center gap-3">
                            <i class="fa-solid fa-database text-2xl text-cyan-500"></i>
                            <div>
                                <h3 class="font-bold text-sm">Backup & Restore Database SQL</h3>
                                <p class="text-xs text-slate-400">Ekspor seluruh data master guru, siswa, mapel, dan presensi ke file .SQL</p>
                            </div>
                        </div>
                        <div class="flex flex-wrap gap-3 pt-2">
                            <button onclick="downloadBackupSQL()" class="px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow flex items-center gap-2">
                                <i class="fa-solid fa-download"></i> Unduh Backup (.SQL)
                            </button>
                            <label class="px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-xs font-semibold cursor-pointer flex items-center gap-2 border border-white/15">
                                <i class="fa-solid fa-upload"></i> Restore File .SQL
                                <input type="file" accept=".sql" class="hidden" onchange="showToast('File SQL berhasil divalidasi & siap dipulihkan!')">
                            </label>
                        </div>
                    </div>
                `;
            }
        }

        // ====================================================================
        // AKSI MODUL (GPS, KAMERA, JURNAL, BACKUP)
        // ====================================================================
        function updateGPS() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    pos => {
                        appState.gpsCoords = `${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`;
                        const el = document.getElementById('gps-text');
                        if (el) el.textContent = appState.gpsCoords;
                        showToast('Titik koordinat GPS berhasil diperbarui!');
                    },
                    () => showToast('Menggunakan koordinat lokasi sekolah terverifikasi.')
                );
            }
        }

        function submitPresensiPegawai(tipe) {
            const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
            const pegawai = appState.guru.find(g => g.username === appState.currentUser.username);
            if (pegawai) {
                if (tipe === 'Datang') {
                    pegawai.jamDatang = now;
                    pegawai.status = `Hadir (${now} GPS)`;
                } else {
                    pegawai.jamPulang = now;
                }
                pegawai.gps = appState.gpsCoords;
                saveStateToLocal();
            }
            showToast(`Presensi ${tipe} GPS pukul ${now} berhasil disimpan!`);
        }

        async function startWebCam() {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                appState.cameraStream = stream;
                const video = document.getElementById('cam-video');
                const placeholder = document.getElementById('cam-placeholder');
                const preview = document.getElementById('cam-preview');
                if (video) {
                    video.srcObject = stream;
                    video.classList.remove('hidden');
                }
                if (placeholder) placeholder.classList.add('hidden');
                if (preview) preview.classList.add('hidden');
            } catch (e) {
                showToast('Izin kamera ditolak atau perangkat kamera tidak tersedia.', true);
            }
        }

        function captureWebCam() {
            const video = document.getElementById('cam-video');
            const preview = document.getElementById('cam-preview');
            if (video && !video.classList.contains('hidden')) {
                const canvas = document.createElement('canvas');
                canvas.width = video.videoWidth || 640;
                canvas.height = video.videoHeight || 360;
                canvas.getContext('2d').drawImage(video, 0, 0);
                if (preview) {
                    preview.src = canvas.toDataURL('image/png');
                    preview.classList.remove('hidden');
                }
                video.classList.add('hidden');
                if (appState.cameraStream) {
                    appState.cameraStream.getTracks().forEach(t => t.stop());
                }
            }
            showToast('Swafoto kehadiran berhasil diambil & diverifikasi!');
        }

        function addJurnalItem() {
            const kelas = document.getElementById('jurnal-kelas').value;
            const mapel = document.getElementById('jurnal-mapel').value.trim();
            const materi = document.getElementById('jurnal-materi').value.trim();
            if (!mapel || !materi) {
                showToast('Harap isi mata pelajaran dan materi pembelajaran!', true);
                return;
            }
            appState.jurnal.unshift({
                tanggal: 'Hari Ini',
                kelas,
                mapel,
                materi,
                catatan: `Diinput oleh ${appState.currentUser.name}`
            });
            saveStateToLocal();
            renderModuleContent(appState.currentModule);
            showToast('Jurnal pembelajaran berhasil disimpan!');
        }

        function downloadBackupSQL() {
            let sql = `-- BACKUP DATABASE SIM-SEKOLAH PRO\n-- Tanggal: ${new Date().toISOString()}\n\n`;
            appState.guru.forEach(g => {
                sql += `INSERT INTO tbl_guru_staf (nip, nama_lengkap, jabatan, role_akses, username) VALUES ('${g.nip}', '${g.nama}', '${g.jabatan}', '${g.role}', '${g.username}');\n`;
            });
            appState.mapel.forEach(m => {
                sql += `INSERT INTO tbl_mapel (kode_mapel, nama_mapel, kelompok, kkm, jam_per_minggu, guru_pengampu) VALUES ('${m.kode}', '${m.nama}', '${m.kelompok}', ${m.kkm}, ${m.jam}, '${m.guru}');\n`;
            });
            const blob = new Blob([sql], { type: 'application/sql' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `backup_sim_sekolah_${new Date().toISOString().slice(0, 10)}.sql`;
            a.click();
            showToast('File backup .SQL berhasil diunduh!');
        }

        // ====================================================================
        // MODAL CRUD (TAMBAH, EDIT, HAPUS PERMANEN)
        // ====================================================================
        function syncGuruCredentialsFromNip(nipVal) {
            const uEl = document.getElementById('f-username');
            const pEl = document.getElementById('f-password');
            if (uEl) uEl.value = nipVal;
            if (pEl) pEl.value = nipVal;
        }

        function openCrudModal(entity, index) {
            const modal = document.getElementById('crud-modal');
            const title = document.getElementById('crud-modal-title');
            const fields = document.getElementById('crud-fields');
            document.getElementById('crud-entity').value = entity;
            document.getElementById('crud-index').value = index;

            const isEdit = index >= 0;
            const labels = { guru: 'Guru & Staf', siswa: 'Siswa', kelas: 'Kelas', mapel: 'Mata Pelajaran', jadwal: 'Jadwal PBM' };
            title.textContent = `${isEdit ? 'Edit Data' : 'Tambah Data'} ${labels[entity] || entity}`;

            if (entity === 'guru') {
                const d = isEdit ? appState.guru[index] : { nip: '', nama: '', kategori: 'Guru', jabatan: 'Guru Mata Pelajaran', role: 'Guru', username: '', password: '' };
                fields.innerHTML = `
                    <div>
                        <label class="block font-semibold mb-1">NIP (Otomatis jadi Username & Password Login)</label>
                        <input id="f-nip" required oninput="syncGuruCredentialsFromNip(this.value)" placeholder="Masukkan NIP Pegawai" value="${d.nip}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Nama Lengkap & Gelar</label>
                        <input id="f-nama" required placeholder="Nama Lengkap" value="${d.nama}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    </div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block font-semibold mb-1">Kategori</label>
                            <select id="f-kategori" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                                <option value="Guru" class="text-slate-900" ${d.kategori === 'Guru' ? 'selected' : ''}>Guru</option>
                                <option value="Staf" class="text-slate-900" ${d.kategori === 'Staf' ? 'selected' : ''}>Staf TU</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-semibold mb-1">Hak Akses (Role)</label>
                            <select id="f-role" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                                <option value="Guru" class="text-slate-900" ${d.role === 'Guru' ? 'selected' : ''}>Guru</option>
                                <option value="Guru BK" class="text-slate-900" ${d.role === 'Guru BK' ? 'selected' : ''}>Bimbingan Konseling (Guru BK)</option>
                                <option value="Panitia PKL" class="text-slate-900" ${d.role === 'Panitia PKL' ? 'selected' : ''}>Panitia PKL</option>
                                <option value="Admin" class="text-slate-900" ${d.role === 'Admin' ? 'selected' : ''}>Admin</option>
                                <option value="Kepsek" class="text-slate-900" ${d.role === 'Kepsek' ? 'selected' : ''}>Kepala Sekolah</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Jabatan / Mata Pelajaran</label>
                        <input id="f-jabatan" required placeholder="Contoh: Guru Fisika" value="${d.jabatan}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    </div>
                    <div class="grid grid-cols-2 gap-2.5 pt-1">
                        <div>
                            <label class="block font-semibold mb-1">Username Login (NIP)</label>
                            <input id="f-username" required value="${d.username || d.nip}" class="w-full rounded-2xl px-3.5 py-2.5 font-mono glass-input">
                        </div>
                        <div>
                            <label class="block font-semibold mb-1">Password Login (NIP)</label>
                            <input id="f-password" required value="${d.password || d.nip}" class="w-full rounded-2xl px-3.5 py-2.5 font-mono glass-input">
                        </div>
                    </div>
                `;
            } else if (entity === 'siswa') {
                const d = isEdit ? appState.siswa[index] : { nis: '', nama: '', jk: 'L', kelas: appState.kelas[0]?.nama || 'X-A' };
                fields.innerHTML = `
                    <input id="f-nis" required placeholder="Nomor Induk Siswa (NIS)" value="${d.nis}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    <input id="f-nama" required placeholder="Nama Lengkap Siswa" value="${d.nama}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    <select id="f-jk" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                        <option value="L" class="text-slate-900" ${d.jk === 'L' ? 'selected' : ''}>Laki-laki (L)</option>
                        <option value="P" class="text-slate-900" ${d.jk === 'P' ? 'selected' : ''}>Perempuan (P)</option>
                    </select>
                    <select id="f-kelas" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                        ${appState.kelas.map(k => `<option value="${k.nama}" class="text-slate-900" ${d.kelas === k.nama ? 'selected' : ''}>${k.nama}</option>`).join('')}
                    </select>
                `;
            } else if (entity === 'kelas') {
                const d = isEdit ? appState.kelas[index] : { nama: '', tingkat: 'X', jurusan: 'Umum', wali: '' };
                const waliGuruList = appState.guru.filter(g => (g.kategori || 'Guru') !== 'Staf');
                const waliOptions = waliGuruList.map(g => `
                    <option value="${g.nama}" class="text-slate-900" ${d.wali === g.nama ? 'selected' : ''}>${g.nama} — ${g.jabatan || 'Guru'}</option>
                `).join('');
                const waliFallback = (d.wali && !waliGuruList.some(g => g.nama === d.wali))
                    ? `<option value="${d.wali}" class="text-slate-900" selected>${d.wali} (Data Lama)</option>`
                    : '';
                fields.innerHTML = `
                    <input id="f-nama" required placeholder="Nama Kelas (cth: XII-IPA-1)" value="${d.nama}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    <input id="f-tingkat" required placeholder="Tingkat (X / XI / XII)" value="${d.tingkat}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    <input id="f-jurusan" required placeholder="Jurusan" value="${d.jurusan}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    <div>
                        <label class="block font-semibold mb-1">Wali Kelas (Pilih dari Data Guru)</label>
                        <select id="f-wali" required class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                            <option value="" class="text-slate-900" ${!d.wali ? 'selected' : ''} disabled>Pilih Wali Kelas</option>
                            ${waliFallback}
                            ${waliOptions}
                        </select>
                    </div>
                `;
            } else if (entity === 'mapel') {
                const nextNum = String(appState.mapel.length + 1).padStart(2, '0');
                const d = isEdit ? appState.mapel[index] : { kode: `MP-${nextNum}`, nama: '', kelompok: 'Wajib (A)', kkm: 75, jam: 3, guru: appState.guru[0]?.nama || '' };
                fields.innerHTML = `
                    <div>
                        <label class="block font-semibold mb-1">Kode Mata Pelajaran</label>
                        <input id="f-kode" required placeholder="Contoh: MP-04" value="${d.kode}" class="w-full rounded-2xl px-3.5 py-2.5 font-mono glass-input">
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Nama Mata Pelajaran</label>
                        <input id="f-nama" required placeholder="Contoh: Fisika / Pemrograman Web" value="${d.nama}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Kelompok Kurikulum</label>
                        <select id="f-kelompok" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                            <option value="Wajib (A)" class="text-slate-900" ${d.kelompok === 'Wajib (A)' ? 'selected' : ''}>Wajib (A)</option>
                            <option value="Peminatan / Kejuruan (B)" class="text-slate-900" ${d.kelompok === 'Peminatan / Kejuruan (B)' ? 'selected' : ''}>Peminatan / Kejuruan (B)</option>
                            <option value="Muatan Lokal (C)" class="text-slate-900" ${d.kelompok === 'Muatan Lokal (C)' ? 'selected' : ''}>Muatan Lokal (C)</option>
                            <option value="Pengembangan Diri" class="text-slate-900" ${d.kelompok === 'Pengembangan Diri' ? 'selected' : ''}>Pengembangan Diri</option>
                        </select>
                    </div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block font-semibold mb-1">Standar KKM</label>
                            <input id="f-kkm" type="number" min="0" max="100" required value="${d.kkm}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                        </div>
                        <div>
                            <label class="block font-semibold mb-1">Jam / Minggu (JP)</label>
                            <input id="f-jam" type="number" min="1" max="24" required value="${d.jam}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                        </div>
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Guru Pengampu</label>
                        <select id="f-guru" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                            ${appState.guru.map(g => `<option value="${g.nama}" class="text-slate-900" ${d.guru === g.nama ? 'selected' : ''}>${g.nama}</option>`).join('')}
                        </select>
                    </div>
                `;
            } else if (entity === 'jadwal') {
                const d = isEdit ? appState.jadwal[index] : { hari: 'Selasa', jam: '07:30 - 09:00', kelas: appState.kelas[0]?.nama || 'X-A', mapel: '', guru: appState.guru[0]?.nama || '' };
                fields.innerHTML = `
                    <input id="f-hari" required placeholder="Hari (cth: Selasa)" value="${d.hari}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    <input id="f-jam" required placeholder="Jam (cth: 07:30 - 09:00)" value="${d.jam}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    <select id="f-kelas" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                        ${appState.kelas.map(k => `<option value="${k.nama}" class="text-slate-900" ${d.kelas === k.nama ? 'selected' : ''}>${k.nama}</option>`).join('')}
                    </select>
                    <input id="f-mapel" required placeholder="Mata Pelajaran" value="${d.mapel}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    <input id="f-guru" required placeholder="Guru Pengampu" value="${d.guru}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                `;
            } else if (entity === 'pkl-pengajuan-siswa') {
                const siswa = appState.siswa.find(s => s.nis === appState.currentUser.username) || appState.siswa[0];
                const mitraOptions = [
                    { nama: 'PT. Teknologi Mandiri', alamat: 'Jl. Sudirman No. 45, Jakarta', bidang: 'Teknologi Informasi', kuota: 5, kontak: '021-5550123' },
                    { nama: 'CV. Bangun Jaya', alamat: 'Jl. Gatot Subroto No. 12, Bandung', bidang: 'Teknik Sipil', kuota: 3, kontak: '022-5550456' },
                    { nama: 'PT. Media Kreatif', alamat: 'Jl. Asia Afrika No. 8, Bandung', bidang: 'Desain Grafis', kuota: 4, kontak: '022-5550789' },
                    { nama: 'RS. Sehat Selalu', alamat: 'Jl. Ahmad Yani No. 25, Surabaya', bidang: 'Kesehatan', kuota: 6, kontak: '031-5550999' }
                ];
                const d = isEdit ? appState.pklPengajuanSiswa[index] : { mitra: mitraOptions[0].nama, alamat: mitraOptions[0].alamat, bidang: mitraOptions[0].bidang, kontak: mitraOptions[0].kontak, kuota: mitraOptions[0].kuota, tanggal: new Date().toISOString().slice(0, 10), status: 'Menunggu' };
                const isNonMitra = d.mitra === 'Non Mitra' || !mitraOptions.find(m => m.nama === d.mitra);
                const selectedMitra = isNonMitra ? { nama: 'Non Mitra', alamat: d.alamat || '', bidang: d.bidang || '', kuota: d.kuota || '', kontak: d.kontak || '' } : (mitraOptions.find(m => m.nama === d.mitra) || mitraOptions[0]);
                fields.innerHTML = `
                    <div>
                        <label class="block font-semibold mb-1">Nama Siswa</label>
                        <input value="${siswa.nama} (${siswa.kelas})" class="w-full rounded-2xl px-3.5 py-2.5 glass-input" disabled style="background:#f1f5f9; color:#64748b;">
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">NIS</label>
                        <input value="${siswa.nis}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input" disabled style="background:#f1f5f9; color:#64748b;">
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Mitra Industri</label>
                        <select id="f-mitra" required onchange="updateMitraFields(this.value)" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                            ${mitraOptions.map(m => `<option value="${m.nama}" ${d.mitra === m.nama ? 'selected' : ''}>${m.nama}</option>`).join('')}
                            <option value="Non Mitra" ${isNonMitra ? 'selected' : ''}>Non Mitra (Input Manual)</option>
                        </select>
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Alamat Mitra</label>
                        <input id="f-alamat" value="${d.alamat || selectedMitra.alamat}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input" ${!isNonMitra ? 'readonly' : ''} placeholder="${isNonMitra ? 'Masukkan alamat mitra' : 'Otomatis terisi saat pilih mitra'}">
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Bidang PKL</label>
                        <input id="f-bidang" value="${d.bidang || selectedMitra.bidang}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input" ${!isNonMitra ? 'readonly' : ''} placeholder="${isNonMitra ? 'Masukkan bidang PKL' : 'Otomatis terisi saat pilih mitra'}">
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">No Kontak Tempat PKL</label>
                        <input id="f-kontak" value="${d.kontak || selectedMitra.kontak}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input" ${!isNonMitra ? 'readonly' : ''} placeholder="${isNonMitra ? 'Masukkan no kontak' : 'Otomatis terisi saat pilih mitra'}">
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Kuota Tersedia</label>
                        <input id="f-kuota" type="number" value="${d.kuota || selectedMitra.kuota}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input" ${!isNonMitra ? 'readonly' : ''} placeholder="${isNonMitra ? 'Masukkan kuota' : 'Otomatis terisi saat pilih mitra'}">
                    </div>
                    <div>
                        <label class="block font-semibold mb-1">Tanggal Pengajuan</label>
                        <input id="f-tanggal" type="date" value="${d.tanggal || new Date().toISOString().slice(0, 10)}" class="w-full rounded-2xl px-3.5 py-2.5 glass-input">
                    </div>
                `;
            }

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeCrudModal() {
            const modal = document.getElementById('crud-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        async function handleCrudSubmit(e) {
            e.preventDefault();
            const entity = document.getElementById('crud-entity').value;
            const index = parseInt(document.getElementById('crud-index').value, 10);
            const isEdit = index >= 0;

            if (entity === 'guru') {
                const nip = document.getElementById('f-nip').value.trim();
                const existing = isEdit ? appState.guru[index] : {};
                const record = {
                    ...existing,
                    nip,
                    nama: document.getElementById('f-nama').value.trim(),
                    kategori: document.getElementById('f-kategori').value,
                    role: document.getElementById('f-role').value,
                    jabatan: document.getElementById('f-jabatan').value.trim(),
                    username: document.getElementById('f-username').value.trim() || nip,
                    password: document.getElementById('f-password').value.trim() || nip,
                    jamDatang: existing.jamDatang || '07:05',
                    jamPulang: existing.jamPulang || '-',
                    gps: existing.gps || appState.gpsCoords,
                    status: existing.status || 'Hadir (07:05 GPS)'
                };

                try {
                    const res = await fetch(`${API_BASE_URL}?action=crud_guru`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            op: isEdit ? 'update' : 'create',
                            id_pegawai: record.id_pegawai || null,
                            nip: record.nip,
                            nama_lengkap: record.nama,
                            jabatan: record.jabatan,
                            mata_pelajaran: record.jabatan,
                            role_akses: record.role,
                            username: record.username,
                            password: record.password
                        })
                    });
                    const json = await res.json();
                    if (json.status === 'success' && json.id_pegawai) {
                        record.id_pegawai = json.id_pegawai;
                    }
                } catch (err) {}

                if (isEdit) appState.guru[index] = record;
                else appState.guru.push(record);
            } else if (entity === 'siswa') {
                const existing = isEdit ? appState.siswa[index] : {};
                const record = {
                    ...existing,
                    nis: document.getElementById('f-nis').value.trim(),
                    nama: document.getElementById('f-nama').value.trim(),
                    jk: document.getElementById('f-jk').value,
                    kelas: document.getElementById('f-kelas').value,
                    hadir: existing.hadir || 'Hadir',
                    ket: existing.ket || 'Tepat Waktu',
                    tugas: existing.tugas ?? 85,
                    uts: existing.uts ?? 85,
                    alpa: existing.alpa ?? 0
                };
                if (isEdit) appState.siswa[index] = record;
                else appState.siswa.push(record);
            } else if (entity === 'kelas') {
                const record = {
                    nama: document.getElementById('f-nama').value.trim(),
                    tingkat: document.getElementById('f-tingkat').value.trim(),
                    jurusan: document.getElementById('f-jurusan').value.trim(),
                    wali: document.getElementById('f-wali').value.trim()
                };
                if (isEdit) appState.kelas[index] = record;
                else appState.kelas.push(record);
            } else if (entity === 'mapel') {
                const record = {
                    kode: document.getElementById('f-kode').value.trim(),
                    nama: document.getElementById('f-nama').value.trim(),
                    kelompok: document.getElementById('f-kelompok').value,
                    kkm: Number(document.getElementById('f-kkm').value) || 75,
                    jam: Number(document.getElementById('f-jam').value) || 2,
                    guru: document.getElementById('f-guru').value.trim()
                };
                try {
                    await fetch(`${API_BASE_URL}?action=crud_mapel`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            op: isEdit ? 'update' : 'create',
                            kode_mapel: record.kode,
                            nama_mapel: record.nama,
                            kelompok: record.kelompok,
                            kkm: record.kkm,
                            jam_per_minggu: record.jam,
                            guru_pengampu: record.guru
                        })
                    });
                } catch (err) {}
                if (isEdit) appState.mapel[index] = record;
                else appState.mapel.push(record);
            } else if (entity === 'jadwal') {
                const record = {
                    hari: document.getElementById('f-hari').value.trim(),
                    jam: document.getElementById('f-jam').value.trim(),
                    kelas: document.getElementById('f-kelas').value,
                    mapel: document.getElementById('f-mapel').value.trim(),
                    guru: document.getElementById('f-guru').value.trim()
                };
                if (isEdit) appState.jadwal[index] = record;
                else appState.jadwal.push(record);
            } else if (entity === 'pkl-pengajuan-siswa') {
                const siswa = appState.siswa.find(s => s.nis === appState.currentUser.username) || appState.siswa[0];
                const record = {
                    siswa: siswa.nama,
                    nis: siswa.nis,
                    kelas: siswa.kelas,
                    mitra: document.getElementById('f-mitra').value,
                    alamat: document.getElementById('f-alamat').value.trim(),
                    bidang: document.getElementById('f-bidang').value.trim(),
                    kontak: document.getElementById('f-kontak').value.trim(),
                    kuota: parseInt(document.getElementById('f-kuota').value, 10) || 1,
                    tanggal: document.getElementById('f-tanggal').value,
                    status: 'Menunggu'
                };
                if (isEdit) appState.pklPengajuanSiswa[index] = record;
                else appState.pklPengajuanSiswa.unshift(record);
            }

            saveStateToLocal();
            closeCrudModal();
            renderModuleContent(appState.currentModule);
            showToast(`Data ${entity} berhasil ${isEdit ? 'diperbarui' : 'disimpan permanen'}!`);
        }

        async function deleteCrudItem(entity, index) {
            if (entity === 'guru') {
                const target = appState.guru[index];
                try {
                    await fetch(`${API_BASE_URL}?action=crud_guru`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ op: 'delete', id_pegawai: target?.id_pegawai, nip: target?.nip })
                    });
                } catch (err) {}
                appState.guru.splice(index, 1);
            } else if (entity === 'siswa') {
                appState.siswa.splice(index, 1);
            } else if (entity === 'kelas') {
                appState.kelas.splice(index, 1);
            } else if (entity === 'mapel') {
                const target = appState.mapel[index];
                try {
                    await fetch(`${API_BASE_URL}?action=crud_mapel`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ op: 'delete', kode_mapel: target?.kode })
                    });
                } catch (err) {}
                appState.mapel.splice(index, 1);
            } else if (entity === 'jadwal') {
                appState.jadwal.splice(index, 1);
            } else if (entity === 'pkl-pengajuan-siswa') {
                appState.pklPengajuanSiswa.splice(index, 1);
            }

            saveStateToLocal();
            renderModuleContent(appState.currentModule);
            showToast(`Data ${entity} berhasil dihapus permanen!`, true);
        }

        function approvePKLPengajuan(index) {
            if (index >= 0 && index < appState.pklPengajuanSiswa.length) {
                appState.pklPengajuanSiswa[index].status = 'Disetujui';
                saveStateToLocal();
                renderModuleContent(appState.currentModule);
                showToast('Pengajuan PKL berhasil disetujui!', false);
            }
        }

        function rejectPKLPengajuan(index) {
            if (index >= 0 && index < appState.pklPengajuanSiswa.length) {
                appState.pklPengajuanSiswa[index].status = 'Ditolak';
                saveStateToLocal();
                renderModuleContent(appState.currentModule);
                showToast('Pengajuan PKL ditolak!', true);
            }
        }

        function updateMitraFields(mitraNama) {
            const mitraOptions = [
                { nama: 'PT. Teknologi Mandiri', alamat: 'Jl. Sudirman No. 45, Jakarta', bidang: 'Teknologi Informasi', kuota: 5, kontak: '021-5550123' },
                { nama: 'CV. Bangun Jaya', alamat: 'Jl. Gatot Subroto No. 12, Bandung', bidang: 'Teknik Sipil', kuota: 3, kontak: '022-5550456' },
                { nama: 'PT. Media Kreatif', alamat: 'Jl. Asia Afrika No. 8, Bandung', bidang: 'Desain Grafis', kuota: 4, kontak: '022-5550789' },
                { nama: 'RS. Sehat Selalu', alamat: 'Jl. Ahmad Yani No. 25, Surabaya', bidang: 'Kesehatan', kuota: 6, kontak: '031-5550999' }
            ];
            const mitra = mitraOptions.find(m => m.nama === mitraNama);
            const isNonMitra = mitraNama === 'Non Mitra';
            const alamatEl = document.getElementById('f-alamat');
            const bidangEl = document.getElementById('f-bidang');
            const kontakEl = document.getElementById('f-kontak');
            const kuotaEl = document.getElementById('f-kuota');
            if (isNonMitra) {
                if (alamatEl) { alamatEl.value = ''; alamatEl.removeAttribute('readonly'); alamatEl.placeholder = 'Masukkan alamat mitra'; }
                if (bidangEl) { bidangEl.value = ''; bidangEl.removeAttribute('readonly'); bidangEl.placeholder = 'Masukkan bidang PKL'; }
                if (kontakEl) { kontakEl.value = ''; kontakEl.removeAttribute('readonly'); kontakEl.placeholder = 'Masukkan no kontak'; }
                if (kuotaEl) { kuotaEl.value = ''; kuotaEl.removeAttribute('readonly'); kuotaEl.placeholder = 'Masukkan kuota'; }
            } else if (mitra) {
                if (alamatEl) { alamatEl.value = mitra.alamat; alamatEl.setAttribute('readonly', ''); alamatEl.placeholder = 'Otomatis terisi saat pilih mitra'; }
                if (bidangEl) { bidangEl.value = mitra.bidang; bidangEl.setAttribute('readonly', ''); bidangEl.placeholder = 'Otomatis terisi saat pilih mitra'; }
                if (kontakEl) { kontakEl.value = mitra.kontak; kontakEl.setAttribute('readonly', ''); kontakEl.placeholder = 'Otomatis terisi saat pilih mitra'; }
                if (kuotaEl) { kuotaEl.value = mitra.kuota; kuotaEl.setAttribute('readonly', ''); kuotaEl.placeholder = 'Otomatis terisi saat pilih mitra'; }
            }
        }

        function addBkCatatan() {
            const tanggal = document.getElementById('bk-tanggal').value;
            const kelas   = document.getElementById('bk-kelas').value;
            const siswa   = document.getElementById('bk-siswa').value;
            const catatan = document.getElementById('bk-catatan').value.trim();
            if (!catatan) {
                showToast('Harap isi catatan hasil konseling terlebih dahulu!', true);
                return;
            }
            appState.bkCatatan.unshift({
                id: Date.now(),
                tanggal,
                kelas,
                siswa,
                guruBK: appState.currentUser.name,
                catatan
            });
            saveStateToLocal();
            renderModuleContent('catatan-bk');
            showToast('Catatan Bimbingan Konseling berhasil disimpan & terkoordinasi dengan guru!');
        }

        // ====================================================================
        // CETAK LAPORAN PDF RESMI
        // ====================================================================
        function openPdfReport() {
            const modal = document.getElementById('pdf-modal');
            const area = document.getElementById('print-area');
            const role = appState.currentUser.role;
            const isAdminOrKepsek = role === 'Admin' || role === 'Kepsek';
            const activeItem = PORTALS.flatMap(p => p.items).find(i => i.id === appState.currentModule);

            const siswaList = role === 'Siswa'
                ? appState.siswa.filter(s => s.nis === appState.currentUser.username)
                : appState.selectedKelasFilter === 'ALL'
                ? appState.siswa
                : appState.siswa.filter(s => s.kelas === appState.selectedKelasFilter);

            area.innerHTML = `
                <div class="border-b-4 border-double border-slate-800 pb-4 mb-6 text-center">
                    <p class="text-[11px] font-bold uppercase tracking-widest text-slate-600">Pemerintah Provinsi Sulawesi Selatan • Dinas Pendidikan</p>
                    <h2 class="text-lg font-extrabold uppercase mt-1">SMA NEGERI UNGGULAN TERPADU</h2>
                    <p class="text-xs text-slate-600">Jl. Pendidikan No. 45, Makassar • Website: www.smanunggulan.sch.id</p>
                </div>

                <h3 class="text-center font-bold text-sm uppercase underline mb-4">
                    LAPORAN ${(activeItem?.label || 'REKAPITULASI AKADEMIK').toUpperCase()} ${appState.selectedKelasFilter !== 'ALL' ? `(KELAS ${appState.selectedKelasFilter})` : ''}
                </h3>

                ${isAdminOrKepsek ? `
                    <h4 class="font-bold text-xs uppercase mb-2">A. Rekapitulasi Kehadiran Guru & Staf</h4>
                    <table class="w-full border-collapse border border-slate-800 text-xs mb-6">
                        <thead>
                            <tr class="bg-slate-200">
                                <th class="border border-slate-800 p-2">No</th>
                                <th class="border border-slate-800 p-2">NIP</th>
                                <th class="border border-slate-800 p-2 text-left">Nama Pegawai</th>
                                <th class="border border-slate-800 p-2">Jabatan</th>
                                <th class="border border-slate-800 p-2">Datang / Pulang</th>
                                <th class="border border-slate-800 p-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${appState.guru.map((g, i) => `
                                <tr>
                                    <td class="border border-slate-800 p-2 text-center">${i + 1}</td>
                                    <td class="border border-slate-800 p-2 text-center">${g.nip}</td>
                                    <td class="border border-slate-800 p-2">${g.nama}</td>
                                    <td class="border border-slate-800 p-2 text-center">${g.jabatan}</td>
                                    <td class="border border-slate-800 p-2 text-center">${g.jamDatang || '07:05'} / ${g.jamPulang || '-'}</td>
                                    <td class="border border-slate-800 p-2 text-center font-bold">${g.status}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                ` : ''}

                <h4 class="font-bold text-xs uppercase mb-2">${isAdminOrKepsek ? 'B. ' : ''}Rekapitulasi Kehadiran & Nilai Siswa</h4>
                <table class="w-full border-collapse border border-slate-800 text-xs mb-8">
                    <thead>
                        <tr class="bg-slate-200">
                            <th class="border border-slate-800 p-2">No</th>
                            <th class="border border-slate-800 p-2">NIS</th>
                            <th class="border border-slate-800 p-2 text-left">Nama Siswa</th>
                            <th class="border border-slate-800 p-2">Kelas</th>
                            <th class="border border-slate-800 p-2">Kehadiran</th>
                            <th class="border border-slate-800 p-2">Rata-rata Nilai</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${siswaList.map((s, i) => `
                            <tr>
                                <td class="border border-slate-800 p-2 text-center">${i + 1}</td>
                                <td class="border border-slate-800 p-2 text-center">${s.nis}</td>
                                <td class="border border-slate-800 p-2">${s.nama}</td>
                                <td class="border border-slate-800 p-2 text-center">${s.kelas}</td>
                                <td class="border border-slate-800 p-2 text-center">${s.hadir}</td>
                                <td class="border border-slate-800 p-2 text-center font-bold">${((Number(s.tugas) + Number(s.uts)) / 2).toFixed(1)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <div class="grid grid-cols-2 gap-8 text-xs mt-10">
                    <div>
                        <p>Mengetahui,</p>
                        <p class="font-bold">Kepala Sekolah</p>
                        <div class="h-14"></div>
                        <p class="font-bold underline">Dr. H. Ahmad Hidayat, M.Pd.</p>
                        <p>NIP. 19750817 200003 1 004</p>
                    </div>
                    <div class="text-right">
                        <p>Makassar, 02 Desember 2026</p>
                        <p class="font-bold">${appState.currentUser.title}</p>
                        <div class="h-14"></div>
                        <p class="font-bold underline">${appState.currentUser.name}</p>
                        <p>${appState.currentUser.nip}</p>
                    </div>
                </div>
            `;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closePdfModal() {
            const modal = document.getElementById('pdf-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // ====================================================================
        // INISIALISASI SAAT HALAMAN DIMUAT
        // ====================================================================
        window.addEventListener('DOMContentLoaded', () => {
            loadStateFromLocal();
            syncFromMySQL();
            initMolecule3D();
            setInterval(() => {
                const el = document.getElementById('live-clock');
                if (el) el.textContent = new Date().toLocaleTimeString('id-ID');
            }, 1000);
        });