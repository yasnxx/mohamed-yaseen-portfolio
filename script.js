/* ==========================================================
   Portfolio — script.js
   Edit CONFIG + the data arrays below; everything else is animation.
   ========================================================== */
const CONFIG = {
  name: 'MOHAMED YASEEN',                    // nav, hero, about
  fullName: 'MOHAMED YASEEN',        // intro screen
  links: {                           // 👈 put your real profile URLs here
    linkedin: 'https://www.linkedin.com/in/mohamed-yaseen-aa981728b',
    github:   'https://github.com/yasnxx',
    credly:   'https://www.credly.com/users/mohamed-yaseen-a.989355ab'
  },
  email: 'abdulsyedyaseen786@gmail.com',
  resume: 'resume.pdf',              // 👈 put your resume PDF next to index.html
  roles: ['Cloud Engineer', 'AI Engineer', 'ML Engineer']
};

const SKILLS = [
  // Programming & Development
  ['Python', 'Programming Languages', 'python'],
  ['HTML', 'Frontend Development', 'html5'],
  ['CSS', 'Frontend Development', 'css3'],
  ['JavaScript', 'Frontend Development', 'javascript'],
  ['FastAPI', 'Backend Development', 'fastapi'],
  ['REST API', 'Backend Development', 'workflow'],
  // Cloud Computing
  ['Cloud Computing', 'Cloud & Infrastructure', 'cloud'],
  ['AWS', 'Cloud & Infrastructure', 'amazonwebservices'],
  ['Azure', 'Cloud & Infrastructure', 'microsoftazure'],
  ['Linux', 'Cloud & Infrastructure', 'linux'],
  ['Docker', 'Cloud & Infrastructure', 'docker'],
  ['Microservices', 'Cloud & Infrastructure', 'network'],
  // AI & Machine Learning
  ['Artificial Intelligence', 'AI & Machine Learning', 'brain-circuit'],
  ['Machine Learning', 'AI & Machine Learning', 'brain'],
  ['Generative AI', 'AI & Machine Learning', 'sparkles'],
  // Monitoring & Observability
  ['Grafana', 'Monitoring & Observability', 'grafana'],
  ['Zabbix', 'Monitoring & Observability', 'zabbix'],
  // Databases
  ['SQL', 'Databases', 'mysql'],
  // Tools & Automation
  ['GitHub', 'Tools & Automation', 'github'],
  ['n8n', 'Tools & Automation', 'n8n'],
  // Computer Science Concepts
  ['Algorithms', 'Computer Science Concepts', 'workflow'],
  ['DBMS', 'Computer Science Concepts', 'database'],
  ['Software Engineering', 'Computer Science Concepts', 'code'],

  // Workflow
  ['Deployment', 'Workflow', 'rocket']
];
const STEPS = [
  [
    'Understand',
    'I begin by understanding the problem, identifying requirements, and defining the desired outcome. I break complex ideas into smaller, manageable tasks before choosing the right technologies.',
    ['Ideas', 'Requirements', 'Planning'],
    'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z'
  ],
  [
    'Explore',
    'I research suitable technologies and plan the architecture before implementation. Whether it is cloud infrastructure, an AI-powered application, or a software project, I focus on choosing the right tools for the job.',
    ['Research', 'Architecture', 'Technology'],
    'M12 19l7-7-3-3-7 7-1 4zM15 6l3 3'
  ],
  [
    'Build',
    'I turn plans into working solutions using programming, cloud platforms, and modern development tools. I focus on clean implementation, reliable infrastructure, automation, and practical problem-solving.',
    ['Python', 'AWS & Azure', 'Development'],
    'M8 7l-5 5 5 5M16 7l5 5-5 5'
  ],
  [
    'Test & Improve',
    'I validate the solution, troubleshoot issues, and improve its reliability and performance. I believe every project can be improved through testing, monitoring, feedback, and continuous learning.',
    ['Testing', 'Monitoring', 'Optimization'],
    'M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z'
  ]
];
const PROJECTS = [
  [
    'Intelligent Budget Planner',
    'AI & Machine Learning',
    'linear-gradient(135deg,#172554,#4338ca)',
    'An AI-powered budget planning and expense tracking application designed to simplify personal finance management. It uses Large Language Models to categorize expenses, analyze spending patterns, and generate personalized budget recommendations, with machine learning models for expense forecasting and financial insights.',
    ['Python', 'LLM', 'Machine Learning', 'Expense Analytics']
  ],
  [
    'Stock Price Forecasting',
    'Data Science & Analytics',
    'linear-gradient(135deg,#064e3b,#10b981)',
    'An interactive stock market dashboard developed to visualize stock prices and explore market trends. It integrates APIs for live updates, and trend analysis, along with forecasting models to predict future stock prices and provide financial insights. The dashboard makes market information easier to understand through clear visual representations.',
    ['Python', 'Dash', 'APIs', 'Data Visualization', 'Forecasting']
  ],
  [
    'KGN Cars',
    'Web Development',
    'linear-gradient(135deg,#1c1c22,#6b6b74)',
    'A freelance website developed for KGN Cars to showcase car listings and travel-related services. It focuses on a clean and responsive interface, organized content presentation, and an accessible browsing experience, helping visitors explore available vehicles and understand the services offered.',
    ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Cloud Hosting']
  ]
];
const EXPERIENCE = [
  [
    '2026 — Present',
    'Full Time',
    'Associate Cloud Engineer',
    'Precision Informatic Pvt Ltd',
    ['Cloud Deployment','Infrastructure Monitoring','AWS & Azure','Linux Administration','Troubleshooting'],
    ['AWS','Azure','Linux','Windows','Zabbix','Grafana','Microservices']
  ],
  [
    'Jan 2025 — Feb 2025',
    'Internship',
    'Python Developer Intern',
    'Oasis Infobyte',
    ['Python Programming','Problem Solving','Programming Logic','Application Development'],
    ['Python','Programming','Problem Solving']
  ],
  [
  'Aug 2026 — Oct 2026',
  'Freelance',
  'Freelance Web Developer',
  'KGN Cars',
  ['Website Development','Responsive Web Design','Frontend Development','Client Requirements'],
  ['HTML','CSS','JavaScript','Cloud Hosting']
]
];
const BEYOND = [
  [
    'Education',
    'Computer Science & AI/ML',
    "With a background in Computer Science Engineering (AI & ML), I have built a foundation in programming, algorithms, data structures, databases, and software development. I'm interested in applying these concepts to solve practical problems.",
    ['Python','Algorithms','DBMS','Machine Learning'],
    '✕'
  ],
  [
    'Cloud',
    'Cloud Engineering',
    "I enjoy exploring cloud platforms and understanding how applications and infrastructure are deployed, configured, and maintained. I'm continuously developing my knowledge of cloud services and infrastructure management.",
    ['AWS','Microsoft Azure','Cloud Deployment','Linux'],
    '☁'
  ],
  [
    'Development',
    'Software Development',
    "I enjoy building practical applications and websites, working with programming languages, APIs, and modern development tools. I focus on clean implementation, problem solving, and creating useful solutions.",
    ['Python','JavaScript','HTML','CSS'],
    '< >'
  ],
  [
    'Artificial Intelligence',
    'AI, ML & Generative AI',
    "I'm interested in Machine Learning, Large Language Models, and Generative AI. I enjoy exploring how intelligent systems can analyze information, automate tasks, and solve real-world problems.",
    ['Machine Learning','LLMs','Generative AI','AI Automation'],
    '✦'
  ],
  [
    'Monitoring',
    'Infrastructure & Observability',
    "I explore infrastructure monitoring and observability to understand system performance, identify issues, and improve reliability. Working with monitoring tools has strengthened my troubleshooting and analytical skills.",
    ['Zabbix','Grafana','Monitoring','Troubleshooting'],
    '⌘'
  ],
  [
    'Creative',
    'UI/UX & Web Design',
    "I enjoy exploring interface design, visual composition, and responsive layouts. I like creating clean, intuitive digital experiences where design, usability, and functionality work together.",
    ['UI/UX','Responsive Design','Figma','Web Design'],
    '◩'
  ],
  [
    'Growth',
    'Always Learning',
    "Technology keeps evolving, and I enjoy learning alongside it. I continuously experiment with new tools, explore emerging technologies, build personal projects, and improve my technical skills.",
    ['Learn','Experiment','Build','Improve'],
    '∞'
  ]
];
const SOFT = [
  ['Leadership','Guiding teams, managing tasks, and driving project completion with shared vision.','M12 3l2 6 6 .5-4.5 4 1.5 6.5-5-3.5-5 3.5 1.5-6.5L4 9.500l6-.5z'],
  ['Public Speaking','Expressing ideas confidently, engaging audiences, and communicating messages effectively in different settings.','M4 5h16v11H9l-5 4z'],
  ['Team Collaboration','Collaborating across fields, building racing carts, and engineering code in a group.','M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15c3 0 8 1 8 5'],
  ['Communication','Clear, concise, and structured interactions in both business and technical contexts.','M4 5h16v11H9l-5 4zM8 10h8'],
  ['Problem Solving','Breaking down complex engineering tasks into clear, logical, and modular pieces.','M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3zM9 19h6'],
  ['Adaptability','Quick to pick up new frameworks like FastAPI, Spring Boot, or automation tools like n8n.','M20 12a8 8 0 1 1-3-6.2M20 4v5h-5'],
  ['Creativity','Blending cinematic aesthetics with software design to build premium experiences.','M12 3l1.8 5.2L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z'],
  ['Time Management','Balancing B.Tech studies, talent hosting, and developing robust software platforms.','M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2']
];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => 1 - Math.pow(1 - t, 3);
const pad = n => String(n).padStart(2, '0');

/* ---------- config → DOM ---------- */
$$('[data-brand-name]').forEach(e => e.textContent = CONFIG.name);
$$('[data-brand-mail]').forEach(e => { e.textContent = CONFIG.email; e.href = 'mailto:' + CONFIG.email; });
document.title = CONFIG.name + '. — Full Stack Developer';
$$('[data-full-name]').forEach(e => e.textContent = CONFIG.fullName);

/* ---------- render data ---------- */
$('#skillGrid').innerHTML = SKILLS.map(([n, c, slug], i) => `
  <div class="skill" style="--i:${i % 12}">
    <div class="ico">${slug
      ? `<img src="https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons/${slug}.svg" alt="" onerror="this.replaceWith(document.createTextNode('${n.slice(0,2).toUpperCase()}'))">`
      : n.slice(0, 2).toUpperCase()}</div>
    <h4>${n}</h4><small>${c}</small>
  </div>`).join('');

$('#steps').innerHTML = STEPS.map(([t, p, tags, d], i) => `
  <article class="step" style="--i:${i}">
    <div class="top"><div class="ic"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></div><span class="no">Stage ${pad(i + 1)}</span></div>
    <h4>${t}</h4><p>${p}</p><div class="chips">${tags.map(x => `<span>${x}</span>`).join('')}</div>
  </article>`).join('');

$('#projectGrid').innerHTML = PROJECTS.map(([t, lbl, bg, p, tags], i) => `
  <article class="project" style="--i:${i}">
    <div class="p-img" style="background:${bg}">
      <span class="lbl">${lbl}</span>
      <span class="num">${pad(i + 1)}</span>
    </div>
    <div class="p-body">
      <h3>${t}</h3>
      <p>${p}</p>
      <div class="chips warm">${tags.map(x => `<span>${x}</span>`).join('')}</div>
      <div class="p-actions">
        <a href="#" class="btn btn-dark">GitHub</a>
      </div>
    </div>
  </article>
`).join('');

$('#expGrid').innerHTML = EXPERIENCE.map(([date, tag, t, role, gained, tech], i) => `
  <article class="exp" style="--i:${i}">
    <div class="meta"><span>${date}</span><b>${tag}</b></div>
    <h4>${t}</h4><span class="role">${role}</span>
    <h5>Skills gained</h5><ul>${gained.map(x => `<li>${x}</li>`).join('')}</ul>
    <h5>Technologies</h5><div class="chips">${tech.map(x => `<span>${x}</span>`).join('')}</div>
  </article>`).join('');

$('#deck').innerHTML = BEYOND.map(([cat, t, p, tags, g], i) => `
  <article class="card-s" style="z-index:${i + 1}">
    <div class="top"><span class="n">${pad(i + 1)} <small>/ ${pad(BEYOND.length)}</small></span><span>${cat}</span></div>
    <div class="by">Created by</div>
    <h3>${t}</h3><p>${p}</p>
    <div class="tags">${tags.map(x => `<span>${x}</span>`).join('')}</div>
    <div class="glyph">${g}</div>
  </article>`).join('');
$('#deckTotal').textContent = pad(BEYOND.length);
$('#beyond').style.setProperty('--n', BEYOND.length);

$('#softGrid').innerHTML = SOFT.map(([t, p, d], i) => `
  <div class="soft-card" style="--i:${i}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg><h4>${t}</h4><p>${p}</p></div>`).join('');

/* ---------- loader: waits for a click ---------- */
$('#enterBtn').addEventListener('click', () => {
  $('#loader').classList.add('done');
  document.body.classList.remove('is-loading');
  startHero();
}, { once: true });

/* ---------- hero: staggered reveal + typing ---------- */
function startHero() {
  $$('.hero [data-reveal-line], .hero [data-reveal], .hero [data-reveal-right]').forEach((el, i) =>
    setTimeout(() => el.classList.add('in'), 150 + i * 140));
  typeLoop();
}
function typeLoop() {
  const el = $('#typed'); let r = 0, c = 0, del = false;
  (function tick() {
    const word = CONFIG.roles[r];
    el.textContent = word.slice(0, c);
    let wait = del ? 45 : 95;
    if (!del && c === word.length) { del = true; wait = 1800; }
    else if (del && c === 0) { del = false; r = (r + 1) % CONFIG.roles.length; wait = 350; }
    else c += del ? -1 : 1;
    setTimeout(tick, wait);
  })();
}

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in'); io.unobserve(e.target);
    setTimeout(() => e.target.classList.add('settled'), 1600);   // quick hover transitions after reveal
  }
}), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal],[data-reveal-right],.skill,.project,.exp,.soft-card,.mega')
  .filter(el => !el.closest('.hero')).forEach(el => io.observe(el));

/* ---------- nav: scrollspy + mobile ---------- */
const links = $$('#navLinks a');
const ids = links.map(a => a.getAttribute('href').slice(1));
function spy() {
  let cur = ids[0];
  ids.forEach(id => { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = id; });
  if (cur === 'process') cur = 'skills';
  if (['experience', 'beyond', 'soft'].includes(cur)) cur = 'projects';
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}
$('#burger').onclick = () => $('#navLinks').classList.toggle('open');
links.forEach(a => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));

/* ---------- monitor 3D tilt ---------- */
const mon = $('#monitor');
$('.hero').addEventListener('mousemove', e => {
  const r = mon.getBoundingClientRect();
  const x = (e.clientX - (r.left + r.width / 2)) / innerWidth, y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
  mon.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
});
$('.hero').addEventListener('mouseleave', () => mon.style.transform = '');

/* ---------- elastic, flippable lanyard badge ---------- */
(function lanyard() {
  const sec = $('#about'), slot = $('#lanyardZone'), tag = $('#tag'), flipper = $('#flipper'), line = $('#ropeLine');
  const TW = 230, K = .05, G = .45, DAMP = .965;     // spring, gravity, damping
  let A = { x: 0, y: 0 }, rest = { x: 0, y: 0 }, L0 = 100;
  let P = { x: 0, y: 0 }, V = { x: 0, y: 0 }, target = { x: 0, y: 0 }, grab = { x: 0, y: 0 };
  let drag = false, visible = false, flipped = false, down = null, ready = false, last = performance.now();

  function layout() {
    const s = sec.getBoundingClientRect(), r = slot.getBoundingClientRect();
    A = { x: r.left - s.left + r.width / 2, y: 0 };
    rest = { x: A.x, y: r.top - s.top - 10 };
    L0 = Math.max(60, rest.y - A.y - G / K);
    if (!ready) { P = { ...rest }; ready = true; }
  }
  function render() {
    const dx = P.x - A.x, dy = P.y - A.y, len = Math.hypot(dx, dy) || 1;
    const th = Math.atan2(-dx, dy) + clamp(V.x * .02, -.5, .5);
    tag.style.transform = `translate(${P.x - TW / 2}px,${P.y}px) rotate(${th}rad)`;
    line.setAttribute('x1', A.x); line.setAttribute('y1', A.y);
    line.setAttribute('x2', P.x); line.setAttribute('y2', P.y);
    line.style.strokeWidth = clamp(10 - Math.max(0, len - L0) * .03, 4, 10);
  }

  tag.addEventListener('pointerdown', e => {
    tag.setPointerCapture(e.pointerId);
    const s = sec.getBoundingClientRect();
    grab = { x: e.clientX - s.left - P.x, y: e.clientY - s.top - P.y };
    target = { ...P }; drag = true; tag.classList.add('dragging');
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
  });
  tag.addEventListener('pointermove', e => {
    if (!drag) return;
    const s = sec.getBoundingClientRect();
    target = { x: clamp(e.clientX - s.left - grab.x, 40, s.width - 40), y: clamp(e.clientY - s.top - grab.y, 0, s.height - 120) };
  });
  const end = e => {
    if (!drag) return;
    drag = false; tag.classList.remove('dragging');
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6 && performance.now() - down.t < 400) {
      flipped = !flipped; flipper.classList.toggle('flipped', flipped);   // a tap flips the badge
    }
    down = null;
  };
  tag.addEventListener('pointerup', end); tag.addEventListener('pointercancel', end);

  function step(now) {
    const f = clamp((now - last) / 16.67, .4, 2.5); last = now;
    if (visible) {
      if (drag) {                                  // follows the cursor with a springy lag
        const k = Math.min(1, .28 * f), nx = P.x + (target.x - P.x) * k, ny = P.y + (target.y - P.y) * k;
        V.x = (nx - P.x) / f; V.y = (ny - P.y) / f; P.x = nx; P.y = ny;
      } else {                                     // elastic rope + gravity
        const dx = P.x - A.x, dy = P.y - A.y, len = Math.hypot(dx, dy) || 1, st = len - L0;
        let fx = 0, fy = G;
        if (st > 0) { const T = Math.min(K * st, 2.2); fx -= T * dx / len; fy -= T * dy / len; }
        const d = Math.pow(st > 0 ? DAMP : .95, f);
        V.x = (V.x + fx * f) * d; V.y = (V.y + fy * f) * d;
        const sp = Math.hypot(V.x, V.y); if (sp > 26) { V.x *= 26 / sp; V.y *= 26 / sp; }
        P.x += V.x * f; P.y += V.y * f; if (P.y < 12) { P.y = 12; V.y = Math.abs(V.y) * .3; }
      }
      render();
    }
    requestAnimationFrame(step);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { layout(); V.x += 3; } }, { threshold: .3 }).observe(sec);
  addEventListener('resize', layout); addEventListener('load', layout);
  layout(); render(); requestAnimationFrame(step);
})();

/* ---------- scroll-driven: timeline + deck ---------- */
const beyond = $('#beyond'), cards = $$('.card-s'), now = $('#deckNow'), bHead = $('.beyond-head');
function onScroll() {
  spy();
  // stacked deck
  const br = beyond.getBoundingClientRect();
  const total = br.height - innerHeight;
  const prog = clamp(-br.top / total, 0, 1) * (cards.length - 1) * 1.0;
  cards.forEach((c, i) => {
    let enter = i === 0 ? 1 : clamp(prog - (i - 1), 0, 1);
    const depth = Math.max(0, prog - i);
    const y = (1 - ease(enter)) * 115;                       // slides up from below
    const sc = 1 - Math.min(depth, 4) * .045;                // older cards shrink
    const up = -Math.min(depth, 4) * 20;                     // and peek out above
    c.style.transform = `translateY(calc(${y}% + ${up}px)) scale(${sc})`;
    c.style.opacity = clamp(1 - Math.max(0, depth - 3) * .9, 0, 1);
  });
  now.textContent = pad(clamp(Math.round(prog) + 1, 1, cards.length));
  bHead.style.opacity = clamp(1 - prog * 1.5, 0, 1);
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- contact form (demo: opens mail client) ---------- */
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target), btn = $('#sendBtn');
  const body = `${f.get('message')}\n\n— ${f.get('first')} ${f.get('last') || ''} (${f.get('email')})`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.get('first'))}&body=${encodeURIComponent(body)}`;
  btn.classList.add('sent'); btn.firstChild.textContent = 'Message ready ✓ ';
  setTimeout(() => { btn.classList.remove('sent'); btn.firstChild.textContent = 'Send message '; e.target.reset(); }, 3000);
});


/* ---------- hero links: shake, then open ---------- */
$$('[data-link]').forEach(a => {
  const url = CONFIG.links[a.dataset.link];
  a.href = url; a.target = '_blank'; a.rel = 'noopener';
  a.addEventListener('click', e => {
    e.preventDefault();
    a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake');
    setTimeout(() => { window.open(url, '_blank', 'noopener'); a.classList.remove('shake'); }, 600);
  });
});

/* ---------- hover / tap to select + zoom ---------- */
function selectable(sel, group, shrinkOthers) {
  const items = $$(sel); let locked = null;
  const setActive = el => {
    items.forEach(i => i.classList.toggle('active', i === el));
    group.classList.toggle('has-active', !!el && shrinkOthers);
  };
  items.forEach(el => {
    el.addEventListener('mouseenter', () => { if (!locked) setActive(el); });
    el.addEventListener('mouseleave', () => { if (!locked) setActive(null); });
    el.addEventListener('click', () => { locked = locked === el ? null : el; setActive(locked); });
  });
  document.addEventListener('click', e => { if (locked && !e.target.closest(sel)) { locked = null; setActive(null); } });
}
selectable('.skill', $('#skillGrid'), true);
selectable('.project', $('#projectGrid'), false);
selectable('.exp', $('#expGrid'), false);
selectable('.soft-card', $('#softGrid'), false);

/* ---------- How I Build: rocket flies the line, cards appear, loops ---------- */
(function rocketTimeline() {
  const tl = $('#timeline'), rocket = $('#rocket'), fill = $('#tlFill'), btn = $('#passBtn');
  const dots = $$('.tl-dot'), steps = $$('.step'), POS = dots.map(d => parseFloat(d.style.left));
  const mobile = matchMedia('(max-width:960px)');
  const RUN = 5000, HOLD = 2200, GAP = 600;      // ms: flight (medium speed), pause at end, pause before restart
  let t = -GAP, state = 'run', visible = false, passed = false, last = performance.now();

  const showAll = on => { steps.forEach(s => s.classList.toggle('show', on)); dots.forEach(d => d.classList.toggle('on', on)); };
  const reset = () => { steps.forEach(s => s.classList.remove('show', 'pop')); dots.forEach(d => d.classList.remove('on')); fill.style.width = '0'; rocket.style.left = '0'; };
  const pop = () => steps.forEach(s => { s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); });

  new IntersectionObserver(([e]) => visible = e.isIntersecting, { threshold: .3 }).observe(tl);
  btn.addEventListener('click', () => {            // Pass: skip the animation, show everything
    passed = !passed;
    if (passed) { showAll(true); fill.style.width = '100%'; rocket.style.opacity = 0; btn.textContent = 'Replay ↻'; }
    else { reset(); t = -GAP; state = 'run'; rocket.style.opacity = 1; btn.textContent = 'Pass ⏭'; }
  });
  if (mobile.matches) showAll(true);

  (function frame(now) {
    const dt = Math.min(now - last, 100); last = now;
    if (visible && !passed && !mobile.matches) {
      t += dt;
      if (state === 'run') {
        const p = clamp(t / RUN, 0, 1) * 100;
        fill.style.width = p + '%'; rocket.style.left = p + '%';
        POS.forEach((x, i) => { if (p >= x - 1 && !steps[i].classList.contains('show')) { steps[i].classList.add('show'); dots[i].classList.add('on'); } });
        if (t >= RUN) { state = 'hold'; t = 0; pop(); }          // all cards zoom a bit at the end
      } else if (t >= HOLD) {                                      // loop from the start
        reset(); state = 'run'; t = -GAP;
      }
    }
    requestAnimationFrame(frame);
  })(last);
})();

/* ---------- resume popup: preview + download ---------- */
(function resumePopup() {
  const modal = $('#resumeModal'), frame = $('#resumeFrame'), openBtn = $('#resumeBtn'), closeBtn = $('.modal-x', modal);
  const file = CONFIG.resume;
  const nice = CONFIG.fullName.toLowerCase().split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join('-') + '-Resume.pdf';
  const dl = $('#resumeDownload'); dl.href = file; dl.setAttribute('download', nice);
  $('#resumeTab').href = file;
  function open() {
    if (!frame.getAttribute('src')) frame.src = file + '#view=FitH';
    modal.classList.add('open'); document.body.classList.add('modal-open'); closeBtn.focus();
  }
  function close() {
    modal.classList.remove('open'); document.body.classList.remove('modal-open'); openBtn.focus();
  }
  openBtn.addEventListener('click', open);
  $$('[data-close]', modal).forEach(el => el.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
})();
