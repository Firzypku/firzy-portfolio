(() => {
  'use strict';

  // -----------------------------------------
  // 1. Desktop Cursor Glow
  // -----------------------------------------
  const cursorGlow = document.querySelector('.cursor-glow');
  if (cursorGlow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });
  }

  // -----------------------------------------
  // 2. Mobile Menu Drawer
  // -----------------------------------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  // -----------------------------------------
  // 3. Scroll Reveal & Animated Counters
  // -----------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const duration = 1100;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target);
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = target;
          }
        };
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  // -----------------------------------------
  // 4. Capabilities Interactive Switcher
  // -----------------------------------------
  const capData = {
    en: {
      pm: {
        badge: 'PRODUCT MANAGEMENT',
        title: 'Roadmap, User Value & Go-To-Market',
        desc: 'Defining product scope, prioritizing features, validating market fit, and aligning business goals with user experience — proven through ILM.NAFA, StrukKu, and Business Case & Plan podiums.',
        bullets: [
          'Product planning, MVP scoping & iterative release cycles',
          'Customer engagement & digital marketing analytics',
          'Cross-functional alignment across design, tech & operations'
        ]
      },
      pd: {
        badge: 'PRODUCT DEVELOPMENT',
        title: 'From Prototype to Shipped Progressive Web Apps',
        desc: 'Hands-on builder who translates user problems into working interfaces using React, Tailwind CSS, Progressive Web App architecture, and rapid AI-assisted prototyping.',
        bullets: [
          'Built ILM.NAFA & StrukKu PWAs from wireframe to live use',
          'Google Canvas Sprint Instructor (30-min no-code app sprints)',
          'Strong UI/UX sensibility backed by national design awards'
        ]
      },
      pjm: {
        badge: 'PROJECT MANAGEMENT',
        title: 'End-to-End Execution & Operational Delivery',
        desc: 'Leading timelines, stakeholders, and live operations with zero-drop accountability — from 13-month commercial live streaming at Mall SKA to campus-wide tech workshops.',
        bullets: [
          '13-month live-streaming service & broadcast system at Mall SKA',
          'Vice President of DigiScholar & Lab Assistant at Telkom Univ.',
          'Digital ventures & esports tournament operations since 2020'
        ]
      },
      jury: {
        badge: 'ESSAY JURY & RESEARCH',
        title: 'Rubric-Driven Judging & 13 Research Publications',
        desc: 'Trusted competition judge, workshop speaker, and published researcher with 9 essay & writing victories in 2026 and EF SET C2 (73/100) English proficiency.',
        bullets: [
          'Essay, Karya Tulis Ilmiah (KTI), Business Plan & Poster Judging',
          '13 publications (VOSviewer bibliometrics, Python sentiment, PRISMA)',
          'Speaker at HMTI UPN Veteran Jatim & Research Workshops'
        ]
      }
    },
    id: {
      pm: {
        badge: 'PRODUCT MANAGEMENT',
        title: 'Roadmap, Nilai Pengguna & Strategi Go-To-Market',
        desc: 'Menentukan cakupan produk, memprioritaskan fitur, memvalidasi kebutuhan pasar, dan menyelaraskan tujuan bisnis dengan UX — terbukti lewat ILM.NAFA, StrukKu, dan podium Business Case & Plan.',
        bullets: [
          'Perencanaan produk, scoping MVP & siklus rilis iteratif',
          'Analitik keterlibatan pelanggan & pemasaran digital',
          'Kolaborasi lintas fungsi antara desain, teknologi & operasional'
        ]
      },
      pd: {
        badge: 'PRODUCT DEVELOPMENT',
        title: 'Dari Prototipe hingga Progressive Web App Siap Pakai',
        desc: 'Builder yang menerjemahkan masalah pengguna menjadi antarmuka nyata dengan React, Tailwind CSS, arsitektur PWA, dan rapid prototyping berbasis AI.',
        bullets: [
          'Membangun PWA ILM.NAFA & StrukKu dari prototipe ke versi pakai',
          'Instruktur Google Canvas Sprint (bangun aplikasi 30 menit)',
          'Kepekaan UI/UX kuat dengan rekam jejak juara desain nasional'
        ]
      },
      pjm: {
        badge: 'PROJECT MANAGEMENT',
        title: 'Eksekusi End-to-End & Manajemen Operasional',
        desc: 'Memimpin timeline, pemangku kepentingan, dan operasional lapangan — mulai dari layanan live streaming 13 bulan di Mall SKA hingga lokakarya teknologi kampus.',
        bullets: [
          'Sistem & operasional live streaming 13 bulan di Mall SKA Pekanbaru',
          'Wakil Ketua DigiScholar & Asisten Lab Bisnis Digital Tel-U Surabaya',
          'Menjalankan usaha digital & turnamen esports sejak 2020'
        ]
      },
      jury: {
        badge: 'JURI ESAI & RISET',
        title: 'Penilaian Berbasis Rubrik & 13 Publikasi Riset',
        desc: 'Dipercaya sebagai juri kompetisi, pemateri lokakarya, dan peneliti dengan 9 kemenangan esai/karya tulis pada 2026 serta kemampuan Inggris C2 (EF SET 73/100).',
        bullets: [
          'Penjurian Esai, KTI, Business Plan & Poster Digital',
          '13 publikasi nasional/internasional (VOSviewer, Python, PRISMA)',
          'Pemateri Study Club Esai HMTI UPN Veteran Jatim & Mentor Riset'
        ]
      }
    }
  };

  let currentLang = 'en';
  let activeCap = 'pm';

  const capItems = document.querySelectorAll('.cap-item');
  const capBadge = document.getElementById('capPreviewBadge');
  const capTitle = document.getElementById('capPreviewTitle');
  const capDesc = document.getElementById('capPreviewDesc');
  const capBullets = document.getElementById('capPreviewBullets');
  const capImg = document.getElementById('capPreviewImg');

  const capImages = {
    pm: 'assets/gallery/ilmnafa_preview.jpg',
    pd: 'assets/gallery/resoaap_ui.jpg',
    pjm: 'assets/gallery/canvas_sprint.jpg',
    jury: 'assets/gallery/exp/poster_judge.jpg'
  };

  function renderCapability(key) {
    activeCap = key;
    const item = capData[currentLang][key];
    if (!item) return;
    if (capImg && capImages[key]) {
      capImg.src = capImages[key];
    }
    capBadge.textContent = item.badge;
    capTitle.textContent = item.title;
    capDesc.textContent = item.desc;
    capBullets.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join('');
  }

  capItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      capItems.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderCapability(btn.dataset.cap);
    });
  });

  // -----------------------------------------
  // 5. Project Filter Pills
  // -----------------------------------------
  const filterBtns = document.querySelectorAll('#projectFilters .filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // -----------------------------------------
  // 6. Hub Tabs (Jury, Awards, Publications) & Award Filter
  // -----------------------------------------
  const hubTabs = document.querySelectorAll('.hub-tab');
  const hubPanels = document.querySelectorAll('.hub-panel');

  hubTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      hubTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      hubPanels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const targetPanel = document.getElementById(`tab-${tab.dataset.tab}`);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  const awBtns = document.querySelectorAll('.award-filter-btn');
  const awItems = document.querySelectorAll('.award-item');
  awBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      awBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const aw = btn.dataset.aw;
      awItems.forEach((item) => {
        if (aw === 'all' || item.dataset.awCat === aw) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // -----------------------------------------
  // 7. Contact Purpose Pre-fill & Inquiry Form
  // -----------------------------------------
  const purposeSelect = document.getElementById('purposeSelect');
  document.querySelectorAll('[data-purpose]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (purposeSelect && trigger.dataset.purpose) {
        purposeSelect.value = trigger.dataset.purpose;
      }
    });
  });

  const inquiryForm = document.getElementById('inquiryForm');
  const copyInquiryBtn = document.getElementById('copyInquiryBtn');
  const formToast = document.getElementById('formToast');

  function buildMessageText() {
    const purpose = purposeSelect.value;
    const name = document.getElementById('senderName').value.trim() || 'Organizer / Recruiter';
    const email = document.getElementById('senderEmail').value.trim() || '-';
    const details = document.getElementById('eventDetails').value.trim() || '-';
    return {
      subject: `[${purpose}] Invitation / Inquiry from ${name}`,
      body: `Hi Muhammad Firzy Islami Fathi,\n\nPurpose: ${purpose}\nFrom: ${name}\nReply Email: ${email}\n\nDetails:\n${details}\n\nBest regards,\n${name}`
    };
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildMessageText();
      const mailtoUrl = `mailto:pkufirzy@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      formToast.textContent = currentLang === 'id'
        ? 'Membuka aplikasi email Anda dengan pesan yang sudah terisi!'
        : 'Opening your email app with your pre-filled inquiry!';
    });
  }

  if (copyInquiryBtn) {
    copyInquiryBtn.addEventListener('click', async () => {
      const { subject, body } = buildMessageText();
      try {
        await navigator.clipboard.writeText(`${subject}\n\n${body}`);
        formToast.textContent = currentLang === 'id'
          ? 'Pesan disalin! Anda bisa langsung tempel ke Email atau LinkedIn.'
          : 'Inquiry copied to clipboard! Paste it into Email or LinkedIn.';
      } catch {
        formToast.textContent = 'pkufirzy@gmail.com';
      }
    });
  }

  // -----------------------------------------
  // 8. Bilingual EN / ID Toggle
  // -----------------------------------------
  const i18n = {
    en: {
      'nav.about': 'About',
      'nav.capabilities': 'Capabilities',
      'nav.projects': 'Products',
      'nav.jury': 'Jury & Awards',
      'nav.research': 'Research',
      'nav.contact': 'Invite / Hire',
      'hero.eyebrow': 'Open for PM / Project Management Internships & Essay Jury Invitations',
      'hero.title1': 'Building Digital Products',
      'hero.title2': 'Through Strategic Execution',
      'hero.desc': 'I’m <strong>Muhammad Firzy Islami Fathi</strong> — Digital Business Outstanding Student (2025) & Google Student Ambassador Indonesia. I turn ideas into working PWAs, lead cross-functional teams, and judge national essay competitions.',
      'hero.downloadCv': 'Download ATS CV (PDF)',
      'hero.ctaJury': 'Invite as Essay Jury',
      'hero.ctaHire': 'Hire for PM / PD',
      'hero.proofSub': 'Incl. 9 Essay & Writing Wins (2026)',
      'stats.awards': "National & Int'l Awards",
      'stats.pubs': 'Research Publications',
      'stats.essays': 'Essay & Writing Wins (2026)',
      'stats.years': 'Digital Business & Execution',
      'about.title1': 'Turning Ideas Into',
      'about.title2': 'Scalable Products',
      'about.lead': 'I bridge product vision, hands-on engineering, and structured project execution. From building React/Tailwind PWAs from prototype to launch, to leading Google Canvas Sprint workshops and judging national competitions — I ship outcomes, not just slides.',
      'about.card1Title': 'End-to-End Product & Project Ownership',
      'about.card1Desc': 'Experienced in taking products from problem discovery and rapid prototyping to live deployment (ILM.NAFA & StrukKu), managing 13-month commercial live-streaming operations at Mall SKA Pekanbaru, and running digital ventures since 2020.',
      'about.banner': 'PRODUCT DEVELOPMENT & PROJECT MANAGEMENT LEAD',
      'about.sideEyebrow': 'Research-Backed Decisions',
      'about.sideTitle': 'Data, AI & Analytical Rigor',
      'about.sideDesc': '13 national & international publications using Python sentiment analysis, VOSviewer bibliometrics, and PRISMA systematic reviews. I validate product hypotheses with real evidence.',
      'cap.tag': 'WHAT I DO',
      'cap.titlePre': 'Core',
      'cap.titleHighlight': 'Capabilities',
      'cap.subtitle': 'Combining product strategy, rapid prototyping, project delivery, and academic-grade evaluation for teams and competition committees.',
      'cap.item1': 'Product Management & Strategy',
      'cap.item2': 'Product Development & Prototyping',
      'cap.item3': 'Project & Operations Management',
      'cap.item4': 'Essay Jury, Speaking & Research',
      'cap.seeWork': 'See shipped products & workshops',
      'cap.limeSmall': 'Looking for an Essay Judge or PM Intern?',
      'cap.limeStrong': 'Let’s collaborate now',
      'proj.titlePre': 'Products &',
      'proj.titleHighlight': 'Projects',
      'proj.sub': 'Shipped digital products, workshops, and commercial operations led from concept to execution.',
      'filter.all': 'All',
      'filter.product': 'Product Dev',
      'filter.project': 'Project Mgmt',
      'filter.leadership': 'Leadership',
      'proj.ilmnafa': 'Designed and built a Progressive Web App from prototype to usable production release using React and Tailwind CSS, focusing on clean UX and rapid iteration.',
      'proj.strukku': 'Architected and shipped a digital receipt & utility Progressive Web App from initial concept and wireframes to a live, usable React + Tailwind CSS application.',
      'proj.canvas': 'Initiated, organized, and led a hands-on 30-minute no-code app-building sprint utilizing Google Drive, Gemini Canvas, and NotebookLM.',
      'proj.google': 'Selected as Google Student Ambassador Indonesia and 1 of 6 chosen Social Media Talents for Google Indonesia, driving campus tech adoption and AI literacy.',
      'proj.mallska': 'Built and operated a commercial live-streaming service for 13 months — owning broadcast systems, visual layouts, and real-time audience engagement.',
      'proj.ventures': 'Running Firzypku Store & Design (since 2020), Fire Creative Labs (2024), Sewa Drone Bangkinang (2025), and organized PUBG Mobile Online Tournament (2023).',
      'org.title': 'Leadership, Google & Campus Roles',
      'gallery.title': 'Visual Highlights & Field Documentation',
      'gallery.sub': 'Key milestones across Google Indonesia, campus leadership, product builds, aerial media, and competition judging.',
      'jury.kicker': 'VERIFIED TRACK RECORD',
      'jury.titlePre': 'Jury, Awards &',
      'jury.titleHighlight': 'Research',
      'jury.cta': 'Book Me as Essay Judge',
      'tab.jury': 'Jury & Speaking (7)',
      'tab.awards': 'Awards & Wins (33+)',
      'tab.pubs': 'Publications (13)',
      'jury.calloutTitle': 'Available as Essay, Karya Tulis Ilmiah (KTI), Business Plan & Poster Judge',
      'jury.calloutDesc': 'With 9 essay & writing victories in 2026 (including score 94.5 & multiple 1st Place national/international wins), 13 research publications, and Vice Presidency at DigiScholar, I provide fair, rubric-driven, constructive evaluations for student & national competitions.',
      'jury.calloutBtn': 'Send Jury Invitation →',
      'awards.summary': '33+ Total Awards • 9 Essay & Writing Wins in 2026',
      'contact.kicker': 'GET IN TOUCH TODAY',
      'contact.title': 'Invite as Essay Jury or Hire for Product & Project Roles',
      'contact.desc': 'Looking for an experienced Essay / KTI / Business Plan judge, a workshop speaker, or a driven Product Management / Project Management intern? Send your inquiry directly below.',
      'form.purpose': 'Purpose',
      'form.name': 'Your Name / Organization',
      'form.email': 'Your Email',
      'form.details': 'Event / Role Details & Timeline',
      'form.submit': 'Send via Email App ↗',
      'form.copy': 'Copy Message',
      'footer.bio': 'Digital Business Outstanding Student (2025) • Product Builder • Project Lead • Google Student Ambassador • Essay Competition Judge.'
    },
    id: {
      'nav.about': 'Tentang',
      'nav.capabilities': 'Keahlian',
      'nav.projects': 'Produk',
      'nav.jury': 'Juri & Prestasi',
      'nav.research': 'Riset',
      'nav.contact': 'Undang / Rekrut',
      'hero.eyebrow': 'Terbuka untuk Magang Product / Project Management & Undangan Juri Esai',
      'hero.title1': 'Membangun Produk Digital',
      'hero.title2': 'Dengan Eksekusi Terstruktur',
      'hero.desc': 'Saya <strong>Muhammad Firzy Islami Fathi</strong> — Mahasiswa Berprestasi Bisnis Digital (2025) & Google Student Ambassador Indonesia. Saya merancang PWA siap pakai, memimpin proyek lintas tim, dan menjadi juri kompetisi esai nasional.',
      'hero.downloadCv': 'Unduh CV ATS (PDF)',
      'hero.ctaJury': 'Undang Jadi Juri Esai',
      'hero.ctaHire': 'Rekrut Magang PM / PD',
      'hero.proofSub': 'Termasuk 9 Kemenangan Esai (2026)',
      'stats.awards': 'Penghargaan Nasional & Int\'l',
      'stats.pubs': 'Publikasi Riset',
      'stats.essays': 'Menang Esai & KTI (2026)',
      'stats.years': 'Bisnis Digital & Eksekusi',
      'about.title1': 'Mengubah Ide Menjadi',
      'about.title2': 'Produk Nyata',
      'about.lead': 'Saya menjembatani visi produk, pengembangan teknis, dan eksekusi proyek yang rapi. Mulai dari membangun PWA React/Tailwind dari prototipe hingga rilis, memimpin Google Canvas Sprint, hingga menjadi juri lomba nasional — saya fokus pada hasil nyata.',
      'about.card1Title': 'Kepemilikan Produk & Proyek End-to-End',
      'about.card1Desc': 'Berpengalaman membawa produk dari penemuan masalah dan prototipe ke rilis siap pakai (ILM.NAFA & StrukKu), mengelola layanan live streaming komersial 13 bulan di Mall SKA Pekanbaru, serta menjalankan usaha digital sejak 2020.',
      'about.banner': 'PRODUCT DEVELOPMENT & PROJECT MANAGEMENT LEAD',
      'about.sideEyebrow': 'Keputusan Berbasis Riset',
      'about.sideTitle': 'Data, AI & Ketajaman Analitis',
      'about.sideDesc': '13 publikasi nasional & internasional menggunakan analisis sentimen Python, bibliometrik VOSviewer, dan systematic review PRISMA. Setiap hipotesis produk divalidasi dengan bukti.',
      'cap.tag': 'FOKUS UTAMA',
      'cap.titlePre': 'Keahlian',
      'cap.titleHighlight': 'Inti',
      'cap.subtitle': 'Menggabungkan strategi produk, prototyping cepat, eksekusi proyek, dan penilaian berbasis rubrik untuk perusahaan maupun panitia lomba.',
      'cap.item1': 'Product Management & Strategi',
      'cap.item2': 'Product Development & Prototyping',
      'cap.item3': 'Project & Operations Management',
      'cap.item4': 'Juri Esai, Pemateri & Riset',
      'cap.seeWork': 'Lihat produk & lokakarya',
      'cap.limeSmall': 'Butuh Juri Esai atau Magang PM?',
      'cap.limeStrong': 'Mari berkolaborasi sekarang',
      'proj.titlePre': 'Produk &',
      'proj.titleHighlight': 'Proyek',
      'proj.sub': 'Produk digital, lokakarya, dan operasional bisnis yang dipimpin dari konsep hingga pelaksanaan.',
      'filter.all': 'Semua',
      'filter.product': 'Product Dev',
      'filter.project': 'Project Mgmt',
      'filter.leadership': 'Kepemimpinan',
      'proj.ilmnafa': 'Merancang dan membangun Progressive Web App dari prototipe hingga versi siap pakai menggunakan React dan Tailwind CSS dengan fokus pada UX yang bersih.',
      'proj.strukku': 'Merancang arsitektur dan merilis PWA utilitas digital dari konsep awal dan wireframe hingga aplikasi React + Tailwind CSS yang dapat digunakan.',
      'proj.canvas': 'Menggagas, mengorganisasi, dan memandu lokakarya membangun aplikasi tanpa kode dalam 30 menit menggunakan Google Drive, Gemini Canvas, dan NotebookLM.',
      'proj.google': 'Terpilih sebagai Google Student Ambassador Indonesia dan 1 dari 6 Social Media Talent pilihan Google Indonesia untuk mendorong adopsi teknologi & AI.',
      'proj.mallska': 'Membangun dan menjalankan layanan siaran langsung komersial selama 13 bulan: sistem siaran, tata letak visual, dan interaksi penonton.',
      'proj.ventures': 'Menjalankan Firzypku Store & Design (sejak 2020), Fire Creative Labs (2024), Sewa Drone Bangkinang (2025), dan mengorganisasi Turnamen PUBG Mobile (2023).',
      'org.title': 'Kepemimpinan, Google & Peran Kampus',
      'gallery.title': 'Sorotan Visual & Dokumentasi Lapangan',
      'gallery.sub': 'Momen penting di Google Indonesia, kepemimpinan kampus, pembangunan produk, media udara, dan penjurian lomba.',
      'jury.kicker': 'REKAM JEJAK TERVERIFIKASI',
      'jury.titlePre': 'Juri, Prestasi &',
      'jury.titleHighlight': 'Riset',
      'jury.cta': 'Undang Jadi Juri Esai',
      'tab.jury': 'Juri & Pemateri (7)',
      'tab.awards': 'Penghargaan (33+)',
      'tab.pubs': 'Publikasi (13)',
      'jury.calloutTitle': 'Tersedia sebagai Juri Lomba Esai, KTI, Business Plan & Poster Digital',
      'jury.calloutDesc': 'Berbekal 9 kemenangan lomba esai & karya tulis pada 2026 (termasuk skor 94,5 & berbagai Juara 1 nasional/internasional), 13 publikasi riset, serta posisi Wakil Ketua DigiScholar, saya memberikan penilaian yang objektif, berbasis rubrik, dan konstruktif.',
      'jury.calloutBtn': 'Kirim Undangan Juri →',
      'awards.summary': '33+ Total Penghargaan • 9 Kemenangan Esai & Karya Tulis pada 2026',
      'contact.kicker': 'HUBUNGI SAYA HARI INI',
      'contact.title': 'Undang Sebagai Juri Esai atau Rekrut untuk Peran Product & Project',
      'contact.desc': 'Sedang mencari juri lomba Esai / KTI / Business Plan, pemateri lokakarya, atau kandidat magang Product Management / Project Management? Kirim pesan langsung di bawah ini.',
      'form.purpose': 'Keperluan',
      'form.name': 'Nama Anda / Organisasi',
      'form.email': 'Email Anda',
      'form.details': 'Detail Acara / Posisi Magang & Jadwal',
      'form.submit': 'Kirim via Aplikasi Email ↗',
      'form.copy': 'Salin Pesan',
      'footer.bio': 'Mahasiswa Berprestasi Bisnis Digital (2025) • Product Builder • Project Lead • Google Student Ambassador • Juri Lomba Esai.'
    }
  };

  const langToggle = document.getElementById('langToggle');
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = i18n[lang][key];
      if (!val) return;
      if (key === 'hero.desc') {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });
    renderCapability(activeCap);
    langToggle.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.lang === lang);
    });
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'id' : 'en');
    });
  }

  // -----------------------------------------
  // 9. Top Scroll Progress Bar
  // -----------------------------------------
  const scrollProgress = document.getElementById('scrollProgress');
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }, { passive: true });
  }

  // -----------------------------------------
  // 10. Visual Archive Filters & Lightbox Modal
  // -----------------------------------------
  const galFilterBtns = document.querySelectorAll('#galleryFilters .gal-filter-btn');
  const galCards = Array.from(document.querySelectorAll('#galleryGrid .gallery-photo-card'));
  const galleryGrid = document.getElementById('galleryGrid');
  const toggleGalleryBtn = document.getElementById('toggleGalleryBtn');
  const orgGrid = document.getElementById('orgGrid');
  const toggleOrgBtn = document.getElementById('toggleOrgBtn');

  galFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      galFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.gal;
      if (galleryGrid && cat !== 'all') {
        galleryGrid.classList.remove('is-collapsed');
        if (toggleGalleryBtn) toggleGalleryBtn.style.display = 'none';
      } else if (galleryGrid && cat === 'all') {
        const isExp = toggleGalleryBtn && toggleGalleryBtn.dataset.expanded === 'true';
        galleryGrid.classList.toggle('is-collapsed', !isExp);
        if (toggleGalleryBtn) toggleGalleryBtn.style.display = 'inline-flex';
      }
      galCards.forEach((card) => {
        card.classList.toggle('hidden', cat !== 'all' && card.dataset.galCat !== cat);
      });
    });
  });

  if (toggleGalleryBtn && galleryGrid) {
    toggleGalleryBtn.addEventListener('click', () => {
      const expanded = toggleGalleryBtn.dataset.expanded === 'true';
      toggleGalleryBtn.dataset.expanded = String(!expanded);
      galleryGrid.classList.toggle('is-collapsed', expanded);
      toggleGalleryBtn.textContent = !expanded
        ? (currentLang === 'id' ? 'Tampilkan Lebih Sedikit ↑' : 'Show Fewer Photos ↑')
        : (currentLang === 'id' ? 'Lihat Semua 34 Foto & Sertifikat ↓' : 'View All 34 Photos & Certificates ↓');
    });
  }

  if (toggleOrgBtn && orgGrid) {
    toggleOrgBtn.addEventListener('click', () => {
      const expanded = toggleOrgBtn.dataset.expanded === 'true';
      toggleOrgBtn.dataset.expanded = String(!expanded);
      orgGrid.classList.toggle('is-collapsed', expanded);
      toggleOrgBtn.textContent = !expanded
        ? (currentLang === 'id' ? 'Tampilkan Lebih Sedikit ↑' : 'Show Fewer Roles ↑')
        : (currentLang === 'id' ? 'Lihat Semua 17 Peran ↓' : 'Show All 17 Leadership Roles ↓');
    });
  }

  const lightboxModal = document.getElementById('lightboxModal');
  const lbImage = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  let activeGalIndex = 0;

  function visibleGalCards() {
    return galCards.filter((c) => !c.classList.contains('hidden'));
  }

  function openLightbox(index) {
    const list = visibleGalCards();
    if (!list.length) return;
    activeGalIndex = (index + list.length) % list.length;
    const card = list[activeGalIndex];
    const img = card.querySelector('img');
    if (!img) return;
    lbImage.src = img.src;
    lbImage.alt = img.alt;
    lbCaption.textContent = card.dataset.caption || img.alt;
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }

  galCards.forEach((card) => {
    card.addEventListener('click', () => {
      const list = visibleGalCards();
      const idx = list.indexOf(card);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });

  // Also allow clicking Creator Feed cards to open in Lightbox
  document.querySelectorAll('.creator-card').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      if (!img || !lightboxModal) return;
      lbImage.src = img.src;
      lbImage.alt = img.alt;
      lbCaption.textContent = card.dataset.caption || img.alt;
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(activeGalIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => openLightbox(activeGalIndex + 1));
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeGalIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(activeGalIndex + 1);
  });

  // -----------------------------------------
  // 11. Professional Ambient Backsound (Web Audio API)
  // -----------------------------------------
  const musicPlayer = document.getElementById('musicPlayer');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const musicLabel = document.getElementById('musicLabel');
  const musicVolume = document.getElementById('musicVolume');

  let audioCtx = null;
  let masterGain = null;
  let isPlaying = false;
  let chordTimer = null;
  let chordStep = 0;

  // Warm executive ambient progression: Cmaj9 -> Am9 -> Fmaj9 -> G6
  const chords = [
    [261.63, 329.63, 392.00, 493.88, 587.33],
    [220.00, 261.63, 329.63, 392.00, 493.88],
    [174.61, 220.00, 261.63, 329.63, 392.00],
    [196.00, 246.94, 293.66, 329.63, 440.00]
  ];

  function playAmbientChord() {
    if (!audioCtx || !masterGain || !isPlaying) return;
    const now = audioCtx.currentTime;
    const notes = chords[chordStep % chords.length];
    chordStep += 1;

    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const noteGain = audioCtx.createGain();

      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((i - 2) * 3.5, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(780, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.065, now + 1.4);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 5.6);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 5.8);
    });
  }

  function startMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = Number(musicVolume ? musicVolume.value : 0.35);
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    isPlaying = true;
    musicPlayer.classList.add('playing');
    if (musicLabel) musicLabel.textContent = currentLang === 'id' ? 'Musik Aktif' : 'Playing Audio';
    playAmbientChord();
    chordTimer = setInterval(playAmbientChord, 4600);
  }

  function stopMusic() {
    isPlaying = false;
    musicPlayer.classList.remove('playing');
    if (musicLabel) musicLabel.textContent = 'Ambient Audio';
    if (chordTimer) {
      clearInterval(chordTimer);
      chordTimer = null;
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => {
      if (isPlaying) {
        stopMusic();
      } else {
        startMusic();
      }
    });
  }

  if (musicVolume) {
    musicVolume.addEventListener('input', () => {
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(Number(musicVolume.value), audioCtx.currentTime, 0.05);
      }
    });
  }

  // -----------------------------------------
  // 12. Product Case Study Modal (PM Depth)
  // -----------------------------------------
  const caseData = {
    ilmnafa: {
      kicker: 'PRODUCT CASE STUDY • 0-TO-1 PWA',
      title: 'ILM.NAFA — Faith & Academic Productivity',
      tagline: 'Platform yang bantu mahasiswa menjaga iman sekaligus produktif — free, ad-free, and lightweight.',
      problem: 'University students struggle with academic overload and fragmented study/worship tools, leading to stress and neglected daily ibadah.',
      solution: 'Unified concise study summaries ("Belajar jadi lebih ringkas"), amanah task tracker + dzikir Pomodoro, prayer/qibla/mosque finder, and Al-Qur\'an audio.',
      stack: 'Chose a lightweight, zero-login-friction React + Tailwind PWA instead of heavy native builds or ad-monetization so students get instant utility on any phone.',
      impact: 'Shipped live at ilm-nafa-official.figma.site & featured in Kamparpost (Dec 2025). Lesson: keeping core daily workflows under 2 taps drove far higher usability than adding extra social features.',
      url: 'https://ilm-nafa-official.figma.site/'
    },
    strukku: {
      kicker: 'PRODUCT CASE STUDY • FINTECH PWA',
      title: 'StrukKu — Smart Student Expense Tracker',
      tagline: 'Mobile-first PWA combining OCR receipt scanning, voice logging, analytics & rule-based financial prediction.',
      problem: 'Students rarely track daily expenses because manual entry is tedious, causing poor end-of-month budgeting.',
      solution: 'Zero-friction logging via Tesseract.js OCR receipt scan + Web Speech API voice input, paired with Recharts analytics, rule-based predictions, and Excel export.',
      stack: 'Built client-side OCR & rule-based predictions (React, Vite, Tailwind CSS) instead of paid cloud AI APIs to keep operational cost at $0 and ensure fast mobile performance.',
      impact: 'Deployed live on Vercel (struk-ku-official.vercel.app). Lesson: combining voice + OCR fallback solves real-world receipt lighting/blur edge cases.',
      url: 'https://struk-ku-official.vercel.app/'
    },
    greenworth: {
      kicker: 'PRODUCT CONCEPT & UI/UX • CIRCULAR ECONOMY',
      title: 'GREENWORTH Surabaya — Circular Impact Platform',
      tagline: '"Turning Waste into Worth, Worth into Impact" — connecting MSMEs & coffee shops with recycling & productive waqf.',
      problem: 'Coffee shops and culinary MSMEs generate high plastic cup and cardboard waste with no digital tracking or economic incentive to recycle.',
      solution: 'Designed a circular B2B/B2C platform with QR Paspor, digital waste tracking, reward points, partner management, and productive waqf impact dashboard.',
      stack: 'Prioritized QR Paspor & simple MSME partner onboarding in Figma over complex IoT bin hardware so coffee shops can adopt immediately with zero capex.',
      impact: 'Structured end-to-end product architecture bridging environmental sustainability, MSME ops, and measurable social impact. Lesson: B2B2C incentives must reward both the merchant and end-customer.',
      url: 'https://struk-ku-f8mp.vercel.app/'
    }
  };

  const caseModal = document.getElementById('caseModal');
  const caseClose = document.getElementById('caseClose');
  const caseKicker = document.getElementById('caseKicker');
  const caseTitle = document.getElementById('caseTitle');
  const caseTagline = document.getElementById('caseTagline');
  const caseProblem = document.getElementById('caseProblem');
  const caseSolution = document.getElementById('caseSolution');
  const caseStack = document.getElementById('caseStack');
  const caseImpact = document.getElementById('caseImpact');
  const caseLiveBtn = document.getElementById('caseLiveBtn');

  document.querySelectorAll('.project-case-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = caseData[btn.dataset.case];
      if (!d || !caseModal) return;
      caseKicker.textContent = d.kicker;
      caseTitle.textContent = d.title;
      caseTagline.textContent = d.tagline;
      caseProblem.textContent = d.problem;
      caseSolution.textContent = d.solution;
      caseStack.textContent = d.stack;
      caseImpact.textContent = d.impact;
      if (d.url) {
        caseLiveBtn.href = d.url;
        caseLiveBtn.style.display = 'inline-flex';
      } else {
        caseLiveBtn.style.display = 'none';
      }
      caseModal.classList.add('open');
      caseModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (caseClose && caseModal) {
    caseClose.addEventListener('click', () => {
      caseModal.classList.remove('open');
      caseModal.setAttribute('aria-hidden', 'true');
    });
    caseModal.addEventListener('click', (e) => {
      if (e.target === caseModal) {
        caseModal.classList.remove('open');
        caseModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // -----------------------------------------
  // 13. Subtle 3D Tilt on Desktop Cards
  // -----------------------------------------
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.hero-portrait-card, .bento-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }
})();
