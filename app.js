/* ============================================================
   app.js — Sarmad Farid Portfolio
   Fixes: hero stats removed | about card cleaned | marquee real icons
          | social links with brand icons | typography balanced
============================================================ */

/* ── Cursor ─────────────────────────────────────────────── */
(function initCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;
  let mx = 0,
    my = 0,
    rx = 0,
    ry = 0;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate(${mx - 3}px,${my - 3}px)`;
  });
  (function loop() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(${rx - 15}px,${ry - 15}px)`;
    requestAnimationFrame(loop);
  })();
  function addHoverExpand(root) {
    (root || document)
      .querySelectorAll("a,button,.project-card,.stack-chip,.contact-link")
      .forEach((el) => {
        if (el.dataset.ci) return;
        el.dataset.ci = "1";
        el.addEventListener("mouseenter", () => {
          ring.style.width = "50px";
          ring.style.height = "50px";
          ring.style.opacity = "0.75";
        });
        el.addEventListener("mouseleave", () => {
          ring.style.width = "30px";
          ring.style.height = "30px";
          ring.style.opacity = "0.45";
        });
      });
  }
  window.__addCursorHover = addHoverExpand;
  addHoverExpand(document);
})();

/* ── Hero particles ─────────────────────────────────────── */
function initParticles() {
  const c = document.getElementById("heroParticles");
  if (!c) return;
  for (let i = 0; i < 26; i++) {
    const p = document.createElement("div");
    p.className = "hero-particle";
    p.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${1.5 + Math.random() * 2.5}px;height:${1.5 + Math.random() * 2.5}px;animation-delay:${Math.random() * 7}s;animation-duration:${5 + Math.random() * 6}s;opacity:${0.07 + Math.random() * 0.18};`;
    c.appendChild(p);
  }
}

/* ── Navbar ─────────────────────────────────────────────── */
(function initNav() {
  const navbar = document.getElementById("navbar");
  const sections = [
    "hero",
    "about",
    "stack",
    "projects",
    "experience",
    "contact",
  ];
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    let cur = "hero";
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 130) cur = id;
    });
    links.forEach((a) =>
      a.classList.toggle(
        "active",
        a.getAttribute("href").replace("#", "") === cur,
      ),
    );
  });
  document
    .getElementById("hamburger")
    .addEventListener("click", () =>
      document.getElementById("mobileMenu").classList.toggle("open"),
    );
})();
window.closeMobileMenu = () =>
  document.getElementById("mobileMenu").classList.remove("open");

/* ── Scroll reveal ──────────────────────────────────────── */
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.08 },
);

function observeReveal(root) {
  (root || document)
    .querySelectorAll(".reveal")
    .forEach((el) => revealObs.observe(el));
}

/* ── Typed text ─────────────────────────────────────────── */
function initTyped(roles) {
  if (!roles?.length) return;
  const el = document.getElementById("typedText");
  if (!el) return;
  let ri = 0,
    ci = 0,
    del = false;
  function tick() {
    const w = roles[ri];
    el.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
    if (!del && ci === w.length) {
      del = true;
      setTimeout(tick, 1800);
      return;
    }
    if (del && ci === 0) {
      del = false;
      ri = (ri + 1) % roles.length;
    }
    setTimeout(tick, del ? 38 : 72);
  }
  setTimeout(tick, 1400);
}

/* ── Contact form ───────────────────────────────────────── */
window.handleFormSubmit = function (btn) {
  const name = document.getElementById("formName").value.trim();
  const email = document.getElementById("formEmail").value.trim();
  const message = document.getElementById("formMessage").value.trim();
  if (!name || !email || !message) {
    btn.textContent = "⚠ Fill all fields";
    Object.assign(btn.style, {
      background: "#F59E0B",
      borderColor: "#F59E0B",
      color: "#060912",
    });
    setTimeout(() => {
      btn.textContent = "→ Send Message";
      btn.style.background = btn.style.borderColor = btn.style.color = "";
    }, 2000);
    return;
  }
  window.location.href = `mailto:sarmadfarid0@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + "\n\nFrom: " + email)}`;
};

/* ============================================================
   RENDERERS
============================================================ */

/* ── Hero ───────────────────────────────────────────────── */
function renderHero(hero, meta) {
  if (hero.description)
    document.getElementById("heroDesc").innerHTML = hero.description;
  if (hero.statusText)
    document.getElementById("heroStatusText").textContent = hero.statusText;
  if (meta.cv) {
    const b = document.getElementById("heroCvBtn");
    if (b) b.href = meta.cv;
  }
  // Hero stats deliberately removed — div no longer in HTML
}

/* ── Marquee ─────────────────────────────────────────────
   Services row: Lucide icons + bigger professional badges
   Tech icons row: real brand logos from simpleicons.org CDN
================================================================ */
function renderMarquee(services, techIcons) {
  // Service → Lucide icon name
  const svcIconMap = {
    "Android Development": "smartphone",
    "iOS Development": "smartphone",
    "Flutter Development": "zap",
    "Build Scalable Apps": "layers",
    "Clean Architecture": "layout-template",
    "Firebase Integration": "flame",
    "REST API Integration": "network",
    "UI/UX Implementation": "palette",
  };

  const svcEl = document.getElementById("marqueeServices");
  if (svcEl && services) {
    const svcHtml = services
      .map(
        (s) => `
      <span class="msvc-badge">
        <i data-lucide="${svcIconMap[s] || "code-2"}" class="msvc-icon"></i>
        <span>${s}</span>
      </span>`,
      )
      .join("");
    svcEl.innerHTML = svcHtml + svcHtml + svcHtml;
  }

  // Tech icon → simpleicons slug (color white on dark bg)
  const techSlugMap = {
    Flutter: "flutter",
    Dart: "dart",
    Firebase: "firebase",
    "VS Code": "visualstudiocode",
    Android: "android",
    Git: "git",
    GitHub: "github",
    Figma: "figma",
    Stripe: "stripe",
    "Google Maps": "googlemaps",
  };

  const iconEl = document.getElementById("marqueeIcons");
  if (iconEl && techIcons) {
    const techHtml = techIcons
      .map((t) => {
        const slug =
          techSlugMap[t.name] || t.name.toLowerCase().replace(/\s+/g, "");
        return `<span class="mtech-badge">
        <img src="https://cdn.simpleicons.org/${slug}/00E5FF"
             class="mtech-img" alt="${t.name}" loading="lazy"
             onerror="this.style.opacity='0.3'"/>
        <span>${t.name}</span>
      </span>`;
      })
      .join("");
    iconEl.innerHTML = techHtml + techHtml + techHtml;
  }
}

/* ── About ───────────────────────────────────────────────
   Card: no tags, no project count, no stat floats
   Shows: avatar | name | role | Open to Work badge | social links | location
================================================================ */
function renderAbout(about) {
  const socialLinks = [
    {
      label: "Email",
      slug: "gmail",
      lucide: null,
      url: "mailto:sarmadfarid0@gmail.com",
      display: "sarmadfarid0@gmail.com",
    },
    {
      label: "LinkedIn",
      slug: "linkedin",
      lucide: null,
      url: "https://www.linkedin.com/in/sarmad-farid-5989b2342/",
      display: "linkedin.com/in/sarmad-farid",
      ext: true,
    },
    {
      label: "GitHub",
      slug: "github",
      lucide: null,
      url: "https://github.com/SarmadFarid",
      display: "github.com/SarmadFarid",
      ext: true,
    },
    {
      label: "WhatsApp",
      slug: "whatsapp",
      lucide: null,
      url: "https://wa.me/923221936005",
      display: "+92 322 1936005",
      ext: true,
    },
    {
      label: "Instagram",
      slug: "instagram",
      lucide: null,
      url: "https://www.instagram.com/prince_337_?igsh=MXc0OG8xeG9pczM2dw==",
      display: "@sarmadfarid",
      ext: true,
    },
  ];

  const visual = document.getElementById("aboutVisual");
  if (visual) {
    visual.innerHTML = `
      <div class="about-card">
        <div class="about-avatar">${about.avatar}</div>
        <div class="about-card-name">${about.name}</div>
        <div class="about-card-role">${about.roleTag}</div>

        <div class="about-open-badge">
          <span class="open-dot"></span>
          Open to Work
        </div>

        <div class="about-socials">
          ${socialLinks
            .map(
              (l) => `
            <a href="${l.url}" ${l.ext ? 'target="_blank" rel="noopener"' : ""} class="about-social-link" title="${l.label}">
              <img src="https://cdn.simpleicons.org/${l.slug}/A0B0CC"
                   class="social-brand-icon" alt="${l.label}" loading="lazy"
                   onerror="this.style.display='none'"/>
              <span class="social-link-label">${l.label}</span>
            </a>
          `,
            )
            .join("")}
        </div>

        <div class="about-card-footer">
          <i data-lucide="map-pin" style="width:13px;height:13px;color:var(--accent);flex-shrink:0;"></i>
          <span>Sahiwal, Punjab, Pakistan</span>
        </div>
      </div>
    `;
  }

  const text = document.getElementById("aboutText");
  if (text) {
    text.innerHTML = `
      <p class="section-label reveal">
        <i data-lucide="user-check" class="label-icon"></i>
        ${about.sectionLabel}
      </p>
      <h2 class="section-title reveal reveal-delay-1">${about.title.replace("\n", "<br>")}</h2>
      ${about.subtitle
        .map(
          (para, i) => `
        <p class="section-subtitle reveal reveal-delay-${i + 2}">${para}</p>
      `,
        )
        .join("")}
      <div class="about-info reveal reveal-delay-3">
        ${about.info
          .map(
            (item) => `
          <div class="about-info-row">
            <span class="info-key">// ${item.key}</span>
            <span class="info-val">
              ${
                item.link
                  ? `<a href="${item.link}" ${!item.link.startsWith("mailto:") ? ' target="_blank" rel="noopener"' : ""}>${item.val}</a>`
                  : item.val
              }
            </span>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
  }
}

/* ── Tech Stack ─────────────────────────────────────────── */
function renderStack() {
  const grid = document.getElementById("stackGrid");
  if (!grid) return;
  const cats = [
    {
      icon: "zap",
      title: "Core",
      chips: ["Flutter", "Dart", "OOP", "Data Structures"],
    },
    {
      icon: "refresh-cw",
      title: "State Management",
      chips: ["GetX", "Provider", "Riverpod"],
    },
    {
      icon: "layout-template",
      title: "Architecture",
      chips: [
        "Clean Architecture",
        "MVVM",
        "Repository Pattern",
        "Dependency Injection",
      ],
    },
    {
      icon: "flame",
      title: "Firebase",
      chips: ["Firestore", "Authentication", "Cloud Messaging", "Storage"],
    },
    {
      icon: "network",
      title: "Networking",
      chips: ["Dio", "REST APIs", "http", "Hive", "SharedPreferences"],
    },
    {
      icon: "map-pin",
      title: "Integrations",
      chips: ["Google Maps SDK", "Marker Clustering", "Stripe Payments"],
    },
    {
      icon: "video",
      title: "Media",
      chips: [
        "Video Processing",
        "Frame Extraction",
        "Path Provider",
        "Gallery API",
      ],
    },
    {
      icon: "palette",
      title: "UI & Tools",
      chips: ["ScreenUtil", "Shimmer", "Animations", "Figma", "Git"],
    },
  ];
  grid.innerHTML = cats
    .map(
      (cat, i) => `
    <div class="stack-cat reveal reveal-delay-${(i % 3) + 1}">
      <div class="stack-cat-header">
        <div class="stack-cat-icon-wrap"><i data-lucide="${cat.icon}"></i></div>
        <span class="stack-cat-title">${cat.title}</span>
      </div>
      <div class="stack-chips">
        ${cat.chips.map((c) => `<span class="stack-chip"><i data-lucide="check" style="width:10px;height:10px;color:var(--accent);opacity:0.6;"></i>${c}</span>`).join("")}
      </div>
    </div>`,
    )
    .join("");
}

/* ── Projects ───────────────────────────────────────────── */
function renderProjects(projects) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  grid.innerHTML = projects
    .map((p, i) => {
      const img = p.images?.[0] || "";
      const tags = (p.tags || []).slice(0, 4);
      const delay = (i % 3) + 1;
      return `
      <div class="project-card reveal reveal-delay-${delay}">
        <div class="card-image-wrap">
          ${
            img
              ? `<img src="${img}" alt="${p.title}" class="card-image" loading="lazy"
                onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"/>
               <div class="card-placeholder" style="display:none;"><span class="placeholder-icon">◈</span><span class="placeholder-label">Preview soon</span></div>`
              : `<div class="card-placeholder"><span class="placeholder-icon">◈</span><span class="placeholder-label">Preview soon</span></div>`
          }
          <div class="card-overlay">
            <div class="overlay-btns">
              <a href="project.html?id=${p.id}" class="overlay-btn primary-btn">
                <i data-lucide="eye"></i> View Details
              </a>
              ${
                (p.links || []).find((l) => l.label === "GitHub")
                  ? `<a href="${p.links[0].url}" target="_blank" rel="noopener" class="overlay-btn ghost-btn">
                    <img src="https://cdn.simpleicons.org/github/ffffff" width="13" height="13" alt="GitHub" style="filter:brightness(0.85)"/>
                    GitHub
                  </a>`
                  : ""
              }
            </div>
          </div>
          ${p.status ? `<div class="card-status-badge">${p.status}</div>` : ""}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="card-num">// ${String(i + 1).padStart(2, "0")}</span>
            <span class="card-arrow">→</span>
          </div>
          <h3 class="card-title">${p.title}</h3>
          ${p.subtitle ? `<p class="card-subtitle">${p.subtitle}</p>` : ""}
          <p class="card-desc">${p.shortDesc || ""}</p>
          <div class="card-tags">${tags.map((t) => `<span class="card-tag">${t}</span>`).join("")}</div>
        </div>
      </div>`;
    })
    .join("");
}

/* ── Experience ─────────────────────────────────────────── */
function renderExperience(experience) {
  const container = document.getElementById("expContainer");
  if (!container) return;
  container.insertAdjacentHTML(
    "beforeend",
    experience
      .map(
        (exp, i) => `
    <div class="timeline-item reveal${i > 0 ? ` reveal-delay-${i}` : ""}">
      <div class="timeline-dot ${exp.current ? "" : "muted"}"></div>
      <div class="timeline-card">
        <div class="timeline-header">
          <div class="timeline-title">${exp.title}</div>
          <div class="timeline-period">${exp.period}</div>
        </div>
        <div class="timeline-company">${exp.company} · ${exp.location}</div>
        <div class="timeline-bullets">
          ${exp.bullets.map((b) => `<div class="timeline-bullet"><span class="bullet-icon">▸</span>${b}</div>`).join("")}
        </div>
      </div>
    </div>`,
      )
      .join(""),
  );
}

/* ── Contact ─────────────────────────────────────────────── */
function renderContact(contact) {
  const el = document.getElementById("contactInfo");
  if (!el) return;
  const brandMap = { Email: "gmail", GitHub: "github", LinkedIn: "linkedin" };
  el.innerHTML = `
    <p class="contact-intro">${contact.intro}</p>
    <div class="contact-links">
      ${contact.links
        .map((l) => {
          const slug = brandMap[l.label];
          const iconHtml = slug
            ? `<img src="https://cdn.simpleicons.org/${slug}/00E5FF" width="17" height="17" alt="${l.label}" style="display:block;" loading="lazy"/>`
            : `<i data-lucide="phone" style="width:16px;height:16px;"></i>`;
          return `
          <a href="${l.url}" ${l.external ? 'target="_blank" rel="noopener"' : ""} class="contact-link">
            <div class="contact-link-icon">${iconHtml}</div>
            <div>
              <span class="contact-link-label">// ${l.label}</span>
              <span class="contact-link-val">${l.display}</span>
            </div>
          </a>`;
        })
        .join("")}
    </div>`;
}

/* ── Footer ─────────────────────────────────────────────── */
function renderFooter(meta) {
  const el = document.getElementById("footerSocials");
  if (!el) return;
  el.innerHTML = `
    <a href="${meta.github}"   target="_blank" rel="noopener" class="footer-social" title="GitHub">
      <img src="https://cdn.simpleicons.org/github/546480" width="15" height="15" alt="GitHub"/>
    </a>
    <a href="${meta.linkedin}" target="_blank" rel="noopener" class="footer-social" title="LinkedIn">
      <img src="https://cdn.simpleicons.org/linkedin/546480" width="15" height="15" alt="LinkedIn"/>
    </a>
    <a href="mailto:${meta.email}" class="footer-social" title="Email">
      <i data-lucide="mail" style="width:15px;height:15px;"></i>
    </a>`;
}

/* ── Boot ────────────────────────────────────────────────── */
async function boot() {
  let data;
  try {
    const res = await fetch("data.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch (err) {
    console.error("[Portfolio] Failed to load data.json:", err);
    return;
  }

  initParticles();
  initTyped((data.hero || {}).typedRoles);
  renderHero(data.hero || {}, data.meta || {});
  renderMarquee(data.services || [], data.techIcons || []);
  renderAbout(data.about || {});
  renderStack(data.skills || []);
  renderProjects(data.projects || []);
  renderExperience(data.experience || []);
  renderContact(data.contact || {});
  renderFooter(data.meta || {});

  if (window.lucide) lucide.createIcons();
  observeReveal(document);
  if (window.__addCursorHover) window.__addCursorHover(document);
}

document.addEventListener("DOMContentLoaded", boot);
