// ---------- Experience carousel (middle column) ----------
const experiences = [
  {
    role: "UI/UX Designer & Mobile Frontend Developer",
    desc: "Led the design process as Lead Designer at Flow Smart, a startup company in Davao, while developing its mobile app, defining the product’s visual direction, building reusable UI components, and turning early ideas into working web and mobile experiences. Standardized the team’s design workflow, contributing to on-time releases.",
    meta: "Flow Smart — Lead Designer & Mobile Frontend Developer | 2026 – 2026",
  },
  {
    role: "UI/UX Designer",
    desc: "Designed user-centered web and mobile interfaces by applying UI/UX best practices, usability, accessibility, and visual consistency while collaborating with clients to deliver high-quality digital solutions, resulting in a 95% customer satisfaction rate and consistent on-time project delivery.",
    meta: "Freelance / Remote | 2022 – Present",
  },
  {
    role: "Lead Generation Specialist",
    desc: "Conducted lead generation and data research by sourcing and verifying email contacts for educational institutions, identifying key decision-makers, and maintaining 95% data accuracy through rigorous validation to support targeted outreach campaigns.",
    meta: "Lead Generation & Data Research | 2026 – 2026",
  },
  {
    role: "UI/UX Designer Intern",
    desc: "Contributed to the design of user-centered interfaces by applying UI/UX principles and user-focused thinking in real-world projects. Enhanced problem-solving and design accuracy while improving digital experiences, resulting in a notable improvement in design efficiency and technical skills within 2 weeks of intensive practice.",
    meta: "Project Moonshot IT Solutions | 2026 – 2026",
  },
  {
    role: "AI Video Annotator",
    desc: "Performed video data annotation for AI and machine learning model training by conducting object tracking, activity labeling, and data validation while maintaining compliance with quality standards, resulting in a 100% QA accuracy score.",
    meta: "Atlas Capture - AI / ML Data Annotation | 2025 – 2026",
  },
  {
    role: "Project Manager",
    desc: "Led the end-to-end development of a research-based community geo-tagging mobile application, overseeing system design, feature planning, and smart reporting and route optimization functionality, resulting in 92% positive user feedback and successful client acceptance.",
    meta: "Geoport Malaybalay — Capstone | 2022 – 2024",
  },
  {
    role: "Academic Mentoring Secretary & Social Media Manager",
    desc: "Managed academic mentoring initiatives by coordinating activities, maintaining documentation, and facilitating mentor-student communication while developing social media content that increased page engagement and reach by 64%.",
    meta: "BukSU Computer Society | 2022 – 2026",
  },
];

// ---------- Build dots FIRST (before we query them) ----------
const dotsContainer = document.getElementById("experienceDots");

if (dotsContainer) {
  dotsContainer.innerHTML = experiences
    .map(
      (_, i) =>
        `<button class="dot${i === 0 ? " is-active" : ""}" data-index="${i}" aria-label="Experience ${i + 1}"></button>`
    )
    .join("");
}

// ---------- Now query the freshly-built dots ----------
const slideEl  = document.getElementById("experienceSlide");
const roleEl   = slideEl?.querySelector('[data-field="role"]');
const descEl   = slideEl?.querySelector('[data-field="desc"]');
const metaEl   = slideEl?.querySelector('[data-field="meta"]');
const dots     = document.querySelectorAll("#experienceDots .dot");
const prevBtn  = document.getElementById("prevExperience");
const nextBtn  = document.getElementById("nextExperience");

let currentExperience = 0;
let experienceTimer = null;

function renderExperience(index) {
  const item = experiences[index];
  if (!item || !slideEl) return;

  // restart the fade-in animation
  slideEl.style.animation = "none";
  // eslint-disable-next-line no-unused-expressions
  slideEl.offsetHeight; // force reflow
  slideEl.style.animation = "";

  roleEl.textContent = item.role;
  descEl.textContent = item.desc;
  metaEl.textContent = item.meta;

  dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
  currentExperience = index;
}

function goToExperience(index, { restartAutoplay = true } = {}) {
  const total = experiences.length;
  const next = (index + total) % total;
  renderExperience(next);
  if (restartAutoplay) startAutoplay();
}

function startAutoplay() {
  clearInterval(experienceTimer);
  experienceTimer = setInterval(() => {
    goToExperience(currentExperience + 1, { restartAutoplay: false });
  }, 6000);
}

if (slideEl) {
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToExperience(Number(dot.dataset.index));
    });
  });

  prevBtn?.addEventListener("click", () => goToExperience(currentExperience - 1));
  nextBtn?.addEventListener("click", () => goToExperience(currentExperience + 1));

  // Render the very first experience so the slide is in sync with dot 0
  renderExperience(0);
  startAutoplay();
}

// ---------- Make entire project card clickable ----------
// Each card links to its FIRST button's href.
// If a card has multiple buttons, the others remain clickable individually.
document.querySelectorAll(".proj-row").forEach((card) => {
  const firstBtn = card.querySelector(".proj-btn");
  if (!firstBtn) return;

  // Show pointer + make it keyboard-accessible
  card.style.cursor = "pointer";
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "link");
  card.setAttribute("aria-label", `Open ${card.querySelector(".proj-title")?.textContent || "project"}`);

  const go = () => {
    window.open(firstBtn.href, "_blank", "noopener,noreferrer");
  };

  // Click anywhere on the card except on a link/button directly
  card.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;   // let real links handle their own click
    go();
  });

  // Keyboard: Enter or Space triggers the card
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go();
    }
  });
});

// ---------- Project cover ----------
// Each project gets a 16:10 cover in its own accent colour. If `image` is set,
// the screenshot sits inside a browser-style frame; if not, the project name is
// shown large instead. To use your own picture, export it from Figma at
// 1440x900 into Images/Projects/ and set `image:` on the project below.
function projectCover(p) {
  const inner = p.image
    ? `<div class="proj-shot">
         <div class="proj-shot__bar"><span></span><span></span><span></span></div>
         <img src="${p.image}" alt="" loading="lazy" />
       </div>`
    : `<div class="proj-cover__name">${p.short || p.name}</div>`;
  return `<div class="proj-cover${p.image ? "" : " proj-cover--text"}" style="--accent:${p.accent};" aria-hidden="true">${inner}</div>`;
}

// ---------- Project stack (rendered from this array) ----------
const projects = [
  {
    name: "GEOPORT MALAYBALAY (Capstone Project)",
    accent: "#18b4e6",
    short: "Geoport Malaybalay",
    year: "2023 – 2025",
    category: "MAJOR PROJECT",
    desc: "Geoport Malaybalay is a community-driven mobile application that enables citizens to report highway and infrastructure issues, including vehicular accidents, in real time. By simply taking a picture, the app automatically geotags the reporter's location using AI-powered image processing. It also provides dynamic rerouting suggestions, helping drivers avoid hazards, improving road safety, and enabling faster response from local authorities.",
    buttons: [
      { label: "Project Web", href: "https://davydsgn-dev.github.io/GeoportWeb/" },
    ],
  },
  {
    name: "BASE360",
    accent: "#e5484d",
    short: "BASE360",
    year: "2026",
    category: "SIDE PROJECTS",
    desc: "A UI/UX design challenge completed as part of the BASE360 application process. The objective was to design a B2C customer communication platform that unifies social comments, direct messages, WhatsApp, SMS, calls, and email into a single intelligent inbox. The project focused on creating a clean, scalable, and user-friendly interface with streamlined workflows, AI-assisted interactions, and a modern design system to improve productivity and enhance the customer support experience.",
    buttons: [
      { label: "View Design", href: "https://www.figma.com/proto/Qx9WKMrrvgrHrb5VTLkrZV/BASE-360?node-id=2-2&viewport=-912%2C856%2C0.36&t=yJ7PVcwwKeQuRwbA-8&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=2%3A2&page-id=0%3A1&hide-ui=1" },
    ],
  },
  {
    name: "VIPTUTORS WEBSITE (Redesign)",
    accent: "#f97316",
    short: "VIPTutors",
    year: "2026",
    category: "SIDE PROJECTS",
    desc: "A UI/UX redesign concept created as part of the VIPTutors application process. The project focused on improving the website's visual hierarchy, user experience, accessibility, and overall usability while maintaining the brand's identity. The redesign includes a more intuitive layout, refined interface components, and a modern design system to enhance the user journey.",
    buttons: [
      { label: "View Design", href: "https://www.figma.com/proto/nR8exxben6QH9sydIpyLaS/VIP-tutors-Landing-Page-Redesign?page-id=0%3A1&node-id=1-2&viewport=287%2C178%2C0.09&t=NOxgCFxkhqukbXWd-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=1%3A2" },
      { label: "Visit Website", href: "https://m.viptutors.co/" },
    ],
  },
  {
    name: "SELLA",
    accent: "#7c6cf2",
    short: "SELLA",
    year: "2026",
    category: "SIDE PROJECTS",
    desc: "SELLA is a modern sales management platform built for growing businesses. From tracking real-time revenue to managing your full product catalog, SELLA gives your team everything they need to close deals faster and stay on top of every order without the complexity of traditional systems.",
    buttons: [
      { label: "View Design", href: "https://www.figma.com/design/FV9aQX2OJ4LYHAYX6aM8g7/Sella?node-id=0-1&t=UsI8pIxk8kcHprtL-1" },
    ],
  },
  {
    name: "COFFEE CLOCK",
    accent: "#c08552",
    short: "Coffee Clock",
    year: "2026",
    category: "SIDE PROJECTS",
    desc: "Coffee Clock is a modern coffee shop reimagined to enhance both aesthetics and user experience. The redesign focuses on creating a warm, inviting environment that balances comfort and functionality, making it ideal for socializing, working, or relaxing. Key elements include a cohesive visual identity, intuitive layout, and attention to detail in furniture, lighting, and branding. This project demonstrates my ability to merge design, atmosphere, and functionality to create a memorable customer experience.",
    buttons: [
      { label: "View Design", href: "https://www.figma.com/design/3T0rU3qFQcKvgj6KbNiJnh/COFFEE-CLOCK?node-id=412-4320&t=p4XP2Ulb5hrC6kFa-1" },
    ],
  },
  {
    name: "TAKESPOT",
    accent: "#ec4899",
    short: "TakeSpot",
    year: "2026",
    category: "SIDE PROJECTS",
    desc: "TakeSpot is a geolocation-based selfie gallery app that turns real-world locations into shared visual stories. Snap a selfie at a spot, drop it on the map, and join a chain of photos left by everyone who's ever stood in that same place. Every location has its own gallery — a Spot Chain that grows over time as more people visit and contribute. Discover spots near you, explore what others have captured there, and leave your mark for the next person to find. It's not just about the photo. It's about the place, the moment, and the people who were there before you.",
    buttons: [
      { label: "View Design", href: "https://www.figma.com/design/RmR9UTq9As6EPwLdd8auPo/Takespot-Design?node-id=0-1&t=4kr30mKqMylkbTGs-1" },
    ],
  },
  {
    name: "BUKSU SAVE PARKING",
    accent: "#facc15",
    short: "BukSU Save Parking",
    year: "2024",
    category: "SIDE PROJECTS",
    desc: "BukSU Save Parking is a mobile application that allows users to save their parking location and easily navigate back to their parked vehicle using the built-in navigation feature.",
    buttons: [
      { label: "Project Web", href: "https://mercado69.github.io/BUKSU-SAVE-PARKING/" },
      { label: "View Design", href: "https://www.figma.com/design/mA4ZmPUpHXHWpv0meiDvVR/App-Dev-Onboarding?m=auto&t=BO4a8mpli3Vbl4Ca-6" },
    ],
  },
  {
    name: "SHOP GUARD",
    accent: "#10b981",
    short: "Shop Guard",
    year: "2024",
    category: "SIDE PROJECTS",
    desc: "Shopguard is a mobile-friendly application project designed to help users control shopping addiction by tracking spending habits, setting limits, and providing streaks or warnings when users are close to exceeding their set budget, encouraging smarter spending decisions in real time.",
    buttons: [
      { label: "View Design", href: "https://www.figma.com/design/LBL1l5Ka66BuH6zmwP69P4/SHOP-GUARD?m=auto&t=BO4a8mpli3Vbl4Ca-6" },
    ],
  },
  {
    name: "MIX AND MATCH FURNITURES",
    accent: "#e0a458",
    short: "Mix & Match",
    year: "2021",
    category: "SIDE PROJECTS",
    desc: "Mix & Match Furnitures is a proposed online furniture shopping application that allows users to browse and customize furniture based on their personal style, tailor items to their preferences, and receive smarter recommendations by setting their room size for a better fit and layout.",
    buttons: [
      { label: "View Design", href: "https://www.figma.com/design/2Mq5q1j4U1f5jmjbsV9FGr/Mix-and-Match-Furnitures?m=auto&t=BO4a8mpli3Vbl4Ca-6" },
    ],
  },
];

const stackListEl = document.getElementById("stackList");

if (stackListEl) {
  stackListEl.innerHTML = projects
    .map(
      (project, i) => `
        <article class="proj-row" style="--i:${i};">
          ${projectCover(project)}
          <div class="proj-row-inner">
            <div class="proj-copy">
              <div class="proj-meta">
                <span class="proj-category">${project.category}</span>
                <span class="proj-year">${project.year}</span>
              </div>
              <h3 class="proj-title">${project.name}</h3>
              <p class="proj-desc">${project.desc}</p>
              <div class="proj-buttons">
                ${project.buttons
                  .map(
                    (b) => `
                      <a class="proj-btn" href="${b.href}" target="_blank" rel="noopener noreferrer">
                        ${b.label}
                      </a>
                    `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

// ---------- Real resizes only ----------
// Phones fire "resize" all the time while you scroll, because the address bar
// slides in and out. Redoing the layout then makes the page stutter, so these
// handlers only run when the width changes or the height changes a lot
// (rotating the phone, resizing a desktop window).
function onRealResize(fn) {
  let w = window.innerWidth;
  let h = window.innerHeight;
  window.addEventListener("resize", () => {
    const nw = window.innerWidth;
    const nh = window.innerHeight;
    if (nw === w && Math.abs(nh - h) < 160) return;
    w = nw;
    h = nh;
    fn();
  });
}

// ---------- Project stack: positions ----------
// The "Projects" label stays pinned at the top (style.css). Every card sticks
// just below it, each one a little lower than the last, so the cards pile up
// with their step-lines showing. The step between cards shrinks on short
// screens so even the tallest card still fits fully on screen.
function fitProjectStack() {
  const rows = [...document.querySelectorAll(".proj-row")];
  if (!rows.length) return;
  const label = document.querySelector(".projects .eyebrow-left");
  const head = (label ? label.offsetHeight : 64) + 8;
  const vh = window.innerHeight;
  // give every card the height of the tallest one, so each card fully covers
  // the one under it (a taller card underneath would otherwise peek out below)
  rows.forEach((row) => { row.style.minHeight = ""; });
  const tallest = Math.max(...rows.map((r) => r.offsetHeight));
  rows.forEach((row) => { row.style.minHeight = `${tallest}px`; });
  const room = vh - tallest - 16 - head;
  // gap between the stacked lines: half of what fits, so the pile stays tight
  const step = Math.max(4, Math.min(32, room / Math.max(1, rows.length - 1)) / 2);

  const tops = rows.map((row, i) =>
    Math.min(head + i * step, vh - row.offsetHeight - 16)
  );
  // never let a card stick higher than the one after it (keeps the pile tidy)
  for (let i = tops.length - 2; i >= 0; i--) tops[i] = Math.min(tops[i], tops[i + 1]);
  rows.forEach((row, i) => { row.style.top = `${Math.round(tops[i])}px`; });
  // when the folder scrolls away, the end of the list pushes the cards up;
  // a bottom margin equal to each card's distance from the last card's spot
  // makes them all get pushed at the same moment, so the pile leaves as one
  // instead of the lines squashing together
  const lastTop = Math.round(tops[tops.length - 1]);
  // ...and the next card pulls itself back up by the same amount, so the
  // margins cancel out and add no gap between projects while scrolling
  rows.forEach((row, i) => {
    const m = lastTop - Math.round(tops[i]);
    row.style.marginBottom = `${m}px`;
    if (rows[i + 1]) rows[i + 1].style.marginTop = `${-m}px`;
  });
}

let fitStackFrame = 0;
function queueFitProjectStack() {
  cancelAnimationFrame(fitStackFrame);
  fitStackFrame = requestAnimationFrame(fitProjectStack);
}

fitProjectStack();
window.addEventListener("load", queueFitProjectStack);
onRealResize(queueFitProjectStack);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueFitProjectStack);

// ---------- Make entire project card clickable ----------
// Must run AFTER cards are rendered above.
document.querySelectorAll(".proj-row").forEach((card) => {
  const firstBtn = card.querySelector(".proj-btn");
  if (!firstBtn) return;

  card.style.cursor = "pointer";
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "link");
  card.setAttribute(
    "aria-label",
    `Open ${card.querySelector(".proj-title")?.textContent || "project"}`
  );

  const go = () => {
    window.open(firstBtn.href, "_blank", "noopener,noreferrer");
  };

  card.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    go();
  });

  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go();
    }
  });
});

// ---------- Strategy — scroll-driven letter fill ----------
// The section is tall (see .strategy in style.css) and its text stays pinned
// on screen while you scroll through it. Scrolling fills the letters from grey
// to white one by one. The fill trails slightly behind the scroll (easing),
// which gives it a slow, dramatic feel.
const strategySection = document.getElementById("strategy");

if (strategySection) {
  const chars = [];

  strategySection.querySelectorAll(".strategy-text").forEach((p) => {
    const words = p.textContent.trim().split(/\s+/);
    p.setAttribute("aria-label", words.join(" "));
    p.innerHTML = words
      .map((w) => `<span class="word" aria-hidden="true">${[...w].map((c) => `<span class="char">${c}</span>`).join("")}</span>`)
      .join(" ");
    p.querySelectorAll(".char").forEach((c) => chars.push(c));
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SOFT = 8;          // how many letters are mid-fade at once (softer edge)
  const FILL_FROM = 0.04;  // fill starts once the text is pinned…
  const FILL_TO = 0.82;    // …and is complete here, leaving a short pause fully lit
  const EASE = 0.18;       // lower = more delay behind the scroll

  let target = 0;
  let current = 0;
  let running = false;

  // where the section sits on the page, measured once (and again on a real
  // resize) so scrolling never has to ask the browser for layout
  let secTop = 0;
  let travel = 1;
  function measure() {
    secTop = strategySection.getBoundingClientRect().top + window.scrollY;
    travel = strategySection.offsetHeight - window.innerHeight;
  }

  function readTarget() {
    const p = travel > 0 ? Math.min(1, Math.max(0, (window.scrollY - secTop) / travel)) : 1;
    target = Math.min(1, Math.max(0, (p - FILL_FROM) / (FILL_TO - FILL_FROM)));
  }

  // only touch the letters whose brightness actually changes (most frames that
  // is a handful, not every letter in the section)
  const shown = new Array(chars.length).fill(-1);
  function paint(progress) {
    const lit = progress * (chars.length + SOFT);
    for (let i = 0; i < chars.length; i++) {
      const o = Math.min(1, Math.max(0, (lit - i) / SOFT));
      const v = Math.round((0.2 + 0.8 * o) * 100) / 100;
      if (v !== shown[i]) {
        shown[i] = v;
        chars[i].style.opacity = v;
      }
    }
  }

  function tick() {
    current += (target - current) * EASE;
    if (Math.abs(target - current) < 0.001) current = target;
    paint(current);
    if (current !== target) {
      requestAnimationFrame(tick);
    } else {
      running = false;
    }
  }

  function onScroll() {
    readTarget();
    if (target === current) return;   // nothing to change (e.g. far above or below)
    if (reduceMotion) { current = target; paint(current); return; }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  // only follow the scroll while the section is on (or near) the screen; the
  // rest of the time this costs nothing
  let near = true;
  window.addEventListener("scroll", () => { if (near) onScroll(); }, { passive: true });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      onScroll();   // settle on fully lit / unlit when leaving in a hurry
    }, { rootMargin: "200px 0px" }).observe(strategySection);
  }
  onRealResize(() => { measure(); onScroll(); });
  window.addEventListener("load", () => { measure(); onScroll(); });
  // the project stack above changes height after it lays itself out; measure
  // again whenever the page's height changes so the fill stays in step
  if ("ResizeObserver" in window) {
    let lastH = 0;
    new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight;
      if (h !== lastH) { lastH = h; measure(); onScroll(); }
    }).observe(document.body);
  }
  measure();
  readTarget();
  current = target;
  paint(current);
}
document.querySelector('.btn[href="#intro"]').addEventListener('click', function (e) {
  e.preventDefault();
  const el = document.getElementById('intro');
  if (!el) { alert('intro section not found'); return; }
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});


// ---------- Pixel cats (intro column) ----------
const catPlay = document.getElementById("catPlay");

if (catPlay) {
  const CAT_W = 48; // sprite is 24 × 15 pixels drawn at 2px each

  // Pixel art: W white fur, S belly shade, P pink, E blue eye, K pupil, C closed eye
  const COLORS = { W: "#ffffff", S: "#e4e4ec", P: "#ffb3c7", E: "#4fa8ff", K: "#1b3d75", C: "#3a3a46" };

  const art = (rows, cls = "", top = 0, left = 0) => {
    let rects = "";
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; ) {
        let w = 1;
        while (row[x + w] === row[x]) w++;
        if (COLORS[row[x]]) {
          rects += `<rect x="${x + left}" y="${y + top}" width="${w}" height="1" fill="${COLORS[row[x]]}"/>`;
        }
        x += w;
      }
    });
    return cls ? `<g class="${cls}">${rects}</g>` : rects;
  };

  const POSES = {
    run: [
      "...............W.....W..",
      "..W............WP...PW..",
      ".WW...........WWWWWWWWW.",
      "WW...........WWWWWWWWWW.",
      "WW...........WWWWWWWWWWW",
      ".WW..........WWWWWWWWWWW",
      "..WW..WWWWWWWWWWWWWWWWWP",
      "...WWWWWWWWWWWWWWWWWWWW.",
      "...WWWWWWWWWWWWWWWWWWW..",
      "...WWWWWWWWWWWWWWW......",
      "....WWWWWWWWWWWWWW......",
      ".....WSSSSSSSSSW........",
    ],
    sit: [
      "...............W.....W..",
      "...............WP...PW..",
      "..............WWWWWWWWW.",
      ".............WWWWWWWWWW.",
      ".............WWWWWWWWWWW",
      ".............WWWWWWWWWWW",
      ".........WWWWWWWWWWWWWWP",
      "........WWWWWWWWWWWWWWW.",
      ".......WWWWWWWWWWWWWWW..",
      "......WWWWWWWWWWWWW.....",
      "......WWWWWWWWWWWW......",
      ".....WWWWWWWWWWWWW......",
      ".....WWWWWWWWW.WW.......",
      ".....WWWWWWWWW.WW.......",
      "......SSSSSSSS.WWW......",
    ],
    loaf: [
      "........................",
      "........................",
      "........................",
      "........................",
      "...............W.....W..",
      "...............WP...PW..",
      "..............WWWWWWWWW.",
      "......WWWWWWWWWWWWWWWWW.",
      "....WWWWWWWWWWWWWWWWWWW.",
      "...WWWWWWWWWWWWWWWWWWWWW",
      "..WWWWWWWWWWWWWWWWWWWWWP",
      "..WWWWWWWWWWWWWWWWWWWWW.",
      "..WWWWWWWWWWWWWWWWWWWW..",
      "WW.WWWWWWWWWWWWWWWWW....",
      ".WWSSSSSSSSSSSSSSWW.....",
    ],
  };

  // Running legs: stretched out, then gathered under the body
  const LEGS_A = [
    "....WW........WW........",
    "...WW..........WW.......",
    "..WW............WW......",
  ];
  const LEGS_B = [
    ".....WW.....WW..........",
    ".....WW.....WW..........",
    "......WW.....WW.........",
  ];
  // Sitting tail swish
  const TAIL_A = [
    "WW....",
    ".WWWW.",
  ];
  const TAIL_B = [
    "WW....",
    ".W....",
    "..WWW.",
  ];

  // Personalities: Eyes Eyes loves to pounce and chase, Kiki likes naps
  const CATS = {
    kiki: {
      eyes:   { open: { top: 4, left: 19, rows: ["EE", "EK"] }, closed: { top: 9, left: 19, rows: ["CC"] } },
      pounce: 0.3, chase: 0.35, sleepy: 0.35,
    },
    eyes: {
      eyes:   { open: { top: 3, left: 17, rows: ["EE.EE", "EE.EE", "EK.EK"] }, closed: { top: 9, left: 17, rows: ["CC.CC"] } },
      pounce: 0.65, chase: 0.7, sleepy: 0.1,
    },
  };

  const sprite = (cfg) => {
    const eye = (e) => art(e.rows, "", e.top, e.left);
    const pose = (name, extra) => `<g class="cat__pose cat__pose--${name}">${art(POSES[name])}${extra}</g>`;
    return `<span class="cat__body"><svg class="cat__sprite" viewBox="0 0 24 15" width="48" height="30" shape-rendering="crispEdges">` +
      pose("run", eye(cfg.eyes.open) + art(LEGS_A, "cat__legs cat__legs--a", 12) + art(LEGS_B, "cat__legs cat__legs--b", 12)) +
      pose("sit", eye(cfg.eyes.open) + art(TAIL_A, "cat__tail cat__tail--a", 13) + art(TAIL_B, "cat__tail cat__tail--b", 12)) +
      pose("loaf", eye(cfg.eyes.closed)) +
      `</svg></span>`;
  };

  let stageWidth = catPlay.clientWidth;
  window.addEventListener("resize", () => { stageWidth = catPlay.clientWidth; });

  const rand   = (a, b) => a + Math.random() * (b - a);
  const maxX   = () => Math.max(0, stageWidth - CAT_W);
  const clampX = (x) => Math.min(maxX(), Math.max(0, x));

  const cats = [...catPlay.querySelectorAll(".cat")].map((el, i) => {
    el.insertAdjacentHTML("beforeend", sprite(CATS[el.dataset.cat]));
    return { el, cfg: CATS[el.dataset.cat], x: clampX(i * 180), y: 0, dir: i ? -1 : 1, state: "", timer: 0, target: 0, speed: 0, jump: null };
  });
  const partnerOf = (cat) => (cat === cats[0] ? cats[1] : cats[0]);

  function setState(cat, state, timer = 0) {
    cat.state = state;
    cat.timer = timer;
    cat.el.dataset.state = state;
  }

  function face(cat, other) {
    cat.dir = other.x >= cat.x ? 1 : -1;
  }

  function moveTo(cat, x, state) {
    cat.target = clampX(x);
    cat.speed = state === "run" ? rand(110, 150) : rand(28, 40);
    cat.dir = Math.sign(cat.target - cat.x) || cat.dir;
    setState(cat, state);
  }

  // Got pounced on: zoom off to the far side
  function startle(cat, from) {
    const awayRight = cat.x >= from.x;
    const roomAhead = awayRight ? maxX() - cat.x : cat.x;
    const goRight = roomAhead > 80 ? awayRight : !awayRight;
    moveTo(cat, goRight ? maxX() - rand(0, 30) : rand(0, 30), "run");
  }

  function decide(cat) {
    const other = partnerOf(cat);
    const dist = Math.abs(other.x - cat.x);
    const otherResting = ["sit", "loaf", "walk"].includes(other.state);

    if (otherResting && dist > 50 && dist < 220 && Math.random() < cat.cfg.pounce) {
      face(cat, other);
      setState(cat, "crouch", rand(0.6, 1.2));
      return;
    }
    if (other.state === "run" && Math.random() < cat.cfg.chase) {
      const side = Math.sign(other.target - cat.x) || 1;
      moveTo(cat, other.target - side * 44, "run");
      return;
    }

    const r = Math.random();
    if (r < 0.3) {
      moveTo(cat, rand(0, maxX()), "run");
    } else if (r < 0.55) {
      moveTo(cat, cat.x + rand(-140, 140), "walk");
    } else if (r < 1 - cat.cfg.sleepy * 0.5) {
      if (Math.random() < 0.6) face(cat, other);
      setState(cat, "sit", rand(1.4, 3.2));
    } else {
      setState(cat, "loaf", rand(3, 5.5));
    }
  }

  function update(cat, dt) {
    const other = partnerOf(cat);

    if (cat.state === "run" || cat.state === "walk") {
      const step = cat.speed * dt;
      if (Math.abs(cat.target - cat.x) <= step) {
        cat.x = cat.target;
        decide(cat);
      } else {
        cat.x += Math.sign(cat.target - cat.x) * step;
      }
    } else if (cat.state === "crouch") {
      cat.timer -= dt;
      if (cat.timer <= 0) {
        const dist = Math.abs(other.x - cat.x);
        if (dist > 30 && dist < 260) {
          face(cat, other);
          cat.jump = { from: cat.x, to: clampX(other.x - cat.dir * 14), t: 0, dur: 0.55, height: 24 };
          setState(cat, "pounce");
        } else {
          decide(cat);
        }
      }
    } else if (cat.state === "pounce") {
      const j = cat.jump;
      j.t += dt;
      const p = Math.min(1, j.t / j.dur);
      cat.x = j.from + (j.to - j.from) * p;
      cat.y = 4 * j.height * p * (1 - p);
      if (p >= 1) {
        cat.y = 0;
        if (Math.abs(other.x - cat.x) < 50 && other.state !== "pounce") startle(other, cat);
        if (Math.random() < 0.5) setState(cat, "sit", rand(0.8, 1.6));
        else decide(cat);
      }
    } else {
      cat.timer -= dt;
      if (cat.timer <= 0) decide(cat);
    }

    cat.el.style.transform = `translate(${cat.x}px, ${-cat.y}px)`;
    cat.el.classList.toggle("is-left", cat.dir < 0);
  }

  setState(cats[0], "sit", 1.2);
  setState(cats[1], "sit", 2);

  // the cats only play while they are on screen (and the tab is open), so they
  // never take time away from scrolling elsewhere on the page
  let lastFrame = performance.now();
  let frame = 0;
  let onScreen = true;
  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    cats.forEach((cat) => update(cat, dt));
    frame = requestAnimationFrame(tick);
  }
  function play() {
    if (frame || !onScreen || document.hidden) return;
    lastFrame = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      onScreen ? play() : stop();
    }).observe(catPlay);
  }
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));
  play();
}

// ---------- Pause looping animations while off screen ----------
// The cats' little leg/tail loops, the tech logo slider, the cursor demo and
// the status dot pulse all loop forever. While they are scrolled out of view
// they are paused (style.css: .is-offscreen), so the phone only draws what you see.
(function pauseOffscreen() {
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("is-offscreen", !e.isIntersecting));
  });
  document.querySelectorAll(".cat-play, .tech-carousel, .design-demo, .status-dot").forEach((el) => io.observe(el));
})();

// ---------- Hero headline: letter-by-letter reveal ----------
// Wraps each letter of the headline in <span class="char"> (words kept together
// so lines never break mid-word). style.css fades the letters in one by one.
(function splitHeroHeading() {
  const h = document.querySelector(".hero__heading");
  if (!h) return;
  h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
  let i = 0;
  const parts = [];
  h.childNodes.forEach((node) => {
    if (node.nodeName === "BR") { parts.push("<br>"); return; }
    if (node.nodeType !== Node.TEXT_NODE) return;
    const words = node.textContent.trim().split(/\s+/).filter(Boolean);
    words.forEach((word, w) => {
      const chars = [...word]
        .map((c) => `<span class="char" style="--i:${i++}">${c}</span>`)
        .join("");
      parts.push(`<span class="word" aria-hidden="true">${chars}</span>`);
      if (w < words.length - 1) parts.push(" ");
    });
  });
  h.innerHTML = parts.join("");
  h.classList.add("is-split");
})();

// ---------- Reveal on scroll (intro row + certifications) ----------
// As a section scrolls into view, headings slide up from behind an invisible
// edge ("mask") and the rest fades up ("up"), one after another. No blur.
// Once an element has finished revealing, its reveal styles are removed so
// its own hover transitions work exactly as before.
// Styles: "Scroll reveal" in style.css.
function revealOnScroll(section, items) {
  if (!section) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const els = [];
  // items: [selector, style, delay in seconds, extra delay per match]
  items.forEach(([sel, style, delay, step = 0]) => {
    section.querySelectorAll(sel).forEach((el, n) => {
      const d = delay + Math.min(n, 5) * step;
      el.dataset.reveal = style;
      el.style.setProperty("--rd", `${d}s`);
      el._revealDone = (d + 1.2) * 1000;
      els.push(el);
    });
  });

  function reveal(el) {
    if (el._revealed) return;
    el._revealed = true;
    el.classList.add("is-in");
    setTimeout(() => {
      el.removeAttribute("data-reveal");
      el.classList.remove("is-in");
      el.style.removeProperty("--rd");
    }, el._revealDone);
  }

  if (!("IntersectionObserver" in window)) { els.forEach(reveal); return; }

  // reveal each element once its top comes 12% up from the bottom of the
  // screen. The browser watches for this itself, so scrolling stays free.
  // Cards scrolled sideways out of a carousel never count as "on screen", so
  // they watch their carousel box instead and reveal together with it.
  const watchers = new Map();
  els.forEach((el) => {
    const box = el.closest(".cert-carousel") || el;
    if (!watchers.has(box)) watchers.set(box, []);
    watchers.get(box).push(el);
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // on screen, or already scrolled past (e.g. after jumping to a section)
      if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) return;
      io.unobserve(entry.target);
      watchers.get(entry.target).forEach(reveal);
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  watchers.forEach((_, box) => io.observe(box));

  // at the very bottom of the page, reveal whatever is left (on short phone
  // screens the last footer line can never scroll up past that line)
  const end = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    els.forEach(reveal);
    end.disconnect();
  });
  end.observe(pageEnd());
}

// a 1px marker at the very end of the page (shared by every reveal group)
function pageEnd() {
  let el = document.getElementById("pageEnd");
  if (!el) {
    el = document.createElement("div");
    el.id = "pageEnd";
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = "height:1px;margin-top:-1px;pointer-events:none;";
    document.body.appendChild(el);
  }
  return el;
}

revealOnScroll(document.getElementById("intro"), [
  [".intro-col__heading", "mask", 0],
  [".intro-col__text", "up", 0.12],
  [".intro-col .btn", "up", 0.22],
  [".cat-play", "up", 0.4],
  ['.experience-col [data-field="role"]', "mask", 0.15],
  ['.experience-col [data-field="desc"]', "up", 0.27],
  ['.experience-col [data-field="meta"]', "up", 0.37],
  [".experience-col__controls", "up", 0.47],
  [".dev-col__heading", "mask", 0.3],
  [".dev-col__text", "up", 0.42],
  [".tech-carousel", "up", 0.52],
  [".design-demo", "up", 0.52],
]);

// the certificate cards are built by modalcertificate.js once the page is ready
function revealCertifications() {
  revealOnScroll(document.getElementById("certifications"), [
    [".section-label", "mask", 0],
    [".certificate-card", "up", 0.12, 0.1],
    [".cert-controls", "up", 0.5],
  ]);
}
// footer: each line slides up in turn, then the email fades up
revealOnScroll(document.querySelector(".site-footer"), [
  [".footer-line", "mask", 0, 0.15],
  [".footer-email", "up", 0.4],
]);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => setTimeout(revealCertifications, 0));
} else {
  revealCertifications();
}

// ---------- Back to top ----------
(function backToTop() {
  const btn = document.getElementById("toTop");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    btn.blur();
  });
})();
