/* =========================================================
   Portofolio Ahmad Ziyan Habibulloh — script.js
   Fitur: tema gelap/terang, palet warna, mode bahasa ID/EN,
   mode animasi hemat daya/performa, loading, kursor,
   menu HP, progres scroll, role rotator, reveal, filter,
   lightbox, form kontak, meter FPS.
   ========================================================= */

const CONTACT_EMAIL = "ahmadziyanhabibulloh2010@gmail.com";

/* ---------- Kamus bahasa ---------- */
const I18N = {
  id: {
    "meta.title": "Ahmad Ziyan Habibulloh — Portofolio RPL",
    "nav.home": "Beranda", "nav.about": "Tentang", "nav.skills": "Keahlian",
    "nav.projects": "Proyek", "nav.education": "Pendidikan",
    "nav.certificates": "Sertifikat", "nav.contact": "Kontak",
    "nav.game": "Game Catur",
    "hero.badge": "Terbuka untuk Belajar & Kolaborasi Tugas",
    "hero.desc": "Siswa jurusan Rekayasa Perangkat Lunak (RPL) di Sidoarjo, Kelas XRPL1 No. Absen 07, yang tertarik pada pengembangan website, desain antarmuka, dan pengeditan visual.",
    "hero.greeting": "Halo, Ini Saya",
    "btn.projects": "Lihat Proyek", "btn.contact": "Hubungi Saya",
    "btn.cert": "Lihat Sertifikat ↗", "btn.cv": "Unduh CV (PDF)", "btn.cvweb": "CV Web ↗",
    "btn.game": "Main Catur ↗",
    "btn.copy": "Salin", "btn.viewCert": "Lihat Sertifikat ↗",
    "profile.meta": "Kelas XRPL1 · No. Absen 07",
    "profile.chip": "Sidoarjo, ID • 1 Sertifikat",
    "badge.about": "Tentang Saya", "title.about": "Belajar RPL Sambil Berkarya",
    "desc.about": "Latar belakang, cara belajar, dan perjalanan singkat saya di dunia rekayasa perangkat lunak.",
    "about.head": "Profil & Cara Belajar",
    "about.bio1": "Saya siswa jurusan <strong>Rekayasa Perangkat Lunak (RPL)</strong> di <strong>Sidoarjo, Jawa Timur</strong>. Ketertarikan saya terfokus pada tiga hal: membangun tampilan website yang rapi, mempelajari logika pemrograman, dan mengolah konten visual seperti poster dan video.",
    "about.bio2": "Prinsip saya sederhana: belajar sedikit demi sedikit secara konsisten, lalu setiap materi langsung dipraktekkan menjadi karya nyata, bukan sekadar catatan teori.",
    "about.c1": "Terbuka untuk tugas proyek sekolah, latihan mandiri, dan kolaborasi antarteman.",
    "about.c2": "Berusaha membuat antarmuka yang rapi, responsif di HP, dan mudah dibaca.",
    "info.name": "Nama Lengkap", "info.status": "Status", "info.statusVal": "Siswa Rekayasa Perangkat Lunak",
    "info.class": "Kelas / Absen", "info.focus": "Konsentrasi", "info.city": "Domisili",
    "info.avail": "Ketersediaan", "info.availVal": "Terbuka untuk Belajar",
    "stat.proj": "Proyek Dibuat", "stat.tech": "Teknologi Dipelajari",
    "stat.cert": "Sertifikat Resmi", "stat.year": "Tahun Belajar",
    "badge.skills": "Keahlian & Tools", "title.skills": "Yang Sedang Saya Pelajari",
    "desc.skills": "Bahasa, alat kerja, dan keterampilan dasar yang saya latih lewat tugas dan proyek pribadi.",
    "skills.f4": "4 kompetensi", "skills.f2": "2 kompetensi", "skills.f3": "3 kompetensi",
    "tier.basic": "Dasar", "tier.beginner": "Pemula",
    "skills.resp": "Responsive Web & UI Dasar", "skills.logicTitle": "Programming & Logika",
    "skills.logic": "Logika Pemrograman", "skills.algo": "Algoritma Dasar",
    "skills.toolsTitle": "Tools & Editing", "skills.design": "Desain Visual & Editing",
    "badge.proj": "Karya & Portofolio", "title.proj": "Proyek Pilihan",
    "desc.proj": "Kumpulan karya dan hasil belajar yang pernah saya kerjakan, dari website pribadi sampai kursus bersertifikat.",
    "tab.all": "Semua", "tab.edu": "Edukasi", "tab.game": "Game",
    "proj3.title": "Game Catur Rilzz.Chees",
    "proj3.desc": "Permainan catur buatan sendiri dengan dua mode: lawan komputer pada tiga tingkat kesulitan, atau dua pemain di satu perangkat. Lengkap dengan riwayat langkah, daftar bidak tertangkap, sorotan langkah terakhir, dan tombol mulai ulang.",
    "proj1.title": "Website Portofolio Pribadi",
    "proj1.desc": "Website satu halaman bertema gelap dengan navigasi responsif di HP, section keahlian, proyek, dan sertifikat. Dibuat dengan HTML, CSS, dan JavaScript murni tanpa framework.",
    "proj2.desc": "Kursus dasar HTML yang membahas struktur dokumen, elemen, atribut, tautan, gambar, tabel, dan formulir. Sertifikat resmi dengan nomor CC-89R0R5CO, diterbitkan 27 November 2026.",
    "proj.empty": "Tidak ada proyek pada kategori ini.",
    "proj.reset": "Tampilkan Semua Proyek",
    "badge.edu": "Akademik", "title.edu": "Pendidikan & Kompetensi",
    "desc.edu": "Latar belakang pendidikan kejuruan dan mata pelajaran yang sedang ditempuh di jurusan RPL.",
    "edu.yr": "2025 — Sekarang",
    "edu.desc": "Menempuh pendidikan kejuruan RPL yang menekankan praktik: perancangan antarmuka pengguna, logika dasar pemrograman, pengelolaan aset digital, dan pengerjaan proyek berbasis tugas.",
    "edu.courses": "Mata Pelajaran & Kompetensi Utama:",
    "edu.chipUI": "Desain Antarmuka Dasar", "edu.achieve": "Pencapaian & Sorotan:",
    "edu.ach2": "Aktif mengerjakan latihan proyek website dan tugas praktik RPL.",
    "badge.cert": "Kredensial", "title.cert": "Sertifikasi & Pencapaian",
    "desc.cert": "Sertifikat kompetensi resmi dari platform pembelajaran online yang sudah saya selesaikan.",
    "cert.text": "Mempelajari dasar pembuatan halaman web dengan HTML: struktur dokumen, elemen, atribut, tautan, gambar, tabel, dan formulir.",
    "cert.verify": "Verifikasi ↗", "cert.detail": "Detail",
    "badge.contact": "Hubungi Saya", "title.contact": "Mari Terhubung & Berkolaborasi",
    "desc.contact": "Ada diskusi tugas, tawaran proyek kecil, atau ingin bertanya soal portofolio ini? Silakan kirim pesan.",
    "contact.infoHead": "Informasi Kontak",
    "contact.lead": "Saya terbuka untuk diskusi tugas sekolah, latihan bareng, dan pengembangan website sederhana.",
    "contact.emailLbl": "Alamat Email", "contact.locLbl": "Lokasi",
    "contact.addrLbl": "Alamat Lengkap", "contact.timeLbl": "Waktu Respon",
    "contact.socialLbl": "Profil Media Sosial:",
    "form.head": "Kirim Pesan Langsung",
    "form.lead": "Isi formulir di bawah; tombol Kirim akan membuka aplikasi email ke alamat tujuan, atau salin draf pesan secara manual.",
    "form.name": "Nama Lengkap", "form.email": "Alamat Email Pengirim",
    "form.subject": "Subjek Pesan", "form.message": "Pesan Anda",
    "form.send": "Kirim (Mailto)", "form.copy": "Salin Draf",
    "ph.name": "cth. Ahmad Ziyan Habibulloh", "ph.email": "cth. nama@email.com",
    "ph.subject": "cth. Diskusi Tugas / Kolaborasi Website", "ph.message": "Tuliskan pesan Anda di sini...",
    "footer.motto": "Terus belajar, terus berkarya, dan menjadikan setiap tugas sebagai karya nyata.",
    "footer.nav": "Navigasi", "footer.social": "Media Sosial",
    "footer.sub": "Kelas XRPL1 · No. Absen 07 · Rekayasa Perangkat Lunak · Sidoarjo",
    "bg.default": "Pola Default", "bg.particles": "Partikel Animasi",
    "bg.image": "Gambar (Upload)", "bg.video": "Video (Upload)",
    "bg.reset": "Hapus Latar Kustom",
    "cursor.default": "Kursor Animasi Bawaan",
    "cursor.image": "Gambar Kustom (Upload)",
    "cursor.size": "Ukuran",
    "cursor.reset": "Kembalikan Kursor Bawaan",
    "cursor.on": "Kursor animasi bawaan aktif",
    "cursor.customOn": "Gambar kustom dipakai sebagai kursor",
    "cursor.fail": "Gagal memproses gambar kursor; coba file lain",
    "theme.dark": "Tema gelap diaktifkan", "theme.light": "Tema terang diaktifkan",
    "color.blue": "Warna biru aktif", "color.red": "Warna merah aktif",
    "color.green": "Warna hijau aktif", "color.purple": "Warna ungu aktif",
    "color.rgb": "Mode RGB pelangi aktif",
    "anim.full": "Mode performa: semua animasi aktif",
    "anim.eco": "Mode hemat daya: animasi dinonaktifkan",
    "anim.ultra": "Mode Ultra Performa Pro Max: efek kualitas maksimal",
    "toast.emailCopied": "Email tersalin",
    "toast.draftCopied": "Draf pesan tersalin",
    "feedback.required": "Mohon lengkapi nama, subjek, dan pesan terlebih dahulu.",
    "feedback.emailMissing": "Email tujuan belum diatur. Salin draf di bawah, lalu kirim lewat email-mu sendiri.",
    "feedback.mailOpen": "Pembuat email terbuka. Pastikan pesan terkirim dari aplikasi email-mu.",
    "feedback.draftCopied": "Draf pesan disalin ke clipboard. Tempel di aplikasi email-mu.",
    "feedback.copyFail": "Gagal menyalin. Salin manual dari isi formulir.",
    "feedback.nameSubject": "Isi nama dan subjek dulu sebelum menyalin draf.",
    "roleWords": ["Siswa Rekayasa Perangkat Lunak", "Frontend Web Developer Pemula", "UI & Visual Design Enthusiast"]
  },
  en: {
    "meta.title": "Ahmad Ziyan Habibulloh — Software Engineering Portfolio",
    "nav.home": "Home", "nav.about": "About", "nav.skills": "Skills",
    "nav.projects": "Projects", "nav.education": "Education",
    "nav.certificates": "Certificates", "nav.contact": "Contact",
    "nav.game": "Chess Game",
    "hero.badge": "Open to Learning & Task Collaboration",
    "hero.desc": "Software Engineering (RPL) student in Sidoarjo, Class XRPL1 No. 07, interested in website development, interface design, and visual editing.",
    "hero.greeting": "Hello, It's Me",
    "btn.projects": "View Projects", "btn.contact": "Contact Me",
    "btn.cert": "View Certificates ↗", "btn.cv": "Download CV (PDF)", "btn.cvweb": "Web CV ↗",
    "btn.game": "Play Chess ↗",
    "btn.copy": "Copy", "btn.viewCert": "View Certificate ↗",
    "profile.meta": "Class XRPL1 · No. 07",
    "profile.chip": "Sidoarjo, ID • 1 Certificate",
    "badge.about": "About Me", "title.about": "Learning SE While Building",
    "desc.about": "My background, learning approach, and a short journey into software engineering.",
    "about.head": "Profile & Learning Approach",
    "about.bio1": "I am a <strong>Software Engineering (RPL)</strong> student in <strong>Sidoarjo, East Java</strong>. My focus is on three things: building tidy website interfaces, learning programming logic, and producing visual content such as posters and videos.",
    "about.bio2": "My principle is simple: learn little by little consistently, then turn every topic into a real project instead of only theory notes.",
    "about.c1": "Open to school project tasks, independent practice, and teamwork with friends.",
    "about.c2": "I aim for a tidy interface that is mobile-responsive and easy to read.",
    "info.name": "Full Name", "info.status": "Status", "info.statusVal": "Software Engineering Student",
    "info.class": "Class / No.", "info.focus": "Major", "info.city": "Residence",
    "info.avail": "Availability", "info.availVal": "Open to Learning",
    "stat.proj": "Projects Made", "stat.tech": "Technologies Learned",
    "stat.cert": "Official Certificates", "stat.year": "Years Learning",
    "badge.skills": "Skills & Tools", "title.skills": "What I Am Currently Learning",
    "desc.skills": "Languages, working tools, and basic skills I practice through tasks and personal projects.",
    "skills.f4": "4 competencies", "skills.f2": "2 competencies", "skills.f3": "3 competencies",
    "tier.basic": "Basic", "tier.beginner": "Beginner",
    "skills.resp": "Responsive Web & Basic UI", "skills.logicTitle": "Programming & Logic",
    "skills.logic": "Programming Logic", "skills.algo": "Basic Algorithms",
    "skills.toolsTitle": "Tools & Editing", "skills.design": "Visual Design & Editing",
    "badge.proj": "Works & Portfolio", "title.proj": "Featured Projects",
    "desc.proj": "A collection of works and learning results, from personal websites to certified courses.",
    "tab.all": "All", "tab.edu": "Learning", "tab.game": "Game",
    "proj3.title": "Rilzz.Chees Chess Game",
    "proj3.desc": "A self-built chess game with two modes: versus the computer on three difficulty levels, or two players on one device. Includes move history, captured-piece lists, last-move highlight, and a quick reset button.",
    "proj1.title": "Personal Portfolio Website",
    "proj1.desc": "A single-page dark-themed website with a mobile-responsive navigation, skills, projects, and certificate sections. Built with plain HTML, CSS, and JavaScript, no framework.",
    "proj2.desc": "A basic HTML course covering document structure, elements, attributes, links, images, tables, and forms. Official certificate No. CC-89R0R5CO, issued 27 November 2026.",
    "proj.empty": "No projects in this category.",
    "proj.reset": "Show All Projects",
    "badge.edu": "Education", "title.edu": "Education & Competencies",
    "desc.edu": "Vocational education background and the subjects currently studied in the SE major.",
    "edu.yr": "2025 — Present",
    "edu.desc": "Vocational SE education focused on practice: user interface design, basic programming logic, digital asset management, and task-based projects.",
    "edu.courses": "Main Subjects & Core Competencies:",
    "edu.chipUI": "Basic Interface Design", "edu.achieve": "Highlights & Achievements:",
    "edu.ach2": "Actively practicing website projects and SE practical tasks.",
    "badge.cert": "Credentials", "title.cert": "Certifications & Achievements",
    "desc.cert": "Official competency certificates from online learning platforms that I have completed.",
    "cert.text": "Learning the basics of building web pages with HTML: document structure, elements, attributes, links, images, tables, and forms.",
    "cert.verify": "Verify ↗", "cert.detail": "Details",
    "badge.contact": "Contact Me", "title.contact": "Let's Connect & Collaborate",
    "desc.contact": "Have a task discussion, a small project offer, or a question about this portfolio? Feel free to send a message.",
    "contact.infoHead": "Contact Information",
    "contact.lead": "I am open to school task discussions, practice sessions, and simple website development.",
    "contact.emailLbl": "Email Address", "contact.locLbl": "Location",
    "contact.addrLbl": "Full Address", "contact.timeLbl": "Response Time",
    "contact.socialLbl": "Social Profiles:",
    "form.head": "Send a Direct Message",
    "form.lead": "Fill the form below; the Send button opens an email app to the target address, or copy the draft manually.",
    "form.name": "Full Name", "form.email": "Sender Email Address",
    "form.subject": "Message Subject", "form.message": "Your Message",
    "form.send": "Send (Mailto)", "form.copy": "Copy Draft",
    "ph.name": "e.g. Ahmad Ziyan Habibulloh", "ph.email": "e.g. name@email.com",
    "ph.subject": "e.g. Task Discussion / Website Collaboration", "ph.message": "Write your message here...",
    "footer.motto": "Keep learning, keep creating, and turn every task into a real piece of work.",
    "footer.nav": "Navigation", "footer.social": "Social Media",
    "footer.sub": "Class XRPL1 · No. 07 · Software Engineering · Sidoarjo",
    "bg.default": "Default Pattern", "bg.particles": "Animated Particles",
    "bg.image": "Image (Upload)", "bg.video": "Video (Upload)",
    "bg.reset": "Remove Custom Background",
    "cursor.default": "Default Animated Cursor",
    "cursor.image": "Custom Image (Upload)",
    "cursor.size": "Size",
    "cursor.reset": "Reset to Default Cursor",
    "cursor.on": "Default animated cursor active",
    "cursor.customOn": "Custom image used as the cursor",
    "cursor.fail": "Failed to process the cursor image; try another file",
    "theme.dark": "Dark theme enabled", "theme.light": "Light theme enabled",
    "color.blue": "Blue palette active", "color.red": "Red palette active",
    "color.green": "Green palette active", "color.purple": "Purple palette active",
    "color.rgb": "Rainbow RGB mode active",
    "anim.full": "Performance mode: all animations on",
    "anim.eco": "Power-saving mode: animations minimized",
    "anim.ultra": "Ultra Performance Pro Max: maximum-quality effects",
    "toast.emailCopied": "Email copied",
    "toast.draftCopied": "Draft message copied",
    "feedback.required": "Please complete your name, subject, and message first.",
    "feedback.emailMissing": "Target email is not set. Copy the draft below and send from your own email app.",
    "feedback.mailOpen": "The email app opened. Make sure the message is sent from your email application.",
    "feedback.draftCopied": "Draft copied to clipboard. Paste it into your email app.",
    "feedback.copyFail": "Copy failed. Please copy the form content manually.",
    "feedback.nameSubject": "Fill in your name and subject before copying the draft.",
    "roleWords": ["Software Engineering Student", "Beginner Frontend Web Developer", "UI & Visual Design Enthusiast"]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- State tersimpan ---------- */
  const state = { lang: 'id', color: 'blue', anim: 'full' };
  try {
    state.lang = localStorage.getItem('portfolio-lang') || 'id';
    state.color = localStorage.getItem('portfolio-color') || 'blue';
    state.anim = localStorage.getItem('portfolio-anim') || 'full';
  } catch (e) {}
  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.id[key] || key;
  const eco = () => state.anim === 'eco';
  const ultra = () => state.anim === 'ultra';
  const refreshHooks = [];

  function applyAttributes() {
    document.documentElement.setAttribute('data-lang', state.lang);
    document.documentElement.setAttribute('data-color', state.color);
    document.documentElement.setAttribute('data-anim', state.anim);
  }
  applyAttributes();

  /* ---------- Toast notifikasi ---------- */
  const toastBox = document.getElementById('toast-container');
  function showToast(message) {
    if (!toastBox) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = message;
    toastBox.appendChild(item);
    requestAnimationFrame(() => item.classList.add('show'));
    setTimeout(() => {
      item.classList.remove('show');
      setTimeout(() => item.remove(), 350);
    }, 2600);
  }

  /* ---------- Bahasa ID / EN ---------- */
  const langBtn = document.getElementById('lang-toggle-btn');
  let rotatorTimer = null;
  function startRotator() {
    if (rotatorTimer) { clearTimeout(rotatorTimer); rotatorTimer = null; }
    const rotator = document.getElementById('role-rotator');
    if (!rotator) return;
    const words = t('roleWords');
    if (prefersReducedMotion || eco()) { rotator.textContent = words[0]; return; }
    let wi = 0, ci = 0, deleting = false;
    function tick() {
      const word = words[wi];
      ci += deleting ? -1 : 1;
      rotator.textContent = word.slice(0, ci);
      let delay = deleting ? 38 : 78;
      if (!deleting && ci === word.length) { deleting = true; delay = 1500; }
      else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 380; }
      rotatorTimer = setTimeout(tick, delay);
    }
    rotatorTimer = setTimeout(tick, 700);
  }
  function applyLang(announce) {
    document.documentElement.setAttribute('data-lang', state.lang);
    try { localStorage.setItem('portfolio-lang', state.lang); } catch (e) {}
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-bg]').forEach(el => { el.textContent = t(el.dataset.i18nBg); });
    document.querySelectorAll('[data-i18n-cursor]').forEach(el => { el.textContent = t(el.dataset.i18nCursor); });
    document.title = t('meta.title');
    const label = document.querySelector('.lang-label');
    if (label) label.textContent = state.lang.toUpperCase();
    startRotator();
    refreshHooks.forEach(fn => fn());
    if (announce) showToast(state.lang === 'en' ? 'English enabled' : 'Bahasa Indonesia aktif');
  }
  if (langBtn) langBtn.addEventListener('click', () => {
    state.lang = state.lang === 'id' ? 'en' : 'id';
    applyLang(true);
  });

  /* ---------- Palet warna: biru / merah / hijau / ungu / RGB ---------- */
  const COLORS = ['blue', 'red', 'green', 'purple', 'rgb'];
  const colorBtn = document.getElementById('color-toggle-btn');
  if (colorBtn) colorBtn.addEventListener('click', () => {
    const idx = COLORS.indexOf(state.color);
    state.color = COLORS[(idx + 1) % COLORS.length];
    document.documentElement.setAttribute('data-color', state.color);
    try { localStorage.setItem('portfolio-color', state.color); } catch (e) {}
    showToast(t('color.' + state.color));
  });

  /* ---------- Mode animasi: performa / hemat daya ---------- */
  const animBtn = document.getElementById('anim-toggle-btn');
  const ANIM_SEQ = ['eco', 'full', 'ultra'];
  if (animBtn) animBtn.addEventListener('click', () => {
    let idx = ANIM_SEQ.indexOf(state.anim);
    if (idx < 0) idx = 1;
    state.anim = ANIM_SEQ[(idx + 1) % ANIM_SEQ.length];
    document.documentElement.setAttribute('data-anim', state.anim);
    try { localStorage.setItem('portfolio-anim', state.anim); } catch (e) {}
    setupReveal();
    startRotator();
    applyBackground(currentPref, false);
    refreshHooks.forEach(fn => fn());
    showToast(t('anim.' + state.anim));
  });

  /* ---------- Tema gelap / terang ---------- */
  const themeBtn = document.getElementById('theme-toggle-btn');
  function applyTheme(theme, announce) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('portfolio-theme', theme); } catch (e) {}
    if (announce) showToast(theme === 'light' ? t('theme.light') : t('theme.dark'));
  }
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('portfolio-theme') || 'dark'; } catch (e) {}
  applyTheme(savedTheme, false);
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next, true);
  });

  /* ---------- Menu hamburger (HP) ---------- */
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  function closeMenu() {
    if (!hamburger || !navMenu) return;
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('open');
  }
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMenu));
  }

  /* ---------- Progres scroll, header, tombol ke atas ---------- */
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('header');
  const backToTop = document.getElementById('back-to-top');
  const topProgress = document.getElementById('to-top-progress');
  function updateScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = total > 0 ? Math.min(1, Math.max(0, scrollTop / total)) : 0;
    if (progressBar) progressBar.style.width = (ratio * 100) + '%';
    if (header) header.classList.toggle('scrolled', scrollTop > 24);
    if (backToTop) backToTop.classList.toggle('visible', scrollTop > 280);
    if (topProgress) topProgress.style.strokeDashoffset = (119.4 * (1 - ratio)).toFixed(1);
    spyNav();
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion || eco() ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Scroll-spy nav aktif ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const spySections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  function spyNav() {
    const pos = window.scrollY + 120;
    let currentId = '';
    spySections.forEach(sec => { if (sec.offsetTop <= pos) currentId = sec.id; });
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + currentId));
  }

  /* ---------- Kartu spotlight (efek cahaya mengikuti kursor) ---------- */
  if (!eco()) {
    document.querySelectorAll('.spotlight-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Reveal saat scroll + bar skill + counter ---------- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.count || '0', 10);
    const duration = 950;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function setupReveal() {
    const canAnimate = 'IntersectionObserver' in window && !prefersReducedMotion && !eco();
    if (canAnimate) {
      const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          entry.target.querySelectorAll('.bar-val').forEach(bar => {
            bar.style.width = (bar.dataset.width || 0) + '%';
          });
          entry.target.querySelectorAll('.stat-count').forEach(animateCounter);
          obs.unobserve(entry.target);
        });
      }, { threshold: .18 });
      document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
      const standaloneBars = document.querySelectorAll('.bar-val:not([data-reveal] .bar-val)');
      const barObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.style.width = (entry.target.dataset.width || 0) + '%'; obs.unobserve(entry.target); }
        });
      }, { threshold: .4 });
      standaloneBars.forEach(b => barObserver.observe(b));
    } else {
      document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('visible'));
      document.querySelectorAll('.bar-val').forEach(bar => { bar.style.width = (bar.dataset.width || 0) + '%'; });
      document.querySelectorAll('.stat-count').forEach(el => { el.textContent = el.dataset.count || '0'; });
    }
  }

  /* ---------- Filter proyek ---------- */
  const projTabs = document.querySelectorAll('#project-filter-tabs .filter-tab');
  const projCards = document.querySelectorAll('#projects-grid .project-item');
  const projCount = document.getElementById('project-count-label');
  const projEmpty = document.getElementById('projects-empty');
  const projReset = document.getElementById('reset-projects-btn');
  let currentProjFilter = 'all';
  function applyProjectFilter(filter) {
    currentProjFilter = filter;
    let visible = 0;
    projCards.forEach(card => {
      const cats = (card.dataset.category || '').split(' ');
      const show = filter === 'all' || cats.includes(filter);
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (projCount) {
      projCount.textContent = state.lang === 'en'
        ? `${visible} ${visible === 1 ? 'project' : 'projects'}`
        : `${visible} proyek`;
    }
    if (projEmpty) projEmpty.classList.toggle('hidden', visible > 0);
  }
  projTabs.forEach(tab => tab.addEventListener('click', () => {
    projTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    applyProjectFilter(tab.dataset.projFilter);
  }));
  if (projReset) projReset.addEventListener('click', () => {
    projTabs.forEach(t => t.classList.toggle('active', t.dataset.projFilter === 'all'));
    applyProjectFilter('all');
  });
  refreshHooks.push(() => applyProjectFilter(currentProjFilter));
  applyProjectFilter('all');

  /* ---------- Filter sertifikat ---------- */
  const certTabs = document.querySelectorAll('#cert-filter-tabs .filter-tab');
  const certCards = document.querySelectorAll('#cert-grid .cert-item');
  const certCount = document.getElementById('cert-count-label');
  let currentCertFilter = 'all';
  function applyCertFilter(filter) {
    currentCertFilter = filter;
    let visible = 0;
    certCards.forEach(card => {
      const show = filter === 'all' || card.dataset.issuer === filter;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (certCount) {
      certCount.textContent = state.lang === 'en'
        ? `${visible} ${visible === 1 ? 'certificate' : 'certificates'}`
        : `${visible} sertifikat`;
    }
  }
  certTabs.forEach(tab => tab.addEventListener('click', () => {
    certTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    applyCertFilter(tab.dataset.certFilter);
  }));
  refreshHooks.push(() => applyCertFilter(currentCertFilter));
  applyCertFilter('all');

  /* ---------- Lightbox gambar ---------- */
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close-btn');
  function openLightbox(src, caption) {
    if (!lightbox) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Pratinjau gambar';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }
  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      openLightbox(el.dataset.lightbox, el.dataset.caption);
    });
  });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- Form kontak ---------- */
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  function buildDraft() {
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const labels = state.lang === 'en'
      ? { name: 'Name', email: 'Email', subject: 'Subject' }
      : { name: 'Nama', email: 'Email', subject: 'Subjek' };
    const text = `${labels.name}: ${name}\n${labels.email}: ${email}\n${labels.subject}: ${subject}\n\n${message}`;
    return { name, email, subject, message, text };
  }
  function showFeedback(msg, ok = true) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.classList.remove('hidden');
    feedback.style.background = ok ? 'var(--status-surface)' : 'var(--accent-surface)';
  }
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const draft = buildDraft();
      if (!draft.name || !draft.subject || !draft.message) {
        showFeedback(t('feedback.required'), false);
        return;
      }
      if (!CONTACT_EMAIL) {
        showFeedback(t('feedback.emailMissing'));
        return;
      }
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.text)}`;
      window.location.href = mailto;
      showFeedback(t('feedback.mailOpen'));
    });
  }
  const copyBtn = document.getElementById('copy-message-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const draft = buildDraft();
      if (!draft.name || !draft.subject || !draft.message) {
        showFeedback(t('feedback.nameSubject'), false);
        return;
      }
      try {
        await navigator.clipboard.writeText(draft.text);
        showFeedback(t('feedback.draftCopied'));
        showToast(t('toast.draftCopied'));
      } catch (err) {
        showFeedback(t('feedback.copyFail'), false);
      }
    });
  }
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      if (!CONTACT_EMAIL) return;
      try { await navigator.clipboard.writeText(CONTACT_EMAIL); showToast(t('toast.emailCopied')); }
      catch (err) { showFeedback(t('feedback.copyFail'), false); }
    });
  }

  /* ---------- Latar belakang yang bisa diganti: pola / partikel / gambar / video ---------- */
  const bgLayer = document.getElementById('bg-media');
  const bgBtn = document.getElementById('bg-toggle-btn');
  const bgPop = document.getElementById('bg-popover');
  const bgImageInput = document.getElementById('bg-image-input');
  const bgVideoInput = document.getElementById('bg-video-input');
  let currentPref = { type: 'default' };
  let bgObjectURL = null;
  let particleJob = null;

  const bgDB = {
    open() {
      return new Promise((res, rej) => {
        const r = indexedDB.open('portfolio-bg', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
    },
    async get(k) {
      const db = await this.open();
      return new Promise((res, rej) => {
        const q = db.transaction('kv').objectStore('kv').get(k);
        q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
      });
    },
    async set(k, v) {
      const db = await this.open();
      return new Promise((res, rej) => {
        const tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(v, k);
        tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error);
      });
    },
    async del(k) {
      const db = await this.open();
      return new Promise((res, rej) => {
        const tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').delete(k);
        tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error);
      });
    }
  };

  function stopParticles() {
    if (particleJob) { particleJob.stop(); particleJob = null; }
    const c = document.getElementById('bg-canvas');
    if (c) c.remove();
  }
  function startParticles() {
    if (!bgLayer) return;
    const cv = document.createElement('canvas');
    cv.id = 'bg-canvas';
    bgLayer.prepend(cv);
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dots = [], raf = null;
    const accentColor = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#60a5fa';
    function resize() {
      const dpr = ultra() ? Math.min(window.devicePixelRatio || 1, 2) : Math.min(window.devicePixelRatio || 1, 1.5);
      w = cv.width = Math.floor(innerWidth * dpr);
      h = cv.height = Math.floor(innerHeight * dpr);
      cv.style.width = innerWidth + 'px';
      cv.style.height = innerHeight + 'px';
      const n = ultra() ? Math.min(130, Math.floor(innerWidth / 11)) : Math.min(70, Math.floor(innerWidth / 20));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .35 * dpr, vy: (Math.random() - .5) * .35 * dpr,
        r: (Math.random() * 1.5 + .8) * dpr
      }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      const col = accentColor();
      ctx.globalAlpha = .45;
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = col; ctx.fill();
      }
      ctx.globalAlpha = .14;
      ctx.strokeStyle = col; ctx.lineWidth = 1;
      const linkDist = 110 * (window.devicePixelRatio || 1);
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i], b = dots[j];
          if (Math.hypot(a.x - b.x, a.y - b.y) < linkDist) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    resize();
    if (eco() || prefersReducedMotion) { frame(); if (raf) { cancelAnimationFrame(raf); raf = null; } }
    else raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    particleJob = {
      stop() { if (raf) cancelAnimationFrame(raf); raf = null; window.removeEventListener('resize', resize); }
    };
  }

  function bgOverlay() {
    const d = document.createElement('div');
    d.className = 'bg-overlay';
    return d;
  }
  async function applyBackground(pref, announce = true) {
    if (!bgLayer) return;
    currentPref = pref;
    stopParticles();
    if (bgObjectURL) { URL.revokeObjectURL(bgObjectURL); bgObjectURL = null; }
    bgLayer.innerHTML = '';
    document.body.classList.toggle('has-media', pref.type === 'image' || pref.type === 'video');
    document.querySelectorAll('.bg-option[data-bg]').forEach(b =>
      b.classList.toggle('active', b.dataset.bg === pref.type));
    if (pref.type === 'particles') startParticles();
    else if (pref.type === 'image' && pref.data) {
      const img = document.createElement('img');
      img.src = pref.data; img.alt = '';
      bgLayer.append(img, bgOverlay());
    } else if (pref.type === 'video' && pref.blob) {
      bgObjectURL = URL.createObjectURL(pref.blob);
      const v = document.createElement('video');
      v.src = bgObjectURL; v.muted = true; v.loop = true;
      v.autoplay = true; v.playsInline = true;
      bgLayer.append(v, bgOverlay());
      if (!eco() && !prefersReducedMotion) v.play().catch(() => {});
    }
    if (announce) showToast(t('bg.' + pref.type));
  }
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const max = 1600;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.floor(img.width * scale);
        c.height = Math.floor(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', .82));
      };
      img.onerror = reject;
      img.src = url;
    });
  }

  if (bgBtn && bgPop) {
    bgBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = bgPop.classList.toggle('open');
      bgBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
      if (bgPop.classList.contains('open') && !bgPop.contains(e.target) && !bgBtn.contains(e.target)) {
        bgPop.classList.remove('open');
        bgBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.querySelectorAll('.bg-option[data-bg]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const kind = btn.dataset.bg;
        if (kind === 'image') { bgImageInput.click(); return; }
        if (kind === 'video') { bgVideoInput.click(); return; }
        if (kind === 'reset') {
          await bgDB.del('pref').catch(() => {});
          await applyBackground({ type: 'default' });
          bgPop.classList.remove('open');
          return;
        }
        const pref = { type: kind };
        await bgDB.set('pref', pref).catch(() => {});
        await applyBackground(pref);
        bgPop.classList.remove('open');
      });
    });
    if (bgImageInput) bgImageInput.addEventListener('change', async () => {
      const file = bgImageInput.files[0];
      if (!file) return;
      try {
        const data = await compressImage(file);
        const pref = { type: 'image', data };
        await bgDB.set('pref', pref);
        await applyBackground(pref);
        bgPop.classList.remove('open');
      } catch (err) { showToast('Gagal memproses gambar latar'); }
      bgImageInput.value = '';
    });
    if (bgVideoInput) bgVideoInput.addEventListener('change', async () => {
      const file = bgVideoInput.files[0];
      if (!file) return;
      if (file.size > 25 * 1024 * 1024) {
        showToast('Video terlalu besar (maks. ±25 MB)');
        bgVideoInput.value = '';
        return;
      }
      const pref = { type: 'video', blob: file };
      await bgDB.set('pref', pref).catch(() => {});
      await applyBackground(pref);
      bgPop.classList.remove('open');
      bgVideoInput.value = '';
    });
  }
  (async function initBackground() {
    let saved = null;
    try { saved = await bgDB.get('pref'); } catch (e) {}
    await applyBackground(saved || { type: 'default' }, false);
  })();

  /* ---------- Kursor kustom animasi: dot + ring + jejak, bisa diganti gambar sendiri ---------- */
  const cursorFine = window.matchMedia('(pointer: fine)').matches;
  const cursorKit = document.getElementById('cursor-kit');
  const ckRing = document.getElementById('ck-ring');
  const ckDot = document.getElementById('ck-dot');
  const ckImage = document.getElementById('ck-image');
  const cursorBtn = document.getElementById('cursor-toggle-btn');
  const cursorPop = document.getElementById('cursor-popover');
  const cursorImageInput = document.getElementById('cursor-image-input');
  const cursorSizeRange = document.getElementById('cursor-size-range');
  const cursorSizeVal = document.getElementById('cursor-size-val');

  let cursorPref = { type: 'default', data: null, size: 40 };
  let cursorActive = false;
  let cursorVisible = false;
  let mx = innerWidth / 2, my = innerHeight / 2;
  let dx = mx, dy = my, rx = mx, ry = my;
  let lastTrailX = 0, lastTrailY = 0;

  const cursorDB = {
    open() {
      return new Promise((res, rej) => {
        const r = indexedDB.open('portfolio-cursor', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
    },
    async get(k) {
      const db = await this.open();
      return new Promise((res, rej) => {
        const q = db.transaction('kv').objectStore('kv').get(k);
        q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
      });
    },
    async set(k, v) {
      const db = await this.open();
      return new Promise((res, rej) => {
        const tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(v, k);
        tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error);
      });
    },
    async del(k) {
      const db = await this.open();
      return new Promise((res, rej) => {
        const tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').delete(k);
        tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error);
      });
    }
  };

  function shrinkCursorImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const max = 128;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.floor(img.width * scale));
        c.height = Math.max(1, Math.floor(img.height * scale));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/png'));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image load failed')); };
      img.src = url;
    });
  }

  function syncCursorSizeLabel() {
    if (cursorSizeVal) cursorSizeVal.textContent = cursorPref.size + 'px';
    if (cursorSizeRange) cursorSizeRange.value = String(cursorPref.size);
  }

  function applyCursorPref(announce = true) {
    if (!cursorKit) return;
    const isImage = cursorPref.type === 'image' && cursorPref.data;
    cursorKit.classList.toggle('has-image', !!isImage);
    if (isImage) {
      ckImage.src = cursorPref.data;
      ckImage.style.width = cursorPref.size + 'px';
    } else {
      ckImage.removeAttribute('src');
    }
    document.querySelectorAll('.cursor-option[data-cursor]').forEach(b => {
      b.classList.toggle('active', b.dataset.cursor === (isImage ? 'image' : 'default'));
    });
    syncCursorSizeLabel();
    if (announce) showToast(isImage ? t('cursor.customOn') : t('cursor.on'));
  }

  function syncCursorRuntime() {
    cursorActive = cursorFine && !prefersReducedMotion && !eco();
    document.body.classList.toggle('custom-cursor-on', cursorActive);
    if (!cursorActive && cursorKit) cursorKit.classList.remove('kit-hover', 'is-down');
  }
  refreshHooks.push(syncCursorRuntime);

  function spawnTrail(x, y) {
    if (!cursorKit || eco() || prefersReducedMotion) return;
    const particles = cursorKit.querySelectorAll('.ck-trail');
    if (particles.length >= (ultra() ? 26 : 14)) return;
    const p = document.createElement('span');
    p.className = 'ck-trail';
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    cursorKit.appendChild(p);
    p.addEventListener('animationend', () => p.remove());
  }

  function cursorLoop() {
    if (cursorActive) {
      const easeDot = ultra() ? .4 : .32;
      const easeRing = ultra() ? .18 : .12;
      dx += (mx - dx) * easeDot; dy += (my - dy) * easeDot;
      rx += (mx - rx) * easeRing; ry += (my - ry) * easeRing;
      if (ckDot) ckDot.style.transform = `translate(${dx}px, ${dy}px)`;
      if (ckRing) ckRing.style.transform = `translate(${rx}px, ${ry}px)`;
      if (ckImage) ckImage.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      cursorKit.style.opacity = cursorVisible ? '1' : '0';
    }
    requestAnimationFrame(cursorLoop);
  }

  const HOVER_SEL = 'a, button, .filter-tab, .skill-row, .cert-btn-hint, .social-icon, .channel-val, .focus-pill, input, textarea, select, [data-lightbox], .project-item, .cert-item';
  if (cursorKit && cursorFine) {
    syncCursorRuntime();
    window.addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY; cursorVisible = true;
      if (!cursorActive) return;
      const dist = Math.hypot(mx - lastTrailX, my - lastTrailY);
      if (dist > 16) { spawnTrail(mx, my); lastTrailX = mx; lastTrailY = my; }
    }, { passive: true });
    document.addEventListener('pointerover', e => {
      if (cursorActive && e.target.closest && e.target.closest(HOVER_SEL)) cursorKit.classList.add('kit-hover');
    });
    document.addEventListener('pointerout', e => {
      if (cursorActive && e.target.closest && e.target.closest(HOVER_SEL)) cursorKit.classList.remove('kit-hover');
    });
    document.addEventListener('pointerdown', () => { if (cursorActive) cursorKit.classList.add('is-down'); });
    document.addEventListener('pointerup', () => { if (cursorActive) cursorKit.classList.remove('is-down'); });
    document.addEventListener('pointerleave', () => { cursorVisible = false; });
    document.addEventListener('mouseleave', () => { cursorVisible = false; });
    requestAnimationFrame(cursorLoop);
  } else if (cursorKit) {
    cursorKit.remove();
  }

  if (cursorBtn && cursorPop) {
    cursorBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = cursorPop.classList.toggle('open');
      cursorBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
      if (cursorPop.classList.contains('open') && !cursorPop.contains(e.target) && !cursorBtn.contains(e.target)) {
        cursorPop.classList.remove('open');
        cursorBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.querySelectorAll('.cursor-option[data-cursor]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const kind = btn.dataset.cursor;
        if (kind === 'image') { cursorImageInput.click(); return; }
        if (kind === 'reset') {
          await cursorDB.del('pref').catch(() => {});
          cursorPref = { type: 'default', data: null, size: cursorPref.size || 40 };
          await cursorDB.set('pref', cursorPref).catch(() => {});
          applyCursorPref(true);
          cursorPop.classList.remove('open');
          return;
        }
        cursorPref = { type: 'default', data: null, size: cursorPref.size || 40 };
        await cursorDB.set('pref', cursorPref).catch(() => {});
        applyCursorPref(true);
        cursorPop.classList.remove('open');
      });
    });
    if (cursorImageInput) cursorImageInput.addEventListener('change', async () => {
      const file = cursorImageInput.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) { showToast(t('cursor.fail')); cursorImageInput.value = ''; return; }
      try {
        const data = await shrinkCursorImage(file);
        cursorPref = { type: 'image', data, size: cursorPref.size || 40 };
        await cursorDB.set('pref', cursorPref).catch(() => {});
        applyCursorPref(true);
        cursorPop.classList.remove('open');
      } catch (err) { showToast(t('cursor.fail')); }
      cursorImageInput.value = '';
    });
    if (cursorSizeRange) cursorSizeRange.addEventListener('input', () => {
      cursorPref.size = parseInt(cursorSizeRange.value, 10) || 40;
      syncCursorSizeLabel();
      if (cursorPref.type === 'image') ckImage.style.width = cursorPref.size + 'px';
      cursorDB.set('pref', cursorPref).catch(() => {});
    });
  }

  (async function initCursor() {
    let saved = null;
    try { saved = await cursorDB.get('pref'); } catch (e) {}
    if (saved && saved.type) {
      cursorPref = { type: saved.type, data: saved.data || null, size: saved.size || 40 };
    }
    applyCursorPref(false);
    syncCursorRuntime();
  })();

  /* ---------- Tahun footer ---------- */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Meter FPS aktual ---------- */
  const fpsEl = document.getElementById('fps-meter');
  if (fpsEl) {
    let frames = 0, last = performance.now();
    const fpsTick = (now) => {
      frames++;
      const delta = now - last;
      if (delta >= 1000) {
        fpsEl.textContent = Math.round(frames * 1000 / delta) + ' FPS';
        frames = 0; last = now;
      }
      requestAnimationFrame(fpsTick);
    };
    requestAnimationFrame(fpsTick);
  }

  /* ---------- Animasi loading pembuka ---------- */
  const loader = document.getElementById('loader');
  if (loader) {
    let seenLoader = false;
    try { seenLoader = sessionStorage.getItem('loaderSeen') === '1'; } catch (e) {}
    if (seenLoader) {
      loader.remove();
    } else {
      try { sessionStorage.setItem('loaderSeen', '1'); } catch (e) {}
      let done = false;
      const finishLoader = () => {
        if (done) return; done = true;
        loader.classList.add('done');
        setTimeout(() => loader.remove(), 600);
      };
      const minWait = new Promise(r => setTimeout(r, prefersReducedMotion || eco() ? 250 : 1500));
      const loadWait = new Promise(r => {
        if (document.readyState === 'complete') r();
        else window.addEventListener('load', r);
      });
      Promise.all([minWait, loadWait]).then(finishLoader);
    }
  }

  /* ---------- Cahaya kursor mengikuti mouse ---------- */
  const glow = document.querySelector('.cursor-glow');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (glow && finePointer && !prefersReducedMotion) {
    let mx = innerWidth / 2, my = innerHeight / 2, gx = mx, gy = my, on = false;
    window.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; on = true; }, { passive: true });
    (function glowLoop() {
      if (!eco()) {
        const ease = ultra() ? .18 : .12;
        gx += (mx - gx) * ease; gy += (my - gy) * ease;
        const half = (glow.offsetWidth || 260) / 2;
        glow.style.transform = `translate(${gx - half}px, ${gy - half}px)`;
        glow.style.opacity = on ? (ultra() ? '.9' : '.75') : '0';
      } else {
        glow.style.opacity = '0';
      }
      requestAnimationFrame(glowLoop);
    })();
  } else if (glow) {
    glow.remove();
  }

  /* ---------- Tilt 3D foto profil ---------- */
  const stage = document.getElementById('profile-stage');
  if (stage && finePointer && !prefersReducedMotion) {
    stage.addEventListener('pointermove', e => {
      if (eco()) return;
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5;
      const py = (e.clientY - r.top) / r.height - .5;
      stage.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`;
    });
    stage.addEventListener('pointerleave', () => { stage.style.transform = ''; });
  }

  /* ---------- Inisialisasi ---------- */
  applyLang(false);
  setupReveal();
  updateScroll();
});
