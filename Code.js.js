/* ==========================================================================
   Aplikasi Pengumuman Kelulusan Modern
   Aplikasi dibuat oleh: Exelino Geofany
   Arsitektur: Standalone Client-Side (LocalStorage + JSON Sync untuk Hosting)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'kelulusan_app_state_v2';
  const SESSION_KEY = 'kelulusan_admin_session_v2';
  const THEME_KEY = 'kelulusan_theme_v2';
  const AUTHOR_CREDIT = 'Aplikasi dibuat oleh: Exelino Geofany';
  const PAGE_SIZE = 10;

  // Deterministic lightweight client-side hash (works on file://, http://, https://)
  function computeHash(str) {
    const input = 'KL_SALT_2026::' + String(str);
    let h1 = 0xdeadbeef ^ input.length;
    let h2 = 0x41c6ce57 ^ input.length;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  function getDefaultState() {
    return {
      version: 2,
      updatedAt: new Date().toISOString(),
      settings: {
        namaSekolah: 'MTs Al-Multazam',
        yayasan: "Yayasan Multazam An-Nafi'",
        alamat: 'Desa Kerubung Jaya, Kec. Batang Cenaku, Kab. Indragiri Hulu, Riau',
        kontak: 'Email: info@almultazam.sch.id | Batang Cenaku, Riau',
        logoUrl: '',
        primaryColor: '#2C3E50',
        tahunPelajaran: '2026/2027',
        judul: 'Pengumuman Kelulusan Peserta Didik',
        subjudul: 'Masukkan Nomor Induk Siswa Nasional (NISN) Anda untuk memeriksa status kelulusan dan mengunduh Surat Keterangan Lulus (SKL) resmi.',
        noSuratPrefix: '421.3/SKL-MTs',
        kotaTanggal: 'Kerubung Jaya, 2 Juni 2027',
        kepala: 'Andik Setiawan, S.Pd.I, M.Pd.',
        jabatanKepala: 'Kepala Madrasah',
        nipKepala: '-',
        pesanLulus: 'Selamat atas keberhasilan Anda menyelesaikan seluruh proses pembelajaran dengan baik. Tetap rendah hati, terus belajar, dan raihlah cita-cita setinggi mungkin.',
        pesanTidakLulus: 'Jangan berkecil hati. Silakan segera menghubungi Wali Kelas atau bagian Kurikulum untuk mendapatkan bimbingan dan informasi tindak lanjut resmi.',
        pesanDitunda: 'Status kelulusan Anda saat ini masih memerlukan konfirmasi administrasi. Silakan datang ke ruang Tata Usaha pada jam kerja.',
        modePengumuman: 'buka', // 'buka' | 'jadwal' | 'tutup'
        waktuPengumuman: '2027-06-02T09:00',
        wajibDob: false,
        tampilNilai: true,
        tampilDemo: true
      },
      admin: {
        username: 'admin',
        passwordHash: computeHash('admin123')
      },
      students: [
        {
          nisn: '0091234501',
          nis: '24001',
          nama: 'Ahmad Fauzan Pratama',
          jk: 'L',
          kelas: 'IX-A',
          tempatLahir: 'Rengat',
          tanggalLahir: '2012-03-14',
          ortu: 'Hendra Saputra',
          noSkl: '001/421.3/SKL-MTs/2027',
          status: 'LULUS',
          catatan: 'Pengambilan ijazah sementara dibuka mulai 5 Juni 2027.',
          nilai: [
            { mapel: 'Pendidikan Agama Islam', skor: 91 },
            { mapel: 'PKn', skor: 88 },
            { mapel: 'Bahasa Indonesia', skor: 89 },
            { mapel: 'Matematika', skor: 86 },
            { mapel: 'Bahasa Inggris', skor: 87 },
            { mapel: 'IPA', skor: 90 },
            { mapel: 'IPS', skor: 88 },
            { mapel: 'Informatika', skor: 93 }
          ]
        },
        {
          nisn: '0091234502',
          nis: '24002',
          nama: 'Siti Aisyah Rahmadani',
          jk: 'P',
          kelas: 'IX-A',
          tempatLahir: 'Kerubung Jaya',
          tanggalLahir: '2012-07-21',
          ortu: 'Sutrisno',
          noSkl: '002/421.3/SKL-MTs/2027',
          status: 'LULUS',
          catatan: 'Peraih nilai rata-rata tertinggi Kelas IX-A.',
          nilai: [
            { mapel: 'Pendidikan Agama Islam', skor: 95 },
            { mapel: 'PKn', skor: 92 },
            { mapel: 'Bahasa Indonesia', skor: 94 },
            { mapel: 'Matematika', skor: 91 },
            { mapel: 'Bahasa Inggris', skor: 90 },
            { mapel: 'IPA', skor: 93 },
            { mapel: 'IPS', skor: 91 },
            { mapel: 'Informatika', skor: 95 }
          ]
        },
        {
          nisn: '0091234503',
          nis: '24003',
          nama: 'M. Rizki Ramadhan',
          jk: 'L',
          kelas: 'IX-B',
          tempatLahir: 'Pematang Reba',
          tanggalLahir: '2012-01-09',
          ortu: 'Bambang Wijaya',
          noSkl: '003/421.3/SKL-MTs/2027',
          status: 'LULUS',
          catatan: '',
          nilai: [
            { mapel: 'Pendidikan Agama Islam', skor: 84 },
            { mapel: 'PKn', skor: 82 },
            { mapel: 'Bahasa Indonesia', skor: 85 },
            { mapel: 'Matematika', skor: 80 },
            { mapel: 'Bahasa Inggris', skor: 81 },
            { mapel: 'IPA', skor: 83 },
            { mapel: 'IPS', skor: 84 },
            { mapel: 'Informatika', skor: 86 }
          ]
        },
        {
          nisn: '0091234504',
          nis: '24004',
          nama: 'Nabila Putri Zahra',
          jk: 'P',
          kelas: 'IX-B',
          tempatLahir: 'Air Molek',
          tanggalLahir: '2012-11-02',
          ortu: 'Dedi Kurniawan',
          noSkl: '004/421.3/SKL-MTs/2027',
          status: 'LULUS',
          catatan: '',
          nilai: [
            { mapel: 'Pendidikan Agama Islam', skor: 89 },
            { mapel: 'PKn', skor: 86 },
            { mapel: 'Bahasa Indonesia', skor: 90 },
            { mapel: 'Matematika', skor: 84 },
            { mapel: 'Bahasa Inggris', skor: 88 },
            { mapel: 'IPA', skor: 85 },
            { mapel: 'IPS', skor: 87 },
            { mapel: 'Informatika', skor: 89 }
          ]
        },
        {
          nisn: '0091234505',
          nis: '24005',
          nama: 'Bagas Aditya Nugroho',
          jk: 'L',
          kelas: 'IX-C',
          tempatLahir: 'Kerubung Jaya',
          tanggalLahir: '2012-05-18',
          ortu: 'Slamet Riyadi',
          noSkl: '',
          status: 'DITUNDA',
          catatan: 'Harap konfirmasi berkas administrasi ke Tata Usaha.',
          nilai: [
            { mapel: 'Pendidikan Agama Islam', skor: 80 },
            { mapel: 'PKn', skor: 78 },
            { mapel: 'Bahasa Indonesia', skor: 81 },
            { mapel: 'Matematika', skor: 76 },
            { mapel: 'Bahasa Inggris', skor: 77 },
            { mapel: 'IPA', skor: 79 },
            { mapel: 'IPS', skor: 80 },
            { mapel: 'Informatika', skor: 82 }
          ]
        },
        {
          nisn: '0091234506',
          nis: '24006',
          nama: 'Rangga Dwi Saputra',
          jk: 'L',
          kelas: 'IX-C',
          tempatLahir: 'Belilas',
          tanggalLahir: '2012-09-27',
          ortu: 'Joko Susilo',
          noSkl: '',
          status: 'TIDAK LULUS',
          catatan: 'Silakan menemui Wali Kelas IX-C pada jam kerja sekolah.',
          nilai: [
            { mapel: 'Pendidikan Agama Islam', skor: 68 },
            { mapel: 'PKn', skor: 66 },
            { mapel: 'Bahasa Indonesia', skor: 64 },
            { mapel: 'Matematika', skor: 58 },
            { mapel: 'Bahasa Inggris', skor: 60 },
            { mapel: 'IPA', skor: 62 },
            { mapel: 'IPS', skor: 65 },
            { mapel: 'Informatika', skor: 69 }
          ]
        }
      ]
    };
  }

  let appState = getDefaultState();
  let countdownTimer = null;
  let currentPage = 1;
  let selectedNisns = new Set();
  let pendingImportStudents = [];
  let statusChartInstance = null;
  let kelasChartInstance = null;
  let loginModalInstance = null;
  let siswaModalInstance = null;
  let lastSearchedStudent = null;

  // ===================== HELPERS =====================

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hexToRgbString(hex) {
    const clean = String(hex || '#2C3E50').replace('#', '');
    if (clean.length !== 6) return '44, 62, 80';
    const r = parseInt(clean.slice(0, 2), 16) || 44;
    const g = parseInt(clean.slice(2, 4), 16) || 62;
    const b = parseInt(clean.slice(4, 6), 16) || 80;
    return `${r}, ${g}, ${b}`;
  }

  function calcAverage(student) {
    if (Array.isArray(student.nilai) && student.nilai.length > 0) {
      const nums = student.nilai.map((n) => Number(n.skor)).filter((v) => !Number.isNaN(v));
      if (nums.length > 0) {
        return Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
      }
    }
    const fallback = Number(student.rataRataFallback);
    return Number.isNaN(fallback) ? 0 : Number(fallback.toFixed(2));
  }

  function getPredikat(avg) {
    if (avg >= 90) return 'Sangat Baik';
    if (avg >= 80) return 'Baik';
    if (avg >= 70) return 'Cukup';
    return 'Perlu Bimbingan';
  }

  function formatDateIndo(iso) {
    if (!iso) return '-';
    const parts = String(iso).split('-');
    if (parts.length !== 3) return iso;
    const bulan = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const d = parseInt(parts[2], 10);
    const m = parseInt(parts[1], 10) - 1;
    const y = parts[0];
    if (Number.isNaN(d) || !bulan[m]) return iso;
    return `${d} ${bulan[m]} ${y}`;
  }

  function formatTimestamp(iso) {
    if (!iso) return '-';
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return iso;
    return dt.toLocaleString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    }) + ' WIB';
  }

  function normalizeDateValue(val) {
    if (!val) return '';
    if (val instanceof Date && !Number.isNaN(val.getTime())) {
      const y = val.getFullYear();
      const m = String(val.getMonth() + 1).padStart(2, '0');
      const d = String(val.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    // Excel serial number
    if (typeof val === 'number' && val > 20000 && val < 80000) {
      const utcDays = Math.floor(val - 25569);
      const dt = new Date(utcDays * 86400 * 1000);
      const y = dt.getUTCFullYear();
      const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
      const d = String(dt.getUTCDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    const str = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
    const dm = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (dm) {
      return `${dm[3]}-${dm[2].padStart(2, '0')}-${dm[1].padStart(2, '0')}`;
    }
    return str;
  }

  function normalizeStatus(raw) {
    const up = String(raw || '').trim().toUpperCase();
    if (up === 'LULUS' || up === 'L') return 'LULUS';
    if (up.includes('TIDAK') || up === 'TL' || up === 'BELUM LULUS') return 'TIDAK LULUS';
    if (up.includes('TUNDA') || up === 'PENDING' || up === 'DITAHAN') return 'DITUNDA';
    return 'DITUNDA';
  }

  function getNoSklForStudent(student, indexHint = 0) {
    if (student.noSkl && student.noSkl.trim()) return student.noSkl.trim();
    const num = String(indexHint + 1).padStart(3, '0');
    const yearMatch = (appState.settings.tahunPelajaran || '2027').match(/(\d{4})$/);
    const yr = yearMatch ? yearMatch[1] : new Date().getFullYear();
    return `${num}/${appState.settings.noSuratPrefix || 'SKL'}/${yr}`;
  }

  function showToast(message, type = 'success') {
    const icons = {
      success: 'fa-circle-check text-success',
      danger: 'fa-circle-xmark text-danger',
      warning: 'fa-triangle-exclamation text-warning',
      info: 'fa-circle-info text-primary'
    };
    const toastEl = document.createElement('div');
    toastEl.className = 'toast align-items-center glass-card border-0 show mb-2';
    toastEl.setAttribute('role', 'alert');
    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2 fw-semibold small">
          <i class="fa-solid ${icons[type] || icons.info} fs-6"></i>
          <span>${escapeHtml(message)}</span>
        </div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Tutup"></button>
      </div>
    `;
    $('toastContainer').appendChild(toastEl);
    setTimeout(() => {
      toastEl.classList.remove('show');
      setTimeout(() => toastEl.remove(), 300);
    }, 3400);
  }

  // ===================== STATE PERSISTENCE =====================

  function saveState() {
    appState.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
      showToast('Penyimpanan browser penuh. Pertimbangkan ekspor backup JSON.', 'warning');
    }
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.settings || !Array.isArray(parsed.students)) return null;
      return mergeWithDefault(parsed);
    } catch {
      return null;
    }
  }

  function mergeWithDefault(data) {
    const def = getDefaultState();
    return {
      version: 2,
      updatedAt: data.updatedAt || def.updatedAt,
      settings: { ...def.settings, ...(data.settings || {}) },
      admin: {
        username: data.admin?.username || def.admin.username,
        passwordHash: data.admin?.passwordHash || def.admin.passwordHash
      },
      students: Array.isArray(data.students) ? data.students : def.students
    };
  }

  async function tryLoadRemoteJson() {
    if (!/^https?:$/i.test(window.location.protocol)) return null;
    try {
      const res = await fetch(`./data.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const json = await res.json();
      if (!json || !Array.isArray(json.students)) return null;
      return mergeWithDefault(json);
    } catch {
      return null;
    }
  }

  async function initState() {
    const local = loadLocalState();
    const remote = await tryLoadRemoteJson();

    if (remote && (!local || new Date(remote.updatedAt) > new Date(local.updatedAt))) {
      // Preserve admin credential if remote omits passwordHash
      appState = remote;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch {}
    } else if (local) {
      appState = local;
    } else {
      appState = getDefaultState();
      saveState();
    }
  }

  // ===================== THEME & BRANDING =====================

  function applyTheme(theme) {
    const mode = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-bs-theme', mode);
    $('themeIcon').className = mode === 'dark' ? 'fa-solid fa-sun text-warning' : 'fa-solid fa-moon';
    localStorage.setItem(THEME_KEY, mode);
    if (!$('adminView').classList.contains('d-none')) {
      renderCharts();
    }
  }

  function applyLogoToElement(url, imgEl, fallbackEl) {
    const clean = String(url || '').trim();
    if (!clean) {
      imgEl.classList.add('d-none');
      fallbackEl.classList.remove('d-none');
      return;
    }
    imgEl.onload = () => {
      imgEl.classList.remove('d-none');
      fallbackEl.classList.add('d-none');
    };
    imgEl.onerror = () => {
      imgEl.classList.add('d-none');
      fallbackEl.classList.remove('d-none');
    };
    imgEl.src = clean;
  }

  function applyBranding() {
    const s = appState.settings;
    document.documentElement.style.setProperty('--primary', s.primaryColor || '#2C3E50');
    document.documentElement.style.setProperty('--primary-rgb', hexToRgbString(s.primaryColor || '#2C3E50'));

    document.title = `Pengumuman Kelulusan — ${s.namaSekolah}`;
    $('navSchoolName').textContent = s.namaSekolah;
    $('navSchoolSub').textContent = `Pengumuman Kelulusan ${s.tahunPelajaran}`;
    $('heroBadgeYear').textContent = `Tahun Pelajaran ${s.tahunPelajaran}`;
    $('heroTitle').textContent = s.judul;
    $('heroSubtitle').textContent = s.subjudul;

    const yearNow = new Date().getFullYear();
    $('footerSchoolInfo').textContent = `© ${yearNow} ${s.namaSekolah}. ${s.alamat ? s.alamat + '.' : ''}`;

    applyLogoToElement(s.logoUrl, $('navLogoImg'), $('navLogoFallback'));
    $('dobGroup').classList.toggle('d-none', !s.wajibDob);
    $('inputDob').required = Boolean(s.wajibDob);

    renderDemoHints();
    updateAnnouncementGate();
  }

  function renderDemoHints() {
    const show = appState.settings.tampilDemo && appState.students.length > 0;
    $('demoHintBox').classList.toggle('d-none', !show);
    if (!show) return;

    const sample = appState.students.slice(0, 4);
    $('demoNisnList').innerHTML = sample.map((st) => {
      const badgeClass =
        st.status === 'LULUS' ? 'text-success' :
        st.status === 'TIDAK LULUS' ? 'text-danger' : 'text-warning';
      return `<button type="button" class="demo-chip" data-nisn="${escapeHtml(st.nisn)}" data-dob="${escapeHtml(st.tanggalLahir || '')}">
        <i class="fa-solid fa-circle ${badgeClass} me-1" style="font-size:0.5rem;vertical-align:middle;"></i>${escapeHtml(st.nisn)}
      </button>`;
    }).join('');

    $('demoNisnList').querySelectorAll('.demo-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('inputNisn').value = btn.dataset.nisn;
        if (appState.settings.wajibDob && btn.dataset.dob) {
          $('inputDob').value = btn.dataset.dob;
        }
        $('lookupError').classList.add('d-none');
      });
    });
  }

  // ===================== ANNOUNCEMENT GATE & COUNTDOWN =====================

  function clearCountdown() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }

  function isAnnouncementOpen() {
    const s = appState.settings;
    if (s.modePengumuman === 'buka') return true;
    if (s.modePengumuman === 'tutup') return false;
    const target = new Date(s.waktuPengumuman).getTime();
    if (Number.isNaN(target)) return true;
    return Date.now() >= target;
  }

  function updateAnnouncementGate() {
    clearCountdown();
    const s = appState.settings;
    const badge = $('heroStatusBadge');
    const open = isAnnouncementOpen();

    if (s.modePengumuman === 'tutup') {
      badge.className = 'badge rounded-pill bg-danger-subtle text-danger border border-danger-subtle px-3 py-2 d-inline-flex align-items-center gap-2';
      badge.innerHTML = '<i class="fa-solid fa-lock"></i> Ditutup Sementara';
      $('closedSection').classList.remove('d-none');
      $('countdownSection').classList.add('d-none');
      $('searchCard').classList.add('d-none');
      $('resultSection').classList.add('d-none');
      return;
    }

    if (!open && s.modePengumuman === 'jadwal') {
      badge.className = 'badge rounded-pill bg-warning-subtle text-warning-emphasis border border-warning-subtle px-3 py-2 d-inline-flex align-items-center gap-2';
      badge.innerHTML = '<i class="fa-regular fa-clock"></i> Menunggu Jadwal';
      $('countdownSection').classList.remove('d-none');
      $('closedSection').classList.add('d-none');
      $('searchCard').classList.add('d-none');
      $('resultSection').classList.add('d-none');

      const targetDt = new Date(s.waktuPengumuman);
      $('cdTargetLabel').textContent = 'Jadwal: ' + targetDt.toLocaleString('id-ID', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }) + ' WIB';

      const tick = () => {
        const diff = targetDt.getTime() - Date.now();
        if (diff <= 0) {
          clearCountdown();
          updateAnnouncementGate();
          return;
        }
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        const secs = Math.floor((diff % 60000) / 1000);
        $('cdDays').textContent = String(days).padStart(2, '0');
        $('cdHours').textContent = String(hours).padStart(2, '0');
        $('cdMinutes').textContent = String(mins).padStart(2, '0');
        $('cdSeconds').textContent = String(secs).padStart(2, '0');
      };
      tick();
      countdownTimer = setInterval(tick, 1000);
      return;
    }

    badge.className = 'badge rounded-pill bg-success-subtle text-success border border-success-subtle px-3 py-2 d-inline-flex align-items-center gap-2';
    badge.innerHTML = '<span class="pulse-dot bg-success"></span> Pengumuman Dibuka';
    $('countdownSection').classList.add('d-none');
    $('closedSection').classList.add('d-none');
    $('searchCard').classList.remove('d-none');
  }

  // ===================== STUDENT LOOKUP & RESULT =====================

  function launchConfetti() {
    if (typeof confetti !== 'function') return;
    const end = Date.now() + 2600;
    const colors = ['#10B981', '#D4AF37', '#2C3E50', '#3B82F6', '#F59E0B'];
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 62, origin: { x: 0, y: 0.65 }, colors });
      confetti({ particleCount: 5, angle: 120, spread: 62, origin: { x: 1, y: 0.65 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  function buildQrText(student, noSkl) {
    const avg = calcAverage(student);
    return [
      `VERIFIKASI SKL - ${appState.settings.namaSekolah}`,
      `No: ${noSkl}`,
      `Nama: ${student.nama}`,
      `NISN: ${student.nisn}`,
      `Kelas: ${student.kelas}`,
      `Status: ${student.status}`,
      `Rata-rata: ${avg}`
    ].join('\n');
  }

  function renderStudentResult(student, indexHint = 0) {
    lastSearchedStudent = { student, indexHint };
    const s = appState.settings;
    const avg = calcAverage(student);
    const predikat = getPredikat(avg);
    const noSkl = getNoSklForStudent(student, indexHint);
    const showNilai = s.tampilNilai && Array.isArray(student.nilai) && student.nilai.length > 0;

    let bannerClass = 'result-banner-ditunda';
    let statusIcon = 'fa-hourglass-half';
    let statusHeadline = 'STATUS DITUNDA / KONFIRMASI';
    let statusMessage = s.pesanDitunda;
    let badgeBg = 'bg-warning text-dark';

    if (student.status === 'LULUS') {
      bannerClass = 'result-banner-lulus';
      statusIcon = 'fa-award';
      statusHeadline = 'SELAMAT! ANDA DINYATAKAN LULUS';
      statusMessage = s.pesanLulus;
      badgeBg = 'bg-success';
    } else if (student.status === 'TIDAK LULUS') {
      bannerClass = 'result-banner-tidak';
      statusIcon = 'fa-circle-exclamation';
      statusHeadline = 'MOHON MAAF, ANDA BELUM LULUS';
      statusMessage = s.pesanTidakLulus;
      badgeBg = 'bg-danger';
    }

    const ttl = [student.tempatLahir, formatDateIndo(student.tanggalLahir)].filter((v) => v && v !== '-').join(', ') || '-';

    const nilaiHtml = showNilai ? `
      <div class="mt-4">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h6 class="fw-bold mb-0"><i class="fa-solid fa-list-check me-2 text-primary-custom"></i>Rekapitulasi Nilai</h6>
          <span class="badge bg-primary-custom rounded-pill px-3 py-2">Rata-rata: ${avg.toFixed(2)} (${predikat})</span>
        </div>
        <div class="table-responsive">
          <table class="table table-glass table-sm align-middle mb-0">
            <thead>
              <tr>
                <th style="width:45px;">No</th>
                <th>Mata Pelajaran</th>
                <th class="text-center" style="width:90px;">Nilai</th>
                <th class="text-center" style="width:130px;">Predikat</th>
              </tr>
            </thead>
            <tbody>
              ${student.nilai.map((item, i) => `
                <tr>
                  <td class="text-muted">${i + 1}</td>
                  <td class="fw-medium">${escapeHtml(item.mapel)}</td>
                  <td class="text-center fw-bold">${escapeHtml(item.skor)}</td>
                  <td class="text-center"><span class="badge bg-secondary-subtle text-body">${getPredikat(Number(item.skor))}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : '';

    const noteHtml = student.catatan ? `
      <div class="alert alert-info py-2 px-3 small mt-3 mb-0">
        <i class="fa-solid fa-comment-dots me-1"></i><strong>Catatan Sekolah:</strong> ${escapeHtml(student.catatan)}
      </div>
    ` : '';

    const waText = encodeURIComponent(
      `Pengumuman Kelulusan ${s.namaSekolah} (${s.tahunPelajaran})\nNama: ${student.nama}\nNISN: ${student.nisn}\nKelas: ${student.kelas}\nStatus: ${student.status}\nRata-rata: ${avg.toFixed(2)}`
    );

    const html = `
      <div class="glass-card overflow-hidden fade-slide-in">
        <div class="${bannerClass} p-4 p-md-5 text-center">
          <div class="mb-2" style="font-size:3rem;"><i class="fa-solid ${statusIcon}"></i></div>
          <div class="small text-uppercase fw-semibold opacity-75 mb-1">${escapeHtml(s.namaSekolah)} • Tahun Pelajaran ${escapeHtml(s.tahunPelajaran)}</div>
          <h2 class="fw-extrabold mb-2" style="font-size:clamp(1.35rem,3.5vw,2rem);">${statusHeadline}</h2>
          <p class="mb-0 mx-auto opacity-90" style="max-width:600px;font-size:0.95rem;">${escapeHtml(statusMessage)}</p>
        </div>

        <div class="p-4 p-md-5">
          <div class="row g-4 align-items-center">
            <div class="col-md-8">
              <div class="row g-3 small">
                <div class="col-sm-6">
                  <div class="text-muted">Nama Lengkap</div>
                  <div class="fw-bold fs-6">${escapeHtml(student.nama)}</div>
                </div>
                <div class="col-sm-6">
                  <div class="text-muted">Status Kelulusan</div>
                  <div><span class="badge ${badgeBg} fs-6 px-3 py-1">${escapeHtml(student.status)}</span></div>
                </div>
                <div class="col-sm-6">
                  <div class="text-muted">NISN / NIS</div>
                  <div class="fw-semibold">${escapeHtml(student.nisn)}${student.nis ? ' / ' + escapeHtml(student.nis) : ''}</div>
                </div>
                <div class="col-sm-6">
                  <div class="text-muted">Kelas / Rombel</div>
                  <div class="fw-semibold">${escapeHtml(student.kelas)}</div>
                </div>
                <div class="col-sm-6">
                  <div class="text-muted">Tempat, Tanggal Lahir</div>
                  <div class="fw-semibold">${escapeHtml(ttl)}</div>
                </div>
                <div class="col-sm-6">
                  <div class="text-muted">Nama Orang Tua / Wali</div>
                  <div class="fw-semibold">${escapeHtml(student.ortu || '-')}</div>
                </div>
                <div class="col-sm-6">
                  <div class="text-muted">Nomor Surat (SKL)</div>
                  <div class="fw-semibold">${escapeHtml(noSkl)}</div>
                </div>
                <div class="col-sm-6">
                  <div class="text-muted">Rata-rata Akhir</div>
                  <div class="fw-bold text-primary-custom">${avg.toFixed(2)}</div>
                </div>
              </div>
            </div>

            <div class="col-md-4 text-center">
              <div class="qr-frame mb-2">
                <div id="resultQrCode"></div>
              </div>
              <div class="small text-muted fw-semibold">QR Verifikasi Digital</div>
            </div>
          </div>

          ${noteHtml}
          ${nilaiHtml}

          <div class="d-flex flex-wrap gap-2 justify-content-center justify-content-md-between align-items-center mt-4 pt-3 border-top no-print" style="border-color:var(--divider)!important;">
            <div class="d-flex flex-wrap gap-2">
              <button id="btnDownloadSklPdf" type="button" class="btn btn-primary-custom px-4">
                <i class="fa-solid fa-file-pdf me-2"></i>Unduh SKL Resmi (PDF)
              </button>
              <button id="btnPrintResult" type="button" class="btn btn-outline-secondary">
                <i class="fa-solid fa-print me-1"></i>Cetak Kartu
              </button>
              <a href="https://wa.me/?text=${waText}" target="_blank" rel="noopener" class="btn btn-outline-success">
                <i class="fa-brands fa-whatsapp me-1"></i>Bagikan
              </a>
            </div>
            <button id="btnSearchAgain" type="button" class="btn btn-link text-decoration-none fw-semibold">
              <i class="fa-solid fa-rotate-left me-1"></i>Cek NISN Lain
            </button>
          </div>
          <div class="text-center text-muted mt-3 d-none d-print-block" style="font-size:0.75rem;">
            ${AUTHOR_CREDIT}
          </div>
        </div>
      </div>
    `;

    const sec = $('resultSection');
    sec.innerHTML = html;
    sec.classList.remove('d-none');

    // Generate QR
    if (typeof QRCode === 'function') {
      try {
        new QRCode($('resultQrCode'), {
          text: buildQrText(student, noSkl),
          width: 120,
          height: 120,
          colorDark: s.primaryColor || '#2C3E50',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.M
        });
      } catch {}
    }

    $('btnDownloadSklPdf').addEventListener('click', () => generateSklPdf(student, indexHint));
    $('btnPrintResult').addEventListener('click', () => window.print());
    $('btnSearchAgain').addEventListener('click', () => {
      sec.classList.add('d-none');
      $('inputNisn').value = '';
      $('inputDob').value = '';
      $('inputNisn').focus();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    if (student.status === 'LULUS') launchConfetti();
    setTimeout(() => sec.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }

  function handleLookupSubmit(e) {
    e.preventDefault();
    const errEl = $('lookupError');
    errEl.classList.add('d-none');

    const nisn = $('inputNisn').value.trim();
    const dob = $('inputDob').value.trim();

    if (!nisn) {
      errEl.textContent = 'Silakan masukkan NISN terlebih dahulu.';
      errEl.classList.remove('d-none');
      return;
    }
    if (appState.settings.wajibDob && !dob) {
      errEl.textContent = 'Silakan masukkan Tanggal Lahir untuk verifikasi.';
      errEl.classList.remove('d-none');
      return;
    }

    $('btnCheckResult').disabled = true;
    $('btnCheckSpinner').classList.remove('d-none');
    $('btnCheckText').textContent = 'Memeriksa Data...';

    setTimeout(() => {
      $('btnCheckResult').disabled = false;
      $('btnCheckSpinner').classList.add('d-none');
      $('btnCheckText').innerHTML = '<i class="fa-solid fa-magnifying-glass me-2"></i>Cek Status Kelulusan';

      const idx = appState.students.findIndex((st) => String(st.nisn).trim() === nisn);
      if (idx === -1) {
        errEl.textContent = `NISN "${nisn}" tidak ditemukan dalam database kelulusan. Pastikan penulisan sudah benar.`;
        errEl.classList.remove('d-none');
        $('resultSection').classList.add('d-none');
        return;
      }

      const found = appState.students[idx];
      if (appState.settings.wajibDob) {
        if (normalizeDateValue(found.tanggalLahir) !== dob) {
          errEl.textContent = 'Kombinasi NISN dan Tanggal Lahir tidak cocok. Periksa kembali data Anda.';
          errEl.classList.remove('d-none');
          $('resultSection').classList.add('d-none');
          return;
        }
      }

      renderStudentResult(found, idx);
    }, 450);
  }

  // ===================== PDF GENERATORS (SKL & REKAP) =====================

  function loadImageDataUrl(url, timeoutMs = 3500) {
    return new Promise((resolve) => {
      if (!url || !url.trim()) return resolve(null);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      const timer = setTimeout(() => resolve(null), timeoutMs);
      img.onload = () => {
        clearTimeout(timer);
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || 120;
          canvas.height = img.naturalHeight || 120;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/png'));
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => {
        clearTimeout(timer);
        resolve(null);
      };
      img.src = url;
    });
  }

  function generateQrDataUrl(text) {
    return new Promise((resolve) => {
      if (typeof QRCode !== 'function') return resolve(null);
      const container = $('pdfQrTemp');
      container.innerHTML = '';
      try {
        new QRCode(container, {
          text,
          width: 180,
          height: 180,
          colorDark: '#000000',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.M
        });
        setTimeout(() => {
          const canvas = container.querySelector('canvas');
          if (canvas) {
            try { return resolve(canvas.toDataURL('image/png')); } catch {}
          }
          const img = container.querySelector('img');
          if (img && img.src.startsWith('data:image')) return resolve(img.src);
          resolve(null);
        }, 80);
      } catch {
        resolve(null);
      }
    });
  }

  function getPdfRgb() {
    return hexToRgbString(appState.settings.primaryColor || '#2C3E50')
      .split(',')
      .map((v) => parseInt(v.trim(), 10));
  }

  async function generateSklPdf(student, indexHint = 0) {
    if (!window.jspdf?.jsPDF) {
      showToast('Library PDF belum termuat. Periksa koneksi internet Anda.', 'danger');
      return;
    }
    showToast('Menyiapkan dokumen SKL PDF...', 'info');

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const s = appState.settings;
    const [pr, pg, pb] = getPdfRgb();
    const noSkl = getNoSklForStudent(student, indexHint);
    const avg = calcAverage(student);

    // Load logo & QR concurrently
    const [logoData, qrData] = await Promise.all([
      loadImageDataUrl(s.logoUrl),
      generateQrDataUrl(buildQrText(student, noSkl))
    ]);

    // Kop Surat
    const pageW = 210;
    const margin = 18;
    if (logoData) {
      try { doc.addImage(logoData, 'PNG', margin, 12, 22, 22); } catch {}
    } else {
      doc.setFillColor(pr, pg, pb);
      doc.roundedRect(margin, 14, 18, 18, 3, 3, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      const abbr = (s.namaSekolah || 'SK').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
      doc.text(abbr, margin + 9, 25, { align: 'center' });
    }

    doc.setTextColor(pr, pg, pb);
    doc.setFont('helvetica', 'bold');
    const kopCenterX = logoData ? pageW / 2 + 8 : pageW / 2 + 5;
    if (s.yayasan) {
      doc.setFontSize(11);
      doc.text(s.yayasan.toUpperCase(), kopCenterX, 17, { align: 'center' });
    }
    doc.setFontSize(15);
    doc.text(s.namaSekolah.toUpperCase(), kopCenterX, 24, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(70, 70, 70);
    if (s.alamat) doc.text(s.alamat, kopCenterX, 29.5, { align: 'center', maxWidth: 145 });
    if (s.kontak) doc.text(s.kontak, kopCenterX, 34, { align: 'center', maxWidth: 145 });

    // Double line under Kop
    doc.setDrawColor(pr, pg, pb);
    doc.setLineWidth(0.9);
    doc.line(margin, 38, pageW - margin, 38);
    doc.setLineWidth(0.3);
    doc.line(margin, 39.5, pageW - margin, 39.5);

    // Title
    doc.setTextColor(20, 20, 20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('SURAT KETERANGAN KELULUSAN', pageW / 2, 48, { align: 'center' });
    doc.setLineWidth(0.4);
    doc.line(68, 49.5, 142, 49.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text(`Nomor: ${noSkl}`, pageW / 2, 54.5, { align: 'center' });

    // Opening statement
    let y = 64;
    doc.setFontSize(10);
    const intro = `Yang bertanda tangan di bawah ini, ${s.jabatanKepala} ${s.namaSekolah}, menerangkan dengan sesungguhnya bahwa peserta didik di bawah ini:`;
    const introLines = doc.splitTextToSize(intro, pageW - margin * 2);
    doc.text(introLines, margin, y);
    y += introLines.length * 5 + 3;

    // Biodata Table
    const ttl = [student.tempatLahir, formatDateIndo(student.tanggalLahir)].filter((v) => v && v !== '-').join(', ') || '-';
    doc.autoTable({
      startY: y,
      margin: { left: margin + 4, right: margin },
      theme: 'plain',
      styles: { font: 'helvetica', fontSize: 10, cellPadding: 1.5, textColor: [30, 30, 30] },
      columnStyles: { 0: { cellWidth: 52, fontStyle: 'bold' }, 1: { cellWidth: 5 }, 2: { cellWidth: 'auto' } },
      body: [
        ['Nama Lengkap', ':', student.nama],
        ['NISN / NIS', ':', `${student.nisn}${student.nis ? ' / ' + student.nis : ''}`],
        ['Tempat, Tanggal Lahir', ':', ttl],
        ['Jenis Kelamin', ':', student.jk === 'P' ? 'Perempuan' : 'Laki-laki'],
        ['Kelas / Rombel', ':', student.kelas],
        ['Nama Orang Tua / Wali', ':', student.ortu || '-']
      ]
    });
    y = doc.lastAutoTable.finalY + 6;

    // Decision Box
    const isLulus = student.status === 'LULUS';
    const isTidak = student.status === 'TIDAK LULUS';
    doc.text(`Berdasarkan hasil rapat Dewan Guru ${s.namaSekolah} Tahun Pelajaran ${s.tahunPelajaran}, yang bersangkutan dinyatakan:`, margin, y, { maxWidth: pageW - margin * 2 });
    y += 10;

    if (isLulus) {
      doc.setFillColor(236, 253, 245);
      doc.setDrawColor(16, 185, 129);
    } else if (isTidak) {
      doc.setFillColor(254, 242, 242);
      doc.setDrawColor(239, 68, 68);
    } else {
      doc.setFillColor(255, 251, 235);
      doc.setDrawColor(245, 158, 11);
    }
    doc.setLineWidth(0.6);
    doc.roundedRect(margin + 18, y, pageW - (margin + 18) * 2, 13, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    if (isLulus) doc.setTextColor(6, 95, 70);
    else if (isTidak) doc.setTextColor(153, 27, 27);
    else doc.setTextColor(146, 64, 14);
    doc.text(student.status.toUpperCase(), pageW / 2, y + 8.8, { align: 'center' });
    y += 20;

    // Subject Grades Table
    if (s.tampilNilai && Array.isArray(student.nilai) && student.nilai.length > 0) {
      doc.setTextColor(30, 30, 30);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text('Dengan rincian capaian nilai sebagai berikut:', margin, y);
      y += 3;

      const bodyRows = student.nilai.map((n, i) => [
        String(i + 1),
        n.mapel,
        String(n.skor),
        getPredikat(Number(n.skor))
      ]);
      bodyRows.push([
        { content: 'Nilai Rata-rata', colSpan: 2, styles: { halign: 'right', fontStyle: 'bold', fillColor: [241, 245, 249] } },
        { content: avg.toFixed(2), styles: { halign: 'center', fontStyle: 'bold', fillColor: [241, 245, 249] } },
        { content: getPredikat(avg), styles: { halign: 'center', fontStyle: 'bold', fillColor: [241, 245, 249] } }
      ]);

      doc.autoTable({
        startY: y,
        margin: { left: margin, right: margin },
        head: [['No', 'Mata Pelajaran', 'Nilai', 'Predikat']],
        body: bodyRows,
        theme: 'grid',
        headStyles: { fillColor: [pr, pg, pb], textColor: 255, fontSize: 9, halign: 'center' },
        styles: { fontSize: 9, cellPadding: 2.2, textColor: [30, 30, 30] },
        columnStyles: {
          0: { cellWidth: 12, halign: 'center' },
          1: { cellWidth: 'auto' },
          2: { cellWidth: 24, halign: 'center', fontStyle: 'bold' },
          3: { cellWidth: 38, halign: 'center' }
        }
      });
      y = doc.lastAutoTable.finalY + 7;
    }

    // Closing statement
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 30, 30);
    const closing = 'Surat Keterangan Lulus ini diterbitkan sebagai bukti sementara kelulusan sampai dengan diterbitkannya Ijazah resmi. Apabila di kemudian hari terdapat kekeliruan, akan dilakukan perbaikan sebagaimana mestinya.';
    const closeLines = doc.splitTextToSize(closing, pageW - margin * 2);
    if (y + 52 > 282) {
      doc.addPage();
      y = 22;
    }
    doc.text(closeLines, margin, y);
    y += closeLines.length * 4.6 + 8;

    // Signature + QR
    if (qrData) {
      try {
        doc.addImage(qrData, 'PNG', margin, y + 2, 26, 26);
        doc.setFontSize(7.5);
        doc.setTextColor(100, 100, 100);
        doc.text('Pindai QR untuk verifikasi', margin + 13, y + 31, { align: 'center' });
      } catch {}
    }

    const sigX = 128;
    doc.setFontSize(9.8);
    doc.setTextColor(25, 25, 25);
    doc.text(s.kotaTanggal || '', sigX, y);
    doc.text(`${s.jabatanKepala},`, sigX, y + 5.5);
    doc.setFont('helvetica', 'bold');
    doc.text(s.kepala, sigX, y + 27);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    if (s.nipKepala && s.nipKepala !== '-') {
      doc.text(`NIP/NIY. ${s.nipKepala}`, sigX, y + 32);
    }

    // Footer credit on every page
    const pageCount = doc.internal.getNumberOfPages();
    for (let p = 1; p <= pageCount; p++) {
      doc.setPage(p);
      doc.setFontSize(7.5);
      doc.setTextColor(130, 130, 130);
      doc.text(`${AUTHOR_CREDIT}  |  Dokumen Resmi ${s.namaSekolah}`, pageW / 2, 290, { align: 'center' });
    }

    const safeName = student.nama.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 35);
    doc.save(`SKL_${student.nisn}_${safeName}.pdf`);
    showToast('SKL PDF berhasil diunduh.', 'success');
  }

  async function generateRekapPdf() {
    if (!window.jspdf?.jsPDF) {
      showToast('Library PDF belum termuat.', 'danger');
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const s = appState.settings;
    const [pr, pg, pb] = getPdfRgb();

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(pr, pg, pb);
    doc.text(`REKAPITULASI KELULUSAN — ${s.namaSekolah.toUpperCase()}`, 148.5, 16, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(80, 80, 80);
    doc.text(`Tahun Pelajaran ${s.tahunPelajaran}  |  ${s.alamat}`, 148.5, 22, { align: 'center' });

    const rows = appState.students.map((st, idx) => [
      String(idx + 1),
      st.nisn,
      st.nis || '-',
      st.nama,
      st.jk || '-',
      st.kelas,
      calcAverage(st).toFixed(2),
      st.status,
      getNoSklForStudent(st, idx)
    ]);

    doc.autoTable({
      startY: 28,
      head: [['No', 'NISN', 'NIS', 'Nama Lengkap', 'JK', 'Kelas', 'Rata-rata', 'Status', 'Nomor SKL']],
      body: rows,
      theme: 'grid',
      headStyles: { fillColor: [pr, pg, pb], textColor: 255, fontSize: 8.5, halign: 'center' },
      styles: { fontSize: 8.2, cellPadding: 2.2 },
      columnStyles: {
        0: { cellWidth: 10, halign: 'center' },
        1: { cellWidth: 26, halign: 'center' },
        2: { cellWidth: 20, halign: 'center' },
        4: { cellWidth: 10, halign: 'center' },
        5: { cellWidth: 18, halign: 'center' },
        6: { cellWidth: 20, halign: 'center' },
        7: { cellWidth: 26, halign: 'center', fontStyle: 'bold' }
      }
    });

    const sigY = doc.lastAutoTable.finalY + 10;
    if (sigY < 185) {
      doc.setFontSize(9.5);
      doc.setTextColor(30, 30, 30);
      doc.text(s.kotaTanggal || '', 220, sigY);
      doc.text(`${s.jabatanKepala},`, 220, sigY + 5);
      doc.setFont('helvetica', 'bold');
      doc.text(s.kepala, 220, sigY + 23);
    }

    const pages = doc.internal.getNumberOfPages();
    for (let p = 1; p <= pages; p++) {
      doc.setPage(p);
      doc.setFontSize(7.5);
      doc.setTextColor(130, 130, 130);
      doc.text(`${AUTHOR_CREDIT}  |  Halaman ${p} dari ${pages}`, 148.5, 203, { align: 'center' });
    }

    doc.save(`Rekap_Kelulusan_${s.namaSekolah.replace(/\s+/g, '_')}.pdf`);
    showToast('Rekap PDF berhasil diunduh.', 'success');
  }

  // ===================== ADMIN AUTH & NAVIGATION =====================

  function isLoggedIn() {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  }

  function showAdminView() {
    $('portalView').classList.add('d-none');
    $('adminView').classList.remove('d-none');
    $('btnBackToPortal').classList.remove('d-none');
    $('btnOpenAdmin').classList.add('d-none');
    renderDashboard();
    populateKelasFilter();
    renderSiswaTable();
    fillSettingsForm();
    fillScheduleForm();
  }

  function showPortalView() {
    $('adminView').classList.add('d-none');
    $('portalView').classList.remove('d-none');
    $('btnBackToPortal').classList.add('d-none');
    $('btnOpenAdmin').classList.remove('d-none');
    applyBranding();
  }

  function switchAdminTab(tabName) {
    document.querySelectorAll('#adminNavTabs .nav-link').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.adminTab === tabName);
    });
    const map = {
      dashboard: 'adminTabDashboard',
      siswa: 'adminTabSiswa',
      import: 'adminTabImport',
      pengaturan: 'adminTabPengaturan',
      keamanan: 'adminTabKeamanan'
    };
    Object.entries(map).forEach(([k, id]) => {
      $(id).classList.toggle('d-none', k !== tabName);
    });
    if (tabName === 'dashboard') renderDashboard();
    if (tabName === 'siswa') {
      populateKelasFilter();
      renderSiswaTable();
    }
    if (tabName === 'pengaturan') fillSettingsForm();
    if (tabName === 'keamanan') fillScheduleForm();
  }

  // ===================== ADMIN DASHBOARD & CHARTS =====================

  function renderDashboard() {
    const total = appState.students.length;
    const lulus = appState.students.filter((s) => s.status === 'LULUS').length;
    const tidak = appState.students.filter((s) => s.status === 'TIDAK LULUS').length;
    const tunda = appState.students.filter((s) => s.status === 'DITUNDA').length;

    $('statTotal').textContent = total;
    $('statLulus').textContent = lulus;
    $('statLulusPct').textContent = total ? `${((lulus / total) * 100).toFixed(1)}%` : '0%';
    $('statTidakLulus').textContent = tidak;
    $('statDitunda').textContent = tunda;

    const modeMap = {
      buka: { text: 'Mode: Buka Sekarang', cls: 'bg-success', lbl: 'Dibuka' },
      jadwal: { text: 'Mode: Sesuai Countdown', cls: 'bg-warning text-dark', lbl: isAnnouncementOpen() ? 'Terbuka' : 'Menunggu' },
      tutup: { text: 'Mode: Maintenance / Tutup', cls: 'bg-danger', lbl: 'Ditutup' }
    };
    const m = modeMap[appState.settings.modePengumuman] || modeMap.buka;
    $('dashStatusBadge').className = `badge rounded-pill px-3 py-1 ${m.cls}`;
    $('dashStatusBadge').textContent = m.lbl;
    $('dashModeText').textContent = m.text;
    $('dashLastUpdated').textContent = formatTimestamp(appState.updatedAt);

    renderCharts();
  }

  function renderCharts() {
    if (typeof Chart !== 'function') return;
    const isDark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
    const textColor = isDark ? '#e2e8f0' : '#334155';
    const gridColor = isDark ? 'rgba(148,163,184,0.14)' : 'rgba(148,163,184,0.25)';

    const lulus = appState.students.filter((s) => s.status === 'LULUS').length;
    const tidak = appState.students.filter((s) => s.status === 'TIDAK LULUS').length;
    const tunda = appState.students.filter((s) => s.status === 'DITUNDA').length;

    if (statusChartInstance) statusChartInstance.destroy();
    statusChartInstance = new Chart($('chartStatus'), {
      type: 'doughnut',
      data: {
        labels: ['Lulus', 'Belum Lulus', 'Ditunda'],
        datasets: [{
          data: [lulus, tidak, tunda],
          backgroundColor: ['#10B981', '#EF4444', '#F59E0B'],
          borderWidth: 0,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '64%',
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, font: { family: 'Plus Jakarta Sans', weight: 600 } } }
        }
      }
    });

    // Average score by class
    const groupMap = {};
    appState.students.forEach((st) => {
      const k = (st.kelas || 'Umum').trim();
      if (!groupMap[k]) groupMap[k] = [];
      groupMap[k].push(calcAverage(st));
    });
    const labels = Object.keys(groupMap).sort();
    const values = labels.map((k) => {
      const arr = groupMap[k];
      return Number((arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2));
    });

    if (kelasChartInstance) kelasChartInstance.destroy();
    kelasChartInstance = new Chart($('chartKelas'), {
      type: 'bar',
      data: {
        labels: labels.length ? labels : ['-'],
        datasets: [{
          label: 'Rata-rata Nilai',
          data: values.length ? values : [0],
          backgroundColor: appState.settings.primaryColor || '#2C3E50',
          borderRadius: 8,
          maxBarThickness: 54
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { color: textColor },
            grid: { color: gridColor }
          },
          x: {
            ticks: { color: textColor },
            grid: { display: false }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  // ===================== ADMIN STUDENT CRUD =====================

  function populateKelasFilter() {
    const classes = [...new Set(appState.students.map((s) => s.kelas).filter(Boolean))].sort();
    const prev = $('filterKelas').value;
    $('filterKelas').innerHTML = `<option value="ALL">Semua Kelas</option>` +
      classes.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
    if (classes.includes(prev)) $('filterKelas').value = prev;
  }

  function getFilteredStudents() {
    const q = $('searchSiswa').value.trim().toLowerCase();
    const stFilter = $('filterStatus').value;
    const klFilter = $('filterKelas').value;

    return appState.students
      .map((student, originalIndex) => ({ student, originalIndex }))
      .filter(({ student }) => {
        if (stFilter !== 'ALL' && student.status !== stFilter) return false;
        if (klFilter !== 'ALL' && student.kelas !== klFilter) return false;
        if (q) {
          const hay = `${student.nisn} ${student.nis || ''} ${student.nama} ${student.kelas}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }

  function updateBulkButtons() {
    const count = selectedNisns.size;
    $('btnBulkDelete').classList.toggle('d-none', count === 0);
    $('btnBulkLulus').classList.toggle('d-none', count === 0);
    if (count > 0) {
      $('btnBulkDelete').innerHTML = `<i class="fa-solid fa-trash me-1"></i>Hapus (${count})`;
      $('btnBulkLulus').innerHTML = `<i class="fa-solid fa-check-double me-1"></i>Lulus (${count})`;
    }
  }

  function renderSiswaTable() {
    const filtered = getFilteredStudents();
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * PAGE_SIZE;
    const slice = filtered.slice(start, start + PAGE_SIZE);

    if (slice.length === 0) {
      $('siswaTableBody').innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">Tidak ada data siswa yang cocok.</td></tr>`;
    } else {
      $('siswaTableBody').innerHTML = slice.map(({ student, originalIndex }) => {
        const avg = calcAverage(student).toFixed(2);
        const badge =
          student.status === 'LULUS' ? 'bg-success-subtle text-success' :
          student.status === 'TIDAK LULUS' ? 'bg-danger-subtle text-danger' :
          'bg-warning-subtle text-warning-emphasis';
        const checked = selectedNisns.has(student.nisn) ? 'checked' : '';
        return `
          <tr>
            <td><input type="checkbox" class="form-check-input row-check" data-nisn="${escapeHtml(student.nisn)}" ${checked} /></td>
            <td class="fw-semibold font-monospace">${escapeHtml(student.nisn)}</td>
            <td>
              <div class="fw-semibold">${escapeHtml(student.nama)}</div>
              <div class="small text-muted">${escapeHtml(student.ortu || '-')}</div>
            </td>
            <td><span class="badge bg-secondary-subtle text-body">${escapeHtml(student.kelas)}</span></td>
            <td class="fw-bold">${avg}</td>
            <td><span class="badge rounded-pill ${badge} px-3">${escapeHtml(student.status)}</span></td>
            <td class="text-end text-nowrap">
              <button class="btn btn-sm btn-outline-danger me-1 btn-row-pdf" data-idx="${originalIndex}" title="Unduh SKL PDF"><i class="fa-solid fa-file-pdf"></i></button>
              <button class="btn btn-sm btn-outline-primary me-1 btn-row-edit" data-idx="${originalIndex}" title="Edit"><i class="fa-solid fa-pen"></i></button>
              <button class="btn btn-sm btn-outline-secondary btn-row-del" data-idx="${originalIndex}" title="Hapus"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      }).join('');
    }

    $('siswaCountInfo').textContent = `Menampilkan ${slice.length} dari ${filtered.length} data siswa`;

    // Pagination
    const pag = $('siswaPagination');
    if (totalPages <= 1) {
      pag.innerHTML = '';
    } else {
      let pagesHtml = '';
      for (let p = 1; p <= totalPages; p++) {
        pagesHtml += `<li class="page-item ${p === currentPage ? 'active' : ''}">
          <button class="page-link" type="button" data-page="${p}">${p}</button>
        </li>`;
      }
      pag.innerHTML = pagesHtml;
      pag.querySelectorAll('button[data-page]').forEach((b) => {
        b.addEventListener('click', () => {
          currentPage = parseInt(b.dataset.page, 10);
          renderSiswaTable();
        });
      });
    }

    // Row listeners
    $('siswaTableBody').querySelectorAll('.row-check').forEach((chk) => {
      chk.addEventListener('change', () => {
        if (chk.checked) selectedNisns.add(chk.dataset.nisn);
        else selectedNisns.delete(chk.dataset.nisn);
        updateBulkButtons();
      });
    });
    $('siswaTableBody').querySelectorAll('.btn-row-pdf').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        if (appState.students[idx]) generateSklPdf(appState.students[idx], idx);
      });
    });
    $('siswaTableBody').querySelectorAll('.btn-row-edit').forEach((btn) => {
      btn.addEventListener('click', () => openSiswaModal(parseInt(btn.dataset.idx, 10)));
    });
    $('siswaTableBody').querySelectorAll('.btn-row-del').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        const st = appState.students[idx];
        if (!st) return;
        if (confirm(`Hapus data siswa "${st.nama}" (${st.nisn})?`)) {
          selectedNisns.delete(st.nisn);
          appState.students.splice(idx, 1);
          saveState();
          populateKelasFilter();
          renderSiswaTable();
          updateBulkButtons();
          showToast('Data siswa berhasil dihapus.', 'success');
        }
      });
    });

    $('checkAllSiswa').checked = slice.length > 0 && slice.every(({ student }) => selectedNisns.has(student.nisn));
    updateBulkButtons();
  }

  function addNilaiRow(mapel = '', skor = '') {
    const row = document.createElement('div');
    row.className = 'row g-2 align-items-center nilai-row';
    row.innerHTML = `
      <div class="col-7">
        <input type="text" class="form-control form-control-sm nilai-mapel" placeholder="Nama Mata Pelajaran" value="${escapeHtml(mapel)}" />
      </div>
      <div class="col-3">
        <input type="number" class="form-control form-control-sm nilai-skor" min="0" max="100" step="0.01" placeholder="0-100" value="${escapeHtml(skor)}" />
      </div>
      <div class="col-2 text-end">
        <button type="button" class="btn btn-sm btn-outline-danger btn-del-nilai"><i class="fa-solid fa-xmark"></i></button>
      </div>
    `;
    row.querySelector('.nilai-skor').addEventListener('input', refreshModalAverage);
    row.querySelector('.btn-del-nilai').addEventListener('click', () => {
      row.remove();
      refreshModalAverage();
    });
    $('nilaiRowsContainer').appendChild(row);
    refreshModalAverage();
  }

  function refreshModalAverage() {
    const scores = [...document.querySelectorAll('#nilaiRowsContainer .nilai-skor')]
      .map((el) => Number(el.value))
      .filter((v) => !Number.isNaN(v) && v >= 0);
    const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2) : '0';
    $('previewRataRata').textContent = avg;
  }

  function openSiswaModal(editIdx = null) {
    $('nilaiRowsContainer').innerHTML = '';
    if (editIdx === null) {
      $('siswaModalTitle').textContent = 'Tambah Data Siswa';
      $('editSiswaKey').value = '';
      $('siswaForm').reset();
      ['Pendidikan Agama Islam', 'Bahasa Indonesia', 'Matematika', 'Bahasa Inggris', 'IPA', 'IPS']
        .forEach((m) => addNilaiRow(m, ''));
    } else {
      const st = appState.students[editIdx];
      if (!st) return;
      $('siswaModalTitle').textContent = `Edit Data: ${st.nama}`;
      $('editSiswaKey').value = String(editIdx);
      $('fNisn').value = st.nisn || '';
      $('fNis').value = st.nis || '';
      $('fNama').value = st.nama || '';
      $('fJk').value = st.jk || 'L';
      $('fKelas').value = st.kelas || '';
      $('fTempatLahir').value = st.tempatLahir || '';
      $('fTanggalLahir').value = normalizeDateValue(st.tanggalLahir);
      $('fOrtu').value = st.ortu || '';
      $('fNoSkl').value = st.noSkl || '';
      $('fStatus').value = st.status || 'LULUS';
      $('fCatatan').value = st.catatan || '';
      if (Array.isArray(st.nilai) && st.nilai.length) {
        st.nilai.forEach((n) => addNilaiRow(n.mapel, n.skor));
      } else {
        addNilaiRow('Bahasa Indonesia', '');
      }
    }
    refreshModalAverage();
    siswaModalInstance.show();
  }

  function handleSiswaSubmit(e) {
    e.preventDefault();
    const editIdxStr = $('editSiswaKey').value;
    const nisn = $('fNisn').value.trim();
    const nama = $('fNama').value.trim();
    const kelas = $('fKelas').value.trim();

    if (!nisn || !nama || !kelas) {
      showToast('NISN, Nama, dan Kelas wajib diisi.', 'warning');
      return;
    }

    const dupIdx = appState.students.findIndex((s) => s.nisn === nisn);
    if (dupIdx !== -1 && String(dupIdx) !== editIdxStr) {
      showToast(`NISN ${nisn} sudah terdaftar atas nama ${appState.students[dupIdx].nama}.`, 'danger');
      return;
    }

    const nilai = [];
    document.querySelectorAll('#nilaiRowsContainer .nilai-row').forEach((row) => {
      const m = row.querySelector('.nilai-mapel').value.trim();
      const sVal = row.querySelector('.nilai-skor').value.trim();
      if (m && sVal !== '') {
        nilai.push({ mapel: m, skor: Number(sVal) });
      }
    });

    const record = {
      nisn,
      nis: $('fNis').value.trim(),
      nama,
      jk: $('fJk').value,
      kelas,
      tempatLahir: $('fTempatLahir').value.trim(),
      tanggalLahir: $('fTanggalLahir').value.trim(),
      ortu: $('fOrtu').value.trim(),
      noSkl: $('fNoSkl').value.trim(),
      status: $('fStatus').value,
      catatan: $('fCatatan').value.trim(),
      nilai
    };

    if (editIdxStr === '') {
      appState.students.push(record);
      showToast('Data siswa berhasil ditambahkan.', 'success');
    } else {
      appState.students[parseInt(editIdxStr, 10)] = record;
      showToast('Data siswa berhasil diperbarui.', 'success');
    }

    saveState();
    siswaModalInstance.hide();
    populateKelasFilter();
    renderSiswaTable();
    renderDashboard();
  }

  // ===================== EXCEL IMPORT / EXPORT & JSON =====================

  function downloadExcelTemplate() {
    if (typeof XLSX === 'undefined') {
      showToast('Library SheetJS belum termuat.', 'danger');
      return;
    }
    const sampleRows = [
      {
        NISN: '0091234510',
        NIS: '24010',
        NAMA: 'Contoh Nama Siswa',
        JK: 'L',
        KELAS: 'IX-A',
        TEMPAT_LAHIR: 'Kerubung Jaya',
        TANGGAL_LAHIR: '2012-04-15',
        NAMA_ORTU: 'Nama Orang Tua',
        NO_SKL: '010/421.3/SKL-MTs/2027',
        STATUS: 'LULUS',
        CATATAN: '',
        NILAI_PAI: 90,
        NILAI_PKN: 88,
        NILAI_BAHASA_INDONESIA: 89,
        NILAI_MATEMATIKA: 85,
        NILAI_BAHASA_INGGRIS: 86,
        NILAI_IPA: 87,
        NILAI_IPS: 88,
        NILAI_INFORMATIKA: 92
      }
    ];
    const ws = XLSX.utils.json_to_sheet(sampleRows);
    // Preserve NISN/NIS as text strings so leading zeros don't disappear in Excel
    if (ws['A2']) ws['A2'].t = 's';
    if (ws['B2']) ws['B2'].t = 's';
    ws['!cols'] = [
      { wch: 15 }, { wch: 10 }, { wch: 24 }, { wch: 6 }, { wch: 10 },
      { wch: 16 }, { wch: 14 }, { wch: 20 }, { wch: 24 }, { wch: 14 }, { wch: 22 }
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template_Kelulusan');
    XLSX.writeFile(wb, 'Template_Import_Kelulusan.xlsx');
    showToast('Template Excel berhasil diunduh.', 'success');
  }

  function formatSubjectLabel(colKey) {
    const clean = colKey.replace(/^NILAI[_\s\-]*/i, '').replace(/_/g, ' ').trim();
    const map = {
      PAI: 'Pendidikan Agama Islam',
      PKN: 'PKn',
      PPKN: 'PPKn',
      IPA: 'IPA',
      IPS: 'IPS',
      TIK: 'Informatika / TIK',
      MTK: 'Matematika'
    };
    const up = clean.toUpperCase();
    if (map[up]) return map[up];
    return clean.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function parseExcelFile(file) {
    if (typeof XLSX === 'undefined') {
      showToast('Library SheetJS belum termuat.', 'danger');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const wb = XLSX.read(new Uint8Array(e.target.result), { type: 'array', cellDates: false });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(ws, { defval: '', raw: true });
        if (!rows.length) {
          showToast('File Excel kosong atau tidak memiliki baris data.', 'warning');
          return;
        }

        const parsed = [];
        rows.forEach((rawRow) => {
          const norm = {};
          Object.entries(rawRow).forEach(([k, v]) => {
            norm[String(k).trim().toUpperCase().replace(/\s+/g, '_')] = v;
          });

          const nisn = String(norm.NISN ?? '').trim();
          const nama = String(norm.NAMA ?? norm.NAMA_LENGKAP ?? norm.NAMA_SISWA ?? '').trim();
          if (!nisn || !nama) return;

          const nilai = [];
          Object.entries(norm).forEach(([key, val]) => {
            if (key.startsWith('NILAI_') && val !== '' && !Number.isNaN(Number(val))) {
              nilai.push({ mapel: formatSubjectLabel(key), skor: Number(val) });
            }
          });

          parsed.push({
            nisn,
            nis: String(norm.NIS ?? '').trim(),
            nama,
            jk: String(norm.JK ?? norm.JENIS_KELAMIN ?? 'L').trim().toUpperCase().startsWith('P') ? 'P' : 'L',
            kelas: String(norm.KELAS ?? norm.ROMBEL ?? 'IX').trim(),
            tempatLahir: String(norm.TEMPAT_LAHIR ?? '').trim(),
            tanggalLahir: normalizeDateValue(norm.TANGGAL_LAHIR ?? norm.TGL_LAHIR ?? ''),
            ortu: String(norm.NAMA_ORTU ?? norm.ORANG_TUA ?? norm.WALI ?? '').trim(),
            noSkl: String(norm.NO_SKL ?? norm.NOMOR_SKL ?? '').trim(),
            status: normalizeStatus(norm.STATUS ?? norm.KETERANGAN ?? ''),
            catatan: String(norm.CATATAN ?? '').trim(),
            nilai
          });
        });

        if (!parsed.length) {
          showToast('Tidak ada baris valid. Pastikan kolom NISN dan NAMA tersedia.', 'danger');
          return;
        }

        pendingImportStudents = parsed;
        $('importPreviewCount').textContent = parsed.length;
        $('importPreviewHead').innerHTML = `<tr><th>NISN</th><th>Nama</th><th>Kelas</th><th>Status</th><th>Mapel</th></tr>`;
        $('importPreviewBody').innerHTML = parsed.slice(0, 6).map((s) => `
          <tr>
            <td>${escapeHtml(s.nisn)}</td>
            <td>${escapeHtml(s.nama)}</td>
            <td>${escapeHtml(s.kelas)}</td>
            <td>${escapeHtml(s.status)}</td>
            <td>${s.nilai.length} nilai</td>
          </tr>
        `).join('');
        $('importPreviewSection').classList.remove('d-none');
        showToast(`${parsed.length} data siswa siap dikonfirmasi.`, 'info');
      } catch (err) {
        showToast('Gagal membaca file Excel. Pastikan format file valid.', 'danger');
      }
    };
    reader.readAsArrayBuffer(file);
  }

  function exportAllToExcel() {
    if (typeof XLSX === 'undefined') {
      showToast('Library SheetJS belum termuat.', 'danger');
      return;
    }
    const subjectsSet = new Set();
    appState.students.forEach((s) => (s.nilai || []).forEach((n) => subjectsSet.add(n.mapel)));
    const subjects = [...subjectsSet];

    const data = appState.students.map((st, idx) => {
      const row = {
        NO: idx + 1,
        NISN: String(st.nisn),
        NIS: String(st.nis || ''),
        NAMA: st.nama,
        JK: st.jk || 'L',
        KELAS: st.kelas,
        TEMPAT_LAHIR: st.tempatLahir || '',
        TANGGAL_LAHIR: st.tanggalLahir || '',
        NAMA_ORTU: st.ortu || '',
        NO_SKL: getNoSklForStudent(st, idx),
        RATA_RATA: calcAverage(st),
        STATUS: st.status,
        CATATAN: st.catatan || ''
      };
      subjects.forEach((m) => {
        const found = (st.nilai || []).find((n) => n.mapel === m);
        row['NILAI_' + m.toUpperCase().replace(/[^A-Z0-9]+/g, '_')] = found ? found.skor : '';
      });
      return row;
    });

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Data_Kelulusan');
    XLSX.writeFile(wb, `Data_Kelulusan_${appState.settings.namaSekolah.replace(/\s+/g, '_')}.xlsx`);
    showToast('Data Excel berhasil diekspor.', 'success');
  }

  function exportJsonFile() {
    const payload = JSON.stringify(appState, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('File data.json berhasil diunduh.', 'success');
  }

  // ===================== SETTINGS & SECURITY FORMS =====================

  function fillSettingsForm() {
    const s = appState.settings;
    $('sNamaSekolah').value = s.namaSekolah || '';
    $('sYayasan').value = s.yayasan || '';
    $('sAlamat').value = s.alamat || '';
    $('sKontak').value = s.kontak || '';
    $('sLogoUrl').value = s.logoUrl || '';
    $('sPrimaryColor').value = s.primaryColor || '#2C3E50';
    $('sTahunPelajaran').value = s.tahunPelajaran || '';
    $('sNoSuratPrefix').value = s.noSuratPrefix || '';
    $('sJudul').value = s.judul || '';
    $('sSubjudul').value = s.subjudul || '';
    $('sKotaTanggal').value = s.kotaTanggal || '';
    $('sJabatanKepala').value = s.jabatanKepala || '';
    $('sKepala').value = s.kepala || '';
    $('sNipKepala').value = s.nipKepala || '';
    $('sPesanLulus').value = s.pesanLulus || '';
    $('sPesanTidakLulus').value = s.pesanTidakLulus || '';
    $('sPesanDitunda').value = s.pesanDitunda || '';
    applyLogoToElement(s.logoUrl, $('sLogoPreview'), $('sLogoPreviewFallback'));
  }

  function fillScheduleForm() {
    const s = appState.settings;
    $('schMode').value = s.modePengumuman || 'buka';
    $('schWaktu').value = s.waktuPengumuman || '';
    $('schWajibDob').checked = Boolean(s.wajibDob);
    $('schTampilNilai').checked = Boolean(s.tampilNilai);
    $('schTampilDemo').checked = Boolean(s.tampilDemo);
    $('secNewUsername').value = appState.admin.username || 'admin';
  }

  // ===================== EVENT BINDING =====================

  function bindEvents() {
    // Theme toggle
    $('btnThemeToggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });

    // Student lookup
    $('lookupForm').addEventListener('submit', handleLookupSubmit);

    // Admin access
    $('btnOpenAdmin').addEventListener('click', () => {
      if (isLoggedIn()) {
        showAdminView();
      } else {
        $('loginError').classList.add('d-none');
        $('loginPassword').value = '';
        loginModalInstance.show();
      }
    });

    $('btnBackToPortal').addEventListener('click', showPortalView);

    $('btnToggleLoginPass').addEventListener('click', () => {
      const inp = $('loginPassword');
      const icon = $('btnToggleLoginPass').querySelector('i');
      if (inp.type === 'password') {
        inp.type = 'text';
        icon.className = 'fa-regular fa-eye-slash';
      } else {
        inp.type = 'password';
        icon.className = 'fa-regular fa-eye';
      }
    });

    $('adminLoginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const user = $('loginUsername').value.trim();
      const pass = $('loginPassword').value;
      if (user === appState.admin.username && computeHash(pass) === appState.admin.passwordHash) {
        sessionStorage.setItem(SESSION_KEY, '1');
        loginModalInstance.hide();
        showAdminView();
        showToast(`Selamat datang, ${user}!`, 'success');
      } else {
        $('loginError').textContent = 'Username atau password salah.';
        $('loginError').classList.remove('d-none');
      }
    });

    $('btnLogoutAdmin').addEventListener('click', () => {
      sessionStorage.removeItem(SESSION_KEY);
      showPortalView();
      showToast('Anda telah keluar dari Panel Admin.', 'info');
    });

    // Admin tab switching
    document.querySelectorAll('#adminNavTabs .nav-link').forEach((btn) => {
      btn.addEventListener('click', () => switchAdminTab(btn.dataset.adminTab));
    });

    // Quick actions
    $('btnQuickToggleOpen').addEventListener('click', () => {
      appState.settings.modePengumuman = appState.settings.modePengumuman === 'buka' ? 'tutup' : 'buka';
      saveState();
      renderDashboard();
      showToast(
        appState.settings.modePengumuman === 'buka' ? 'Pengumuman dibuka.' : 'Pengumuman ditutup sementara.',
        'info'
      );
    });
    $('btnQuickExportPdf').addEventListener('click', generateRekapPdf);
    $('btnQuickExportJson').addEventListener('click', exportJsonFile);

    // Student CRUD controls
    $('searchSiswa').addEventListener('input', () => { currentPage = 1; renderSiswaTable(); });
    $('filterStatus').addEventListener('change', () => { currentPage = 1; renderSiswaTable(); });
    $('filterKelas').addEventListener('change', () => { currentPage = 1; renderSiswaTable(); });
    $('btnAddSiswa').addEventListener('click', () => openSiswaModal(null));
    $('btnAddNilaiRow').addEventListener('click', () => addNilaiRow('', ''));
    $('siswaForm').addEventListener('submit', handleSiswaSubmit);

    $('checkAllSiswa').addEventListener('change', (e) => {
      const filtered = getFilteredStudents();
      const start = (currentPage - 1) * PAGE_SIZE;
      filtered.slice(start, start + PAGE_SIZE).forEach(({ student }) => {
        if (e.target.checked) selectedNisns.add(student.nisn);
        else selectedNisns.delete(student.nisn);
      });
      renderSiswaTable();
    });

    $('btnBulkLulus').addEventListener('click', () => {
      appState.students.forEach((st) => {
        if (selectedNisns.has(st.nisn)) st.status = 'LULUS';
      });
      selectedNisns.clear();
      saveState();
      renderSiswaTable();
      renderDashboard();
      showToast('Siswa terpilih ditandai LULUS.', 'success');
    });

    $('btnBulkDelete').addEventListener('click', () => {
      if (!confirm(`Hapus ${selectedNisns.size} data siswa yang dipilih?`)) return;
      appState.students = appState.students.filter((st) => !selectedNisns.has(st.nisn));
      selectedNisns.clear();
      saveState();
      populateKelasFilter();
      renderSiswaTable();
      renderDashboard();
      showToast('Data siswa terpilih berhasil dihapus.', 'success');
    });

    $('btnDeleteAllSiswa').addEventListener('click', () => {
      if (!appState.students.length) return;
      if (!confirm('PERINGATAN: Kosongkan SELURUH data siswa?')) return;
      appState.students = [];
      selectedNisns.clear();
      saveState();
      populateKelasFilter();
      renderSiswaTable();
      renderDashboard();
      showToast('Seluruh data siswa telah dikosongkan.', 'warning');
    });

    // Import / Export
    $('btnDownloadTemplate').addEventListener('click', downloadExcelTemplate);
    $('btnExportExcel').addEventListener('click', exportAllToExcel);
    $('btnExportPdfRekap').addEventListener('click', generateRekapPdf);
    $('btnExportJson').addEventListener('click', exportJsonFile);

    const dz = $('dropZone');
    dz.addEventListener('click', () => $('excelFileInput').click());
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
    dz.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('dragover');
      const file = e.dataTransfer.files?.[0];
      if (file) parseExcelFile(file);
    });
    $('excelFileInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) parseExcelFile(file);
      e.target.value = '';
    });

    $('btnCancelImport').addEventListener('click', () => {
      pendingImportStudents = [];
      $('importPreviewSection').classList.add('d-none');
    });
    $('btnConfirmImport').addEventListener('click', () => {
      if (!pendingImportStudents.length) return;
      const mode = $('importMode').value;
      if (mode === 'replace') {
        appState.students = [...pendingImportStudents];
      } else {
        pendingImportStudents.forEach((incoming) => {
          const idx = appState.students.findIndex((s) => s.nisn === incoming.nisn);
          if (idx !== -1) appState.students[idx] = incoming;
          else appState.students.push(incoming);
        });
      }
      const importedCount = pendingImportStudents.length;
      pendingImportStudents = [];
      $('importPreviewSection').classList.add('d-none');
      saveState();
      populateKelasFilter();
      renderSiswaTable();
      renderDashboard();
      showToast(`${importedCount} data siswa berhasil diimpor.`, 'success');
    });

    $('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed || !Array.isArray(parsed.students)) {
            showToast('Format file JSON tidak sesuai.', 'danger');
            return;
          }
          appState = mergeWithDefault(parsed);
          saveState();
          applyBranding();
          populateKelasFilter();
          renderSiswaTable();
          renderDashboard();
          fillSettingsForm();
          fillScheduleForm();
          showToast('Database JSON berhasil dipulihkan!', 'success');
        } catch {
          showToast('File JSON rusak atau tidak dapat dibaca.', 'danger');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Settings
    $('sLogoUrl').addEventListener('input', (e) => {
      applyLogoToElement(e.target.value, $('sLogoPreview'), $('sLogoPreviewFallback'));
    });
    document.querySelectorAll('.color-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('sPrimaryColor').value = btn.dataset.color;
      });
    });

    $('settingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const s = appState.settings;
      s.namaSekolah = $('sNamaSekolah').value.trim();
      s.yayasan = $('sYayasan').value.trim();
      s.alamat = $('sAlamat').value.trim();
      s.kontak = $('sKontak').value.trim();
      s.logoUrl = $('sLogoUrl').value.trim();
      s.primaryColor = $('sPrimaryColor').value;
      s.tahunPelajaran = $('sTahunPelajaran').value.trim();
      s.noSuratPrefix = $('sNoSuratPrefix').value.trim();
      s.judul = $('sJudul').value.trim();
      s.subjudul = $('sSubjudul').value.trim();
      s.kotaTanggal = $('sKotaTanggal').value.trim();
      s.jabatanKepala = $('sJabatanKepala').value.trim();
      s.kepala = $('sKepala').value.trim();
      s.nipKepala = $('sNipKepala').value.trim();
      s.pesanLulus = $('sPesanLulus').value.trim();
      s.pesanTidakLulus = $('sPesanTidakLulus').value.trim();
      s.pesanDitunda = $('sPesanDitunda').value.trim();
      saveState();
      applyBranding();
      renderCharts();
      showToast('Pengaturan sekolah & SKL berhasil disimpan.', 'success');
    });

    // Schedule & Security
    $('scheduleForm').addEventListener('submit', (e) => {
      e.preventDefault();
      appState.settings.modePengumuman = $('schMode').value;
      appState.settings.waktuPengumuman = $('schWaktu').value;
      appState.settings.wajibDob = $('schWajibDob').checked;
      appState.settings.tampilNilai = $('schTampilNilai').checked;
      appState.settings.tampilDemo = $('schTampilDemo').checked;
      saveState();
      applyBranding();
      renderDashboard();
      showToast('Jadwal & aturan akses berhasil disimpan.', 'success');
    });

    $('securityForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const newUser = $('secNewUsername').value.trim();
      const oldPass = $('secOldPass').value;
      const newPass = $('secNewPass').value;
      const confirmPass = $('secConfirmPass').value;

      if (computeHash(oldPass) !== appState.admin.passwordHash) {
        showToast('Password lama tidak sesuai.', 'danger');
        return;
      }
      if (newPass || confirmPass) {
        if (newPass.length < 5) {
          showToast('Password baru minimal 5 karakter.', 'warning');
          return;
        }
        if (newPass !== confirmPass) {
          showToast('Konfirmasi password baru tidak cocok.', 'danger');
          return;
        }
        appState.admin.passwordHash = computeHash(newPass);
      }
      appState.admin.username = newUser || appState.admin.username;
      saveState();
      $('securityForm').reset();
      $('secNewUsername').value = appState.admin.username;
      showToast('Akun administrator berhasil diperbarui.', 'success');
    });

    $('btnResetFactory').addEventListener('click', () => {
      if (!confirm('Reset seluruh data siswa & pengaturan kembali ke data bawaan?')) return;
      appState = getDefaultState();
      saveState();
      selectedNisns.clear();
      applyBranding();
      populateKelasFilter();
      renderSiswaTable();
      renderDashboard();
      fillSettingsForm();
      fillScheduleForm();
      showToast('Aplikasi telah direset ke pengaturan bawaan.', 'warning');
    });
  }

  // ===================== BOOTSTRAP =====================

  document.addEventListener('DOMContentLoaded', async () => {
    loginModalInstance = new bootstrap.Modal($('adminLoginModal'));
    siswaModalInstance = new bootstrap.Modal($('siswaModal'));

    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    applyTheme(savedTheme);

    await initState();
    applyBranding();
    bindEvents();
  });
})();