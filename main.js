/* ============================================================
   MAIN.JS v2 – Portfolio Lê Huỳnh Huy Hoàng
   • Devicon real icons on 3D globe
   • Category filter (click legend → highlight/fade)
   • i18n language switcher VI / EN
   • Typed text | Scroll reveal | Navbar | Scroll progress
   • Cursor glow
============================================================ */

/* ===== i18n TRANSLATIONS ===== */
const TRANSLATIONS = {
  vi: {
    nav_about: 'Về tôi',
    nav_skills: 'Kỹ năng',
    nav_projects: 'Dự án',
    nav_contact: 'Liên hệ',
    hero_available: 'Sẵn sàng hợp tác',
    hero_greeting: 'Xin chào, tôi là',
    hero_desc: 'Sinh viên năm 3 · Công nghệ Phần mềm · UTH TP.HCM<br/>Đam mê công nghệ , yêu thích lập trình đặc biệt là xây dựng logic phần mềm.',
    btn_projects: 'Xem Projects',
    about_title: 'Về Tôi',
    about_intro: 'Tôi là <strong>Lê Huỳnh Huy Hoàng</strong>, sinh viên năm 3 ngành <strong>Công nghệ Phần mềm</strong> tại Đại học Giao thông Vận tải TP.HCM (UTH). Xuất thân từ THPT chuyên Thủ Khoa Nghĩa – Châu Đốc, An Giang (ban Hóa học).',
    about_passion: 'Tôi tập trung vào <strong>Backend Development</strong>, đặc biệt yêu thích thiết kế <strong>Microservices</strong> và xây dựng RESTful API với C#/.NET và NestJS. Luôn hướng đến Clean Architecture, SOLID principles và code dễ bảo trì.',
    tl_highschool: 'THPT Chuyên Thủ Khoa Nghĩa',
    tl_highschool_sub: 'Chuyên ban Hóa học · Châu Đốc, An Giang',
    tl_uni: 'Đại Học Giao Thông Vận Tải TP.HCM (UTH)',
    tl_uni_sub: 'Công nghệ Phần mềm · Năm 3',
    tl_certs: 'Chứng chỉ & Thành tích',
    skills_title: 'Tech Skills',
    skills_sub: 'Kéo để khám phá vũ trụ kỹ năng của tôi 🌐',
    globe_hint: 'Kéo để xoay',
    legend_tip: 'Click để lọc theo loại',
    legend_reset: 'Hiện tất cả',
    cat_backend: 'Backend',
    cat_database: 'Database',
    cat_devops: 'DevOps / Tools',
    cat_frontend: 'Frontend',
    cat_other: 'Other',
    projects_title: 'Dự Án',
    proj_carbon_desc: 'Demo hệ thống <strong>Microservices</strong> theo dõi và tính toán lượng khí thải carbon của phương tiện giao thông. Kiến trúc phân tán với message queue (RabbitMQ), API Gateway và các service độc lập.',
    proj_edu_desc: 'Nền tảng kết nối giáo dục. Hỗ trợ đăng tài liệu, quản lý khóa học. Tích hợp <strong>WebRTC</strong> và <strong>P2P signaling</strong> cho phép học sinh và giáo viên trao đổi streaming video/audio trực tiếp theo thời gian thực.',
    proj_red_desc: 'Hệ thống phát hiện xe máy/ô tô vượt đèn đỏ ứng dụng <strong>Computer Vision</strong>. Phân tích video camera giao thông theo thời gian thực để nhận diện phương tiện vi phạm.',
    proj_book_desc: 'Cộng đồng trao đổi sách trực tuyến. Người dùng đăng tin, tìm kiếm sách cần đổi và kết nối với nhau. Có xác thực, rating và chat nội bộ.',
    contact_title: 'Liên Hệ',
    contact_sub: 'Có cơ hội hợp tác? Hãy kết nối với tôi!',
    contact_phone: 'Điện thoại',
    footer_text: 'Built with ❤️ by Lê Huỳnh Huy Hoàng · 2025',
  },
  en: {
    nav_about: 'About',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_contact: 'Contact',
    hero_available: 'Available for opportunities',
    hero_greeting: 'Hello, I am',
    hero_desc: '3rd Year Student · Software Engineering · UTH HCMC<br/>Passionate about scalable backend systems &amp; microservices architecture.',
    btn_projects: 'View Projects',
    about_title: 'About Me',
    about_intro: 'I am <strong>Lê Huỳnh Huy Hoàng</strong>, a 3rd-year <strong>Software Engineering</strong> student at Ho Chi Minh City University of Transport (UTH). I graduated from Thủ Khoa Nghĩa High School (Chemistry specialization) in Châu Đốc, An Giang.',
    about_passion: 'I focus on <strong>Backend Development</strong>, while also actively learning and developing my skills to become a <strong>DevOps Engineer</strong>. My goal is to create impactful real-world projects, applying theoretical knowledge to practical, scalable solutions.',
    tl_highschool: 'Thủ Khoa Nghĩa High School',
    tl_highschool_sub: 'Chemistry Specialization · Châu Đốc, An Giang',
    tl_uni: 'Ho Chi Minh City University of Transport (UTH)',
    tl_uni_sub: 'Software Engineering · Year 3',
    tl_certs: 'Certifications & Achievements',
    skills_title: 'Tech Skills',
    skills_sub: 'Drag to explore my skills universe 🌐',
    globe_hint: 'Drag to rotate',
    legend_tip: 'Click to filter by category',
    legend_reset: 'Show all',
    cat_backend: 'Backend',
    cat_database: 'Database',
    cat_devops: 'DevOps / Tools',
    cat_frontend: 'Frontend',
    cat_other: 'Other',
    projects_title: 'Projects',
    proj_carbon_desc: 'A <strong>Microservices</strong> demo system for tracking and calculating carbon emissions from vehicles. Distributed architecture with message queue (RabbitMQ), API Gateway, and independent services.',
    proj_edu_desc: 'An education platform connecting students and teachers. Features course management and document sharing, integrated with <strong>WebRTC</strong> and <strong>P2P signaling</strong> for real-time video/audio streaming communication.',
    proj_red_desc: 'A red-light violation detection system using <strong>Computer Vision</strong>. Analyzes traffic camera footage in real-time to identify violating vehicles.',
    proj_book_desc: 'An online book exchange community. Users post listings, search for books, and connect with each other. Includes auth, rating system, and in-app chat.',
    contact_title: 'Contact',
    contact_sub: 'Got an opportunity? Let\'s connect!',
    contact_phone: 'Phone',
    footer_text: 'Built with ❤️ by Lê Huỳnh Huy Hoàng · 2025',
  },
};

let currentLang = 'vi';

function applyTranslations(lang) {
  const t = TRANSLATIONS[lang];
  // data-i18n: textContent
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  // data-i18n-html: innerHTML
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations(currentLang);

  const btn   = document.getElementById('lang-toggle');
  const label = document.getElementById('lang-label');
  if (btn) {
    btn.addEventListener('click', () => {
      currentLang = currentLang === 'vi' ? 'en' : 'vi';
      label.textContent = currentLang.toUpperCase();
      document.documentElement.setAttribute('data-lang', currentLang);
      applyTranslations(currentLang);
      // update typed phrases
      if (window._updateTypedPhrases) window._updateTypedPhrases(currentLang);
    });
  }
});

/* ===== TYPED TEXT ===== */
const TYPED_PHRASES = {
  vi: ['Backend Developer', 'C# / .NET Engineer', 'NestJS / Node.js Dev', 'Microservices Architect', 'Sinh viên UTH · Năm 3'],
  en: ['Backend Developer', 'C# / .NET Engineer', 'NestJS / Node.js Dev', 'Microservices Architect', 'UTH Student · Year 3'],
};
(function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  let phraseIdx = 0, charIdx = 0, deleting = false, lang = 'vi';
  let timer = null;
  function tick() {
    const phrases = TYPED_PHRASES[lang] || TYPED_PHRASES.vi;
    const phrase  = phrases[phraseIdx % phrases.length];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++charIdx);
      if (charIdx === phrase.length) { deleting = true; timer = setTimeout(tick, 1800); return; }
      timer = setTimeout(tick, 70);
    } else {
      el.textContent = phrase.slice(0, --charIdx);
      if (charIdx === 0) { deleting = false; phraseIdx++; timer = setTimeout(tick, 400); return; }
      timer = setTimeout(tick, 36);
    }
  }
  tick();
  window._updateTypedPhrases = (newLang) => { lang = newLang; };
})();

/* ===== 3D GLOBE ===== */
const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const SKILLS = [
  // Backend
  { name: 'C# .NET',        img: `${D}/csharp/csharp-original.svg`,                                        cat: 'backend'  },
  { name: 'Node.js',        img: `${D}/nodejs/nodejs-original.svg`,                                         cat: 'backend'  },
  { name: 'NestJS',         img: `${D}/nestjs/nestjs-original.svg`,                                         cat: 'backend'  },
  { name: 'TypeScript',     img: `${D}/typescript/typescript-original.svg`,                                  cat: 'backend'  },
  { name: 'REST API',       img: null, emoji: '🔗',                                                         cat: 'backend'  },
  { name: 'Microservices',  img: null, emoji: '🧩',                                                         cat: 'backend'  },
  // Database
  { name: 'MySQL',          img: `${D}/mysql/mysql-original.svg`,                                            cat: 'database' },
  { name: 'SQL Server',     img: `${D}/microsoftsqlserver/microsoftsqlserver-original.svg`,                  cat: 'database' },
  { name: 'Firebase',       img: `${D}/firebase/firebase-original.svg`,                                      cat: 'database' },
  { name: 'Adminer',        img: null, emoji: '🔍',                                                         cat: 'database' },
  // DevOps / Tools
  { name: 'Docker',         img: `${D}/docker/docker-original.svg`,                                          cat: 'devops'   },
  { name: 'RabbitMQ',       img: `${D}/rabbitmq/rabbitmq-original.svg`,                                      cat: 'devops'   },
  { name: 'Grafana',        img: `${D}/grafana/grafana-original.svg`,                                        cat: 'devops'   },
  { name: 'Postman',        img: `${D}/postman/postman-original.svg`,                                        cat: 'devops'   },
  { name: 'Git',            img: `${D}/git/git-original.svg`,                                                cat: 'devops'   },
  { name: 'GitHub Copilot', img: `${D}/github/github-original.svg`,                                          cat: 'devops'   },
  // Frontend
  { name: 'React',          img: `${D}/react/react-original.svg`,                                            cat: 'frontend' },
  // Other
  { name: 'AWS',            img: `${D}/amazonwebservices/amazonwebservices-original-wordmark.svg`,            cat: 'other'    },
  { name: 'Linux',          img: `${D}/linux/linux-original.svg`,                                            cat: 'other'    },
  { name: 'WebRTC',         img: null, emoji: '🌐',                                                          cat: 'other'    },
  { name: 'Gemini AI',      img: null, emoji: '✨',                                                         cat: 'other'    },
];

(function initGlobe() {
  const wrapper  = document.getElementById('globe-canvas-wrapper');
  const canvas   = document.getElementById('globe-canvas');
  const labelsEl = document.getElementById('labels-container');
  if (!wrapper || !canvas || !window.THREE) return;

  const W = wrapper.offsetWidth  || 500;
  const H = wrapper.offsetHeight || 500;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(W, H);
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
  camera.position.z = 2.8;

  const R = 1.0;

  // Wireframe sphere
  const wireMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(R, 4),
    new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true, transparent: true, opacity: 0.16 })
  );
  scene.add(wireMesh);

  // Inner glow
  const innerMesh = new THREE.Mesh(
    new THREE.SphereGeometry(R - 0.02, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0x110820, transparent: true, opacity: 0.6 })
  );
  scene.add(innerMesh);

  // Equator ring
  const equatorRing = new THREE.Mesh(
    new THREE.RingGeometry(R + 0.03, R + 0.15, 64),
    new THREE.MeshBasicMaterial({ color: 0x7c3aed, side: THREE.DoubleSide, transparent: true, opacity: 0.07 })
  );
  equatorRing.rotation.x = Math.PI / 5;
  scene.add(equatorRing);

  // Pivot for rotation
  const pivot = new THREE.Group();
  scene.add(pivot);

  // Fibonacci positions
  function fibSphere(n, r) {
    const pts = [], phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2, rad = Math.sqrt(1 - y * y), th = phi * i;
      pts.push(new THREE.Vector3(Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r));
    }
    return pts;
  }
  const positions = fibSphere(SKILLS.length, R + 0.25);

  // Create HTML labels
  const labelEls = SKILLS.map((skill, i) => {
    const el = document.createElement('div');
    el.className = 'skill-label';
    el.dataset.category = skill.cat;

    const iconHtml = skill.img
      ? `<img src="${skill.img}" class="skill-img" alt="${skill.name}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'skill-emoji',textContent:'⚙️'}))">`
      : `<span class="skill-emoji">${skill.emoji}</span>`;

    el.innerHTML = `${iconHtml}<span class="skill-name cat-${skill.cat}">${skill.name}</span>`;
    labelsEl.appendChild(el);
    return { el, pos3D: positions[i].clone(), cat: skill.cat };
  });

  // Rotation state
  let rotX = 0.3, rotY = 0, isDragging = false;
  let prevMouse = { x: 0, y: 0 }, rotVel = { x: 0, y: 0 };

  wrapper.addEventListener('mousedown',  e => { isDragging = true; prevMouse = {x:e.clientX,y:e.clientY}; rotVel={x:0,y:0}; e.preventDefault(); });
  wrapper.addEventListener('touchstart', e => { isDragging = true; const t=e.touches[0]; prevMouse={x:t.clientX,y:t.clientY}; rotVel={x:0,y:0}; }, {passive:true});
  window.addEventListener('mousemove', e => {
    if (!isDragging) return;
    const dx = e.clientX - prevMouse.x, dy = e.clientY - prevMouse.y;
    rotVel = {x: dy*0.008, y: dx*0.008};
    rotX += rotVel.x; rotY += rotVel.y;
    prevMouse = {x: e.clientX, y: e.clientY};
  });
  window.addEventListener('touchmove', e => {
    if (!isDragging) return;
    const t = e.touches[0];
    const dx = t.clientX-prevMouse.x, dy = t.clientY-prevMouse.y;
    rotVel = {x: dy*0.008, y: dx*0.008};
    rotX += rotVel.x; rotY += rotVel.y;
    prevMouse = {x:t.clientX,y:t.clientY};
  }, {passive:true});
  window.addEventListener('mouseup',  () => { isDragging = false; });
  window.addEventListener('touchend', () => { isDragging = false; });

  // Category filter state
  let activeCategory = null;
  document.querySelectorAll('.legend-item').forEach(item => {
    item.addEventListener('click', () => {
      const cat = item.dataset.category;
      const resetBtn = document.getElementById('legend-reset');
      if (activeCategory === cat) {
        activeCategory = null;
        document.querySelectorAll('.legend-item').forEach(i => i.classList.remove('active'));
        if (resetBtn) resetBtn.classList.remove('show');
      } else {
        activeCategory = cat;
        document.querySelectorAll('.legend-item').forEach(i => i.classList.toggle('active', i.dataset.category === cat));
        if (resetBtn) resetBtn.classList.add('show');
      }
    });
  });
  const resetBtn = document.getElementById('legend-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCategory = null;
      document.querySelectorAll('.legend-item').forEach(i => i.classList.remove('active'));
      resetBtn.classList.remove('show');
    });
  }

  // Animation
  const tempV = new THREE.Vector3();
  function updateLabels() {
    const rect = wrapper.getBoundingClientRect();
    const cW = rect.width || W, cH = rect.height || H;
    const piv = { x: pivot.rotation.x, y: pivot.rotation.y };

    labelEls.forEach(({ el, pos3D, cat }) => {
      tempV.copy(pos3D).applyEuler(new THREE.Euler(rotX, rotY, 0, 'XYZ'));
      const proj = tempV.clone().project(camera);
      const px = (proj.x * 0.5 + 0.5) * cW;
      const py = (-proj.y * 0.5 + 0.5) * cH;

      const behind = proj.z > 1.05;
      const depth  = (tempV.z + R + 0.25) / ((R + 0.25) * 2);

      el.style.left    = px + 'px';
      el.style.top     = py + 'px';
      el.style.display = behind ? 'none' : 'flex';
      el.style.zIndex  = Math.round(depth * 100);

      const isActive = !activeCategory || cat === activeCategory;
      if (isActive) {
        const base = 0.3 + depth * 0.7;
        el.style.opacity = behind ? '0' : String(base);
        el.classList.remove('faded');
        const scale = 0.7 + depth * 0.45;
        const img = el.querySelector('.skill-img');
        if (img) img.style.width = img.style.height = (30 * scale) + 'px';
      } else {
        el.classList.add('faded');
      }
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!isDragging) {
      rotVel.x *= 0.92; rotVel.y *= 0.92;
      rotX += rotVel.x;
      rotY += rotVel.y;
      rotY += 0.003; // auto-rotate
    }
    wireMesh.rotation.x  = rotX;
    wireMesh.rotation.y  = rotY;
    innerMesh.rotation.x = rotX;
    innerMesh.rotation.y = rotY;
    equatorRing.rotation.z += 0.002;
    renderer.render(scene, camera);
    updateLabels();
  }
  animate();

  window.addEventListener('resize', () => {
    const nw = wrapper.offsetWidth, nh = wrapper.offsetHeight;
    renderer.setSize(nw, nh);
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
  });
})();

/* ===== SCROLL REVEAL ===== */
(function initReveal() {
  const sel = '.project-card,.cert-item,.info-card,.contact-card,.timeline-item';
  document.querySelectorAll(sel).forEach(el => el.classList.add('reveal'));
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* ===== SCROLL PROGRESS ===== */
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / max * 100) + '%';
  }, {passive:true});
})();

/* ===== CURSOR GLOW ===== */
(function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  }, {passive:true});
})();

/* ===== NAVBAR ===== */
(function initNavbar() {
  const nav  = document.getElementById('navbar');
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('nav-links');
  window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 40); }, {passive:true});
  if (btn && menu) {
    btn.addEventListener('click', () => menu.classList.toggle('open'));
    menu.querySelectorAll('.nav-link').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
  }
  // Active link highlight
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 150) cur = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }, {passive:true});
})();
