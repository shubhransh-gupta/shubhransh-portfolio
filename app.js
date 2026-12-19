/* ═══════════════════════════════════════════════════
   SHUBHRANSH OS — Interactive Window Manager & Apps
   Co-designed with Sayana Chand.K (schand-k)
   ═══════════════════════════════════════════════════ */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  let zCounter = 20;
  let isPoweredOn = true;
  let soundEnabled = false;
  let audioCtx = null;
  let bootTimers = [];
  let deckTimer = null;
  let deckIndex = 0;
  let deckPlaying = false;

  const biosOverlay = document.getElementById("bios-overlay");
  const biosLines = document.getElementById("bios-lines");
  const welcomeOverlay = document.getElementById("welcome-overlay");
  const shutdownOverlay = document.getElementById("shutdown-overlay");
  const poweroffOverlay = document.getElementById("poweroff-overlay");
  const desktopEl = document.getElementById("os-desktop");
  const startBtn = document.getElementById("start-btn");
  const startMenu = document.getElementById("start-menu");
  const taskTabs = document.getElementById("task-tabs");
  const osToast = document.getElementById("os-toast");
  const powerLed = document.getElementById("power-led");
  const ledLabel = document.getElementById("led-label");

  /* ─── Subtle WebAudio Synth (Muted by default) ─── */
  function beep(freq = 520, dur = 0.045, type = "square") {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.value = 0.04;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ─── Boot & Power Sequence ─── */
  function clearBootTimers() {
    bootTimers.forEach((t) => clearTimeout(t));
    bootTimers = [];
  }

  function finishBootToDesktop() {
    clearBootTimers();
    biosOverlay.classList.add("hidden");
    welcomeOverlay.classList.add("hidden");
    shutdownOverlay.classList.add("hidden");
    poweroffOverlay.classList.add("hidden");
    desktopEl.classList.remove("crt-collapsing");
    isPoweredOn = true;
    powerLed.classList.remove("off");
    ledLabel.textContent = "ONLINE";
    openApp("resume");
    bootTimers.push(
      setTimeout(() => {
        osToast.classList.remove("hidden");
        bootTimers.push(
          setTimeout(() => {
            osToast.classList.add("hidden");
          }, 5500)
        );
      }, 900)
    );
  }

  function runBootSequence() {
    clearBootTimers();
    isPoweredOn = true;
    powerLed.classList.remove("off");
    ledLabel.textContent = "BOOTING";
    biosLines.innerHTML = "";
    desktopEl.classList.remove("crt-collapsing");
    poweroffOverlay.classList.add("hidden");
    shutdownOverlay.classList.add("hidden");
    welcomeOverlay.classList.add("hidden");
    biosOverlay.classList.remove("hidden");

    const lines = [
      { text: "CPU: Apple M-Series / Swift 6 Runtime @ 60fps OK", cls: "" },
      { text: "Memory Check: 50M+ DAU Scale · 99.6% Crash-Free Sessions OK", cls: "green" },
      { text: "Loading Career.SYS (Pocket FM -> Navi -> MakeMyTrip -> Nuclei)...", cls: "" },
      { text: "Mounting OpenSource.DRV (Apple Swift, Google OSV, AppLovin, Fastlane)...", cls: "yellow" },
      { text: "Design Credits: Sayana Chand.K (@schand-k) + Ishant Periwal template", cls: "" },
      { text: "C:\\> LAUNCH_RESUME_OS.EXE", cls: "green" }
    ];

    lines.forEach((item, i) => {
      bootTimers.push(
        setTimeout(() => {
          const div = document.createElement("div");
          div.className = "bios-line " + item.cls;
          div.textContent = item.text;
          biosLines.appendChild(div);
          beep(320 + i * 65, 0.03);
        }, i * 240)
      );
    });

    bootTimers.push(
      setTimeout(() => {
        biosOverlay.classList.add("hidden");
        welcomeOverlay.classList.remove("hidden");
        beep(660, 0.1, "sine");
      }, 1750)
    );

    bootTimers.push(setTimeout(finishBootToDesktop, 2550));
  }

  function shutDownSystem() {
    if (!isPoweredOn) {
      runBootSequence();
      return;
    }
    clearBootTimers();
    closeStartMenu();
    osToast.classList.add("hidden");
    isPoweredOn = false;
    beep(240, 0.14, "sawtooth");
    shutdownOverlay.classList.remove("hidden");
    ledLabel.textContent = "STANDBY";

    bootTimers.push(
      setTimeout(() => {
        shutdownOverlay.classList.add("hidden");
        desktopEl.classList.add("crt-collapsing");
      }, 850)
    );

    bootTimers.push(
      setTimeout(() => {
        poweroffOverlay.classList.remove("hidden");
        powerLed.classList.add("off");
        ledLabel.textContent = "OFF";
      }, 1450)
    );
  }

  /* ─── Window Manager ─── */
  function focusWindow(win) {
    document.querySelectorAll(".os-window").forEach((w) => w.classList.remove("focused"));
    win.classList.add("focused");
    win.style.zIndex = String(++zCounter);
    const appId = win.id.replace("win-", "");
    document.querySelectorAll(".top-nav .nav-pill[data-app]").forEach((p) => {
      p.classList.toggle("active", p.dataset.app === appId);
    });
    renderTaskbar();
  }

  function openApp(appId) {
    const win = document.getElementById("win-" + appId);
    if (!win) return;
    closeStartMenu();
    if (!isPoweredOn) finishBootToDesktop();
    win.classList.add("open");
    win.dataset.minimized = "false";
    focusWindow(win);
    beep(580, 0.03);
    if (appId === "github" && !window.__ghLoaded) loadGitHubRepos();
    if (appId === "medium" && !window.__medLoaded) loadMediumPosts();
  }

  function closeWindow(win) {
    win.classList.remove("open", "focused");
    win.dataset.minimized = "false";
    if (win.id === "win-deck") stopDeckPlay();
    beep(340, 0.03);
    renderTaskbar();
  }

  function minimizeWindow(win) {
    win.classList.remove("open", "focused");
    win.dataset.minimized = "true";
    beep(420, 0.03);
    renderTaskbar();
  }

  function toggleMaximize(win) {
    win.classList.toggle("maximized");
    focusWindow(win);
    beep(620, 0.03);
  }

  function renderTaskbar() {
    taskTabs.innerHTML = "";
    document.querySelectorAll(".os-window").forEach((win) => {
      const isOpen = win.classList.contains("open");
      const isMin = win.dataset.minimized === "true";
      if (!isOpen && !isMin) return;
      const btn = document.createElement("button");
      btn.className = "task-tab" + (win.classList.contains("focused") && isOpen ? " active" : "");
      btn.innerHTML = `<span>${win.dataset.icon}</span><span>${esc(win.dataset.title)}</span>`;
      btn.addEventListener("click", () => {
        if (isOpen && win.classList.contains("focused")) {
          minimizeWindow(win);
        } else {
          win.classList.add("open");
          win.dataset.minimized = "false";
          focusWindow(win);
        }
      });
      taskTabs.appendChild(btn);
    });
  }

  function enableDragging(win) {
    const bar = win.querySelector(".win-titlebar");
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".win-btn") || win.classList.contains("maximized")) return;
      dragging = true;
      focusWindow(win);
      startX = e.clientX;
      startY = e.clientY;
      origLeft = win.offsetLeft;
      origTop = win.offsetTop;
      bar.setPointerCapture(e.pointerId);
    });

    bar.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const layer = document.getElementById("windows-layer");
      const maxLeft = Math.max(0, layer.clientWidth - 100);
      const maxTop = Math.max(0, layer.clientHeight - 48);
      const nextLeft = Math.min(maxLeft, Math.max(-40, origLeft + (e.clientX - startX)));
      const nextTop = Math.min(maxTop, Math.max(0, origTop + (e.clientY - startY)));
      win.style.left = nextLeft + "px";
      win.style.top = nextTop + "px";
    });

    bar.addEventListener("pointerup", () => {
      dragging = false;
    });
  }

  /* ─── Start Menu ─── */
  function toggleStartMenu() {
    const open = startMenu.classList.toggle("open");
    startBtn.classList.toggle("open", open);
    startBtn.setAttribute("aria-expanded", String(open));
    beep(open ? 500 : 380, 0.03);
  }

  function closeStartMenu() {
    startMenu.classList.remove("open");
    startBtn.classList.remove("open");
    startBtn.setAttribute("aria-expanded", "false");
  }

  /* ─── App 1: Resume Viewer ─── */
  function renderResumeApp(activeTab = "overview") {
    const body = document.getElementById("resume-body");
    const p = DATA.profile;

    const toolbar = `
      <div class="retro-toolbar">
        <div class="tab-group">
          <button class="retro-tab ${activeTab === "overview" ? "active" : ""}" data-rtab="overview">Overview &amp; Exp</button>
          <button class="retro-tab ${activeTab === "oss" ? "active" : ""}" data-rtab="oss">OSS &amp; Skills</button>
          <button class="retro-tab ${activeTab === "projects" ? "active" : ""}" data-rtab="projects">Projects &amp; Edu</button>
          <button class="retro-tab ${activeTab === "pdf" ? "active" : ""}" data-rtab="pdf">PDF View</button>
        </div>
        <div class="tab-group">
          <a class="retro-cta" href="${p.resumePdf}" target="_blank" rel="noopener">⬇ PDF</a>
        </div>
      </div>`;

    let content = "";

    if (activeTab === "overview") {
      content = `
        <div class="app-pad">
          <div class="resume-banner">
            <div>
              <h2>${esc(p.name)}</h2>
              <p>${esc(p.role)} at ${esc(p.company)} · ${esc(p.location)} · ${esc(p.phone)}</p>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <a class="retro-cta" style="background:var(--theme-green);color:#000" href="mailto:${p.email}">✉ Email</a>
              <a class="retro-cta secondary" href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>
              <a class="retro-cta secondary" href="${p.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
            </div>
          </div>

          <div class="stats-row">
            ${DATA.stats.map((s) => `<div class="stat-tile"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join("")}
          </div>

          <h3 class="sec-heading"><span>Work Experience</span><span style="font-size:15px">4 Chapters</span></h3>
          ${DATA.experience
            .map(
              (exp) => `
            <div class="exp-card">
              <div class="exp-head">
                <div class="exp-company">${esc(exp.company)} <span class="exp-badge">${esc(exp.badge)}</span></div>
                <span class="exp-period">${esc(exp.period)}</span>
              </div>
              <div class="exp-role">${esc(exp.role)} · ${esc(exp.location)}</div>
              <ul>${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
              <div class="tag-row">${exp.tags.map((t) => `<span class="tag-chip">${esc(t)}</span>`).join("")}</div>
            </div>`
            )
            .join("")}
        </div>`;
    } else if (activeTab === "oss") {
      content = `
        <div class="app-pad">
          <h3 class="sec-heading" style="margin-top:0"><span>Open Source Collaborations</span><span style="font-size:15px">Upstream PRs</span></h3>
          ${DATA.openSource
            .map(
              (o) => `
            <div class="exp-card">
              <div class="exp-head">
                <div class="exp-company">${esc(o.org)}</div>
                <span class="exp-period">${esc(o.period)}</span>
              </div>
              <div class="exp-role">${esc(o.summary)}</div>
              <ul>${o.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
              <div class="tag-row">
                ${o.prs.map((pr) => `<a class="tag-chip" href="${pr.url}" target="_blank" rel="noopener">${esc(pr.label)} ↗</a>`).join("")}
              </div>
            </div>`
            )
            .join("")}

          <h3 class="sec-heading"><span>Technical Skills</span><span style="font-size:15px">Stack Matrix</span></h3>
          <div class="grid-2">
            ${DATA.skills
              .map(
                (sk) => `
              <div class="exp-card" style="margin-bottom:0">
                <div class="exp-company" style="margin-bottom:6px">${esc(sk.title)}</div>
                <div class="tag-row" style="margin-top:0">
                  ${sk.items.map((it) => `<span class="tag-chip">${esc(it)}</span>`).join("")}
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>`;
    } else if (activeTab === "projects") {
      const edu = DATA.education;
      content = `
        <div class="app-pad">
          <h3 class="sec-heading" style="margin-top:0">
            <span>Featured Systems &amp; Projects</span>
            <button class="retro-tab" id="jump-github-repos">Scroll All GitHub Repos →</button>
          </h3>
          <div class="grid-2">
            ${DATA.featuredProjects
              .map(
                (pr) => `
              <div class="exp-card" style="display:flex;flex-direction:column;justify-content:space-between;margin-bottom:0">
                <div>
                  <div class="exp-company">${esc(pr.name)}</div>
                  <div class="exp-role">${esc(pr.subtitle)}</div>
                  <p style="font-size:12px;line-height:1.45;margin-bottom:8px">${esc(pr.desc)}</p>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <a class="tag-chip" href="${pr.url}" target="_blank" rel="noopener">GitHub ↗</a>
                  ${pr.live ? `<a class="tag-chip" href="${pr.live}" target="_blank" rel="noopener" style="background:var(--theme-green)">Live ↗</a>` : ""}
                </div>
              </div>`
              )
              .join("")}
          </div>

          <h3 class="sec-heading"><span>Education &amp; Awards</span></h3>
          <div class="exp-card">
            <div class="exp-head">
              <div class="exp-company">${esc(edu.school)}</div>
              <span class="exp-period">${esc(edu.period)}</span>
            </div>
            <div class="exp-role">${esc(edu.degree)} | GPA: ${esc(edu.gpa)} · ${esc(edu.location)}</div>
            <ul>${edu.awards.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
          </div>

          <div class="exp-card" style="background:var(--tooltip-bg)">
            <div class="exp-company">Design Credits &amp; Inspiration</div>
            <p style="font-size:12px;line-height:1.5;margin-top:4px">
              Revamp co-authored with <strong><a href="${p.designCredit.url}" target="_blank" rel="noopener">${esc(p.designCredit.name)} (@${esc(p.designCredit.handle)})</a></strong>.
              Visual CRT monitor &amp; retro desktop OS inspired by <a href="${p.designCredit.reference}" target="_blank" rel="noopener">Ishant Periwal on Wall of Portfolios</a>.
            </p>
          </div>
        </div>`;
    } else if (activeTab === "pdf") {
      content = `
        <div class="app-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">
            <span style="font-family:var(--font-os);font-size:18px">Embedded PDF: ${esc(p.resumePdf)}</span>
            <a class="retro-cta" href="${p.resumePdf}" target="_blank" rel="noopener">Open in New Tab ↗</a>
          </div>
          <iframe class="pdf-frame" src="${p.resumePdf}" title="Shubhransh Gupta Resume PDF"></iframe>
        </div>`;
    }

    body.innerHTML = toolbar + content;
    body.querySelectorAll("[data-rtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep(540, 0.025);
        renderResumeApp(btn.dataset.rtab);
      });
    });
    const jumpGh = body.querySelector("#jump-github-repos");
    if (jumpGh) jumpGh.addEventListener("click", () => openApp("github"));
  }

  /* ─── App 2: Resume Deck (Replaces Video/Audio Player) ─── */
  function stopDeckPlay() {
    deckPlaying = false;
    if (deckTimer) {
      clearInterval(deckTimer);
      deckTimer = null;
    }
  }

  function renderDeck() {
    const body = document.getElementById("deck-body");
    const slides = DATA.resumeDeck;
    const s = slides[deckIndex];

    body.innerHTML = `
      <div class="deck-stage">
        <div>
          <div class="deck-top">
            <div>
              <div class="deck-kicker" style="color:${s.accent}">${esc(s.kicker)}</div>
              <div class="deck-title">${esc(s.title)}</div>
              <div class="deck-sub">${esc(s.subtitle)}</div>
            </div>
            <div class="deck-metric" style="background:${s.accent}">
              <strong>${esc(s.metric)}</strong>
              <span>${esc(s.metricSub)}</span>
            </div>
          </div>
          <ul class="deck-points">${s.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--font-os);font-size:15px;opacity:.75;margin-top:16px">
          <span>Slide ${deckIndex + 1} / ${slides.length}</span>
          <span>Replaces Media Player · Presenting Resume Chapters</span>
        </div>
      </div>
      <div class="deck-controls">
        <button class="deck-btn" id="deck-prev">⏮ Prev</button>
        <button class="deck-btn" id="deck-play" style="background:${deckPlaying ? "var(--theme-green)" : "#fff"}">
          ${deckPlaying ? "⏸ Pause" : "▶ Play"}
        </button>
        <button class="deck-btn" id="deck-next">Next ⏭</button>
        <input class="deck-scrubber" id="deck-scrubber" type="range" min="0" max="${slides.length - 1}" value="${deckIndex}" aria-label="Resume deck slide" />
        <a class="retro-cta" href="${DATA.profile.resumePdf}" target="_blank" rel="noopener">PDF ⬇</a>
      </div>
      <div class="deck-pills">
        ${slides.map((sl, i) => `<button class="retro-tab ${i === deckIndex ? "active" : ""}" data-slide="${i}">${esc(sl.label)}</button>`).join("")}
      </div>`;

    body.querySelector("#deck-prev").addEventListener("click", () => {
      deckIndex = (deckIndex - 1 + slides.length) % slides.length;
      renderDeck();
    });
    body.querySelector("#deck-next").addEventListener("click", () => {
      deckIndex = (deckIndex + 1) % slides.length;
      renderDeck();
    });
    body.querySelector("#deck-play").addEventListener("click", () => {
      if (deckPlaying) {
        stopDeckPlay();
      } else {
        deckPlaying = true;
        deckTimer = setInterval(() => {
          deckIndex = (deckIndex + 1) % slides.length;
          renderDeck();
        }, 3800);
      }
      renderDeck();
    });
    body.querySelector("#deck-scrubber").addEventListener("input", (e) => {
      deckIndex = Number(e.target.value);
      renderDeck();
    });
    body.querySelectorAll("[data-slide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        deckIndex = Number(btn.dataset.slide);
        renderDeck();
      });
    });
  }

  /* ─── App 3: GitHub Explorer (Live API + Fallback) ─── */
  let ghRepos = DATA.fallbackRepos.slice();
  let ghStatus = "Curated snapshot (click Refresh for live)";
  let ghQuery = "";
  let ghFilter = "All";
  let ghSort = "updated";

  function categorizeRepo(r) {
    const text = ((r.name || "") + " " + (r.description || "") + " " + (r.language || "")).toLowerCase();
    if (text.includes("swift") || text.includes("ios") || text.includes("macos") || text.includes("xcode")) return "Swift / iOS";
    if (text.includes("agent") || text.includes("ai") || text.includes("token") || text.includes("llm")) return "AI & Agents";
    if (text.includes("game") || text.includes("three") || text.includes("3d") || text.includes("contra") || text.includes("tank")) return "Games / 3D";
    if ((r.language || "").toLowerCase() === "typescript") return "TypeScript";
    return "Other";
  }

  function renderGitHubApp() {
    const body = document.getElementById("github-body");
    const categories = ["All", "Swift / iOS", "AI & Agents", "Games / 3D", "TypeScript"];

    let list = ghRepos.filter((r) => {
      const matchCat = ghFilter === "All" || categorizeRepo(r) === ghFilter;
      const q = ghQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        (r.name || "").toLowerCase().includes(q) ||
        (r.description || "").toLowerCase().includes(q) ||
        (r.language || "").toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    list.sort((a, b) => {
      if (ghSort === "stars") return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      return new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0);
    });

    body.innerHTML = `
      <div class="retro-toolbar">
        <input class="search-input" id="gh-search" type="search" placeholder="Search ${ghRepos.length} repositories..." value="${esc(ghQuery)}" />
        <select class="retro-tab" id="gh-sort" aria-label="Sort repositories">
          <option value="updated" ${ghSort === "updated" ? "selected" : ""}>Sort: Recent</option>
          <option value="stars" ${ghSort === "stars" ? "selected" : ""}>Sort: Stars</option>
        </select>
        <button class="retro-tab" id="gh-refresh">↻ Live</button>
        <a class="retro-cta" href="${DATA.profile.github}" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
      <div class="app-pad">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:10px">
          <div class="tab-group">
            ${categories.map((c) => `<button class="retro-tab ${ghFilter === c ? "active" : ""}" data-ghcat="${esc(c)}">${esc(c)}</button>`).join("")}
          </div>
          <span style="font-family:var(--font-os);font-size:14px;color:#333">${esc(ghStatus)} · ${list.length} shown</span>
        </div>
        <div class="repo-grid">
          ${list
            .map(
              (r) => `
            <div class="repo-card">
              <div>
                <div class="repo-name">${esc(r.name)} ${r.fork ? '<span style="font-size:10px;color:#666;font-weight:500">(fork)</span>' : ""}</div>
                <div class="repo-desc">${esc(r.description || "Open-source project by Shubhransh Gupta.")}</div>
              </div>
              <div class="repo-meta">
                <span>
                  ${r.language ? `<span class="lang-pill">${esc(r.language)}</span>` : ""}
                  ⭐ ${r.stargazers_count || 0} · ⑂ ${r.forks_count || 0}
                </span>
                <a href="${r.html_url}" target="_blank" rel="noopener" style="color:#000;text-decoration:underline">Open ↗</a>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`;

    const searchEl = body.querySelector("#gh-search");
    searchEl.addEventListener("input", (e) => {
      ghQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderGitHubApp();
      const again = body.querySelector("#gh-search");
      again.focus();
      again.setSelectionRange(pos, pos);
    });
    body.querySelector("#gh-sort").addEventListener("change", (e) => {
      ghSort = e.target.value;
      renderGitHubApp();
    });
    body.querySelector("#gh-refresh").addEventListener("click", () => {
      window.__ghLoaded = false;
      loadGitHubRepos();
    });
    body.querySelectorAll("[data-ghcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ghFilter = btn.dataset.ghcat;
        renderGitHubApp();
      });
    });
  }

  async function loadGitHubRepos() {
    window.__ghLoaded = true;
    ghStatus = "Syncing live from api.github.com...";
    renderGitHubApp();
    try {
      const res = await fetch(`https://api.github.com/users/${DATA.profile.githubUser}/repos?sort=updated&per_page=60`);
      if (!res.ok) throw new Error("GitHub API status " + res.status);
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        ghRepos = data;
        ghStatus = "Live from GitHub API";
      } else {
        ghStatus = "Showing curated snapshot";
      }
    } catch (_) {
      ghRepos = DATA.fallbackRepos.slice();
      ghStatus = "Showing curated snapshot (offline/rate-limited)";
    }
    renderGitHubApp();
  }

  /* ─── App 4: Medium Reader ─── */
  let medPosts = DATA.fallbackMedium.slice();
  let medStatus = "Curated topics & profile";

  function renderMediumApp() {
    const body = document.getElementById("medium-body");
    body.innerHTML = `
      <div class="retro-toolbar">
        <span style="font-family:var(--font-os);font-size:17px">✍️ medium.com/${esc(DATA.profile.mediumHandle)} · ${esc(medStatus)}</span>
        <a class="retro-cta" href="${DATA.profile.medium}" target="_blank" rel="noopener">Open Medium ↗</a>
      </div>
      <div class="app-pad">
        <div class="resume-banner" style="background:#1c1b19">
          <div>
            <h2>Shubhransh on Medium</h2>
            <p>Technical deep dives on Swift, iOS architecture, performance engineering, open source &amp; AI agents.</p>
          </div>
          <a class="retro-cta" style="background:var(--theme-pink);color:#000" href="${DATA.profile.medium}" target="_blank" rel="noopener">Follow ↗</a>
        </div>
        ${medPosts
          .map(
            (post) => `
          <div class="exp-card">
            <div class="exp-head">
              <div class="exp-company">${esc(post.title)}</div>
              <span class="exp-period">${esc(post.pubDate || "")}</span>
            </div>
            <p style="font-size:12px;line-height:1.5;margin:6px 0">${esc(post.description || "")}</p>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
              <div class="tag-row" style="margin-top:0">
                ${(post.categories || []).slice(0, 4).map((c) => `<span class="tag-chip">${esc(c)}</span>`).join("")}
              </div>
              <a class="retro-tab" href="${post.link}" target="_blank" rel="noopener">Read Article ↗</a>
            </div>
          </div>`
          )
          .join("")}
      </div>`;
  }

  async function loadMediumPosts() {
    window.__medLoaded = true;
    try {
      const url = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent("https://medium.com/feed/@Shubhransh-Gupta");
      const res = await fetch(url);
      if (!res.ok) throw new Error("RSS fetch failed");
      const json = await res.json();
      if (json.status === "ok" && Array.isArray(json.items) && json.items.length > 0) {
        medPosts = json.items.slice(0, 8).map((it) => ({
          title: it.title,
          pubDate: (it.pubDate || "").split(" ")[0],
          description: (it.description || "").replace(/<[^>]+>/g, "").slice(0, 190) + "…",
          link: it.link,
          categories: it.categories || ["Medium"]
        }));
        medStatus = "Live RSS feed";
        renderMediumApp();
      }
    } catch (_) {
      /* keep graceful curated fallback */
    }
  }

  /* ─── App 5: LinkedIn Profile ─── */
  function renderLinkedInApp() {
    const p = DATA.profile;
    const body = document.getElementById("linkedin-body");
    body.innerHTML = `
      <div class="retro-toolbar">
        <span style="font-family:var(--font-os);font-size:17px">💼 linkedin.com/in/shubhransh-gupta</span>
        <a class="retro-cta" style="background:#0a66c2;color:#fff" href="${p.linkedin}" target="_blank" rel="noopener">Connect on LinkedIn ↗</a>
      </div>
      <div class="app-pad">
        <div class="exp-card" style="background:linear-gradient(135deg,#0a66c2,#084582);color:#fff">
          <div style="font-family:var(--font-display);font-size:19px">${esc(p.name)}</div>
          <div style="font-size:12.5px;margin:4px 0 8px;opacity:.92">${esc(p.role)} @ ${esc(p.company)} · ${esc(p.location)}</div>
          <p style="font-size:12px;line-height:1.48;opacity:.9">${esc(p.tagline)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <a class="retro-cta" style="background:#fff;color:#000" href="${p.linkedin}" target="_blank" rel="noopener">View Full Profile ↗</a>
            <button class="retro-cta" style="background:var(--theme-green);color:#000" id="copy-email-btn">📋 Copy Email</button>
          </div>
        </div>
        <h3 class="sec-heading"><span>Career Snapshot</span></h3>
        ${DATA.experience
          .map(
            (e) => `
          <div class="exp-card" style="padding:8px 11px">
            <div class="exp-head">
              <strong>${esc(e.company)} — ${esc(e.role)}</strong>
              <span class="exp-period">${esc(e.period)}</span>
            </div>
          </div>`
          )
          .join("")}
      </div>`;

    const copyBtn = body.querySelector("#copy-email-btn");
    copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(p.email).catch(() => {});
      copyBtn.textContent = "✓ Copied " + p.email;
      setTimeout(() => (copyBtn.textContent = "📋 Copy Email"), 2200);
    });
  }

  /* ─── App 6: My Computer (2-Pane File Explorer) ─── */
  const fsTree = {
    root: {
      path: "my_computer\\",
      items: [
        { icon: "📁", label: "experience", go: "experience" },
        { icon: "📁", label: "open_source", go: "open_source" },
        { icon: "📁", label: "projects", go: "projects" },
        { icon: "📄", label: "resume.exe", open: "resume" },
        { icon: "🎞️", label: "resume_deck", open: "deck" },
        { icon: "🐙", label: "github_repos", open: "github" },
        { icon: "✍️", label: "medium.lnk", open: "medium" },
        { icon: "💼", label: "linkedin.lnk", open: "linkedin" },
        { icon: "📝", label: "credits.txt", open: "about" }
      ]
    },
    experience: {
      path: "my_computer\\experience\\",
      parent: "root",
      items: DATA.experience.map((e) => ({ icon: "📄", label: e.company.toLowerCase().replace(/\s+/g, "_") + ".doc", open: "resume" }))
    },
    open_source: {
      path: "my_computer\\open_source\\",
      parent: "root",
      items: [
        { icon: "🍎", label: "swift_arg_parser", url: "https://github.com/apple/swift-argument-parser/pull/961" },
        { icon: "🍎", label: "swift_protobuf", url: "https://github.com/apple/swift-protobuf/pull/2159" },
        { icon: "🍎", label: "mlx_swift", url: "https://github.com/ml-explore/mlx-swift/pull/467" },
        { icon: "🛡️", label: "osv_scanner", url: "https://github.com/google/osv-scanner/pull/3049" },
        { icon: "🚀", label: "fastlane_30169", url: "https://github.com/fastlane/fastlane/pull/30169" }
      ]
    },
    projects: {
      path: "my_computer\\projects\\",
      parent: "root",
      items: DATA.featuredProjects.map((pr) => ({ icon: "⚡", label: pr.name, url: pr.url }))
    }
  };

  function renderExplorer(folderKey = "root") {
    const body = document.getElementById("computer-body");
    const node = fsTree[folderKey] || fsTree.root;
    body.innerHTML = `
      <div class="retro-toolbar">
        <div class="tab-group" style="align-items:center">
          <button class="retro-tab" id="exp-back" ${node.parent ? "" : "disabled"}>← Back</button>
          <span style="font-family:var(--font-os);font-size:17px;padding:0 6px">Address: <strong>${esc(node.path)}</strong></span>
        </div>
      </div>
      <div class="explorer-layout">
        <aside class="explorer-side">
          <div style="font-size:32px;margin-bottom:6px">📁</div>
          <strong>${esc(node.path)}</strong>
          <p style="margin-top:6px;line-height:1.25">${node.items.length} items.<br>Click any icon to open.</p>
        </aside>
        <div class="explorer-grid">
          ${node.items
            .map(
              (it, idx) => `
            <button class="file-item" data-idx="${idx}">
              <span class="fi-ico">${it.icon}</span>
              <span>${esc(it.label)}</span>
            </button>`
            )
            .join("")}
        </div>
      </div>`;

    const back = body.querySelector("#exp-back");
    if (back && node.parent) back.addEventListener("click", () => renderExplorer(node.parent));
    body.querySelectorAll(".file-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const it = node.items[Number(btn.dataset.idx)];
        beep(540, 0.03);
        if (it.go) renderExplorer(it.go);
        else if (it.open) openApp(it.open);
        else if (it.url) window.open(it.url, "_blank", "noopener");
      });
    });
  }

  /* ─── App 7: About Me (Notepad) ─── */
  function renderAboutNotepad() {
    const body = document.getElementById("about-body");
    const len = DATA.aboutNotepad.length;
    body.innerHTML = `
      <div class="notepad-menu"><span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span></div>
      <textarea class="notepad-area" id="notepad-ta" spellcheck="false">${esc(DATA.aboutNotepad)}</textarea>
      <div class="notepad-status">
        <span>Editable scratchpad · UTF-8</span>
        <span id="notepad-count">${len} characters</span>
      </div>`;
    const ta = body.querySelector("#notepad-ta");
    const cnt = body.querySelector("#notepad-count");
    ta.addEventListener("input", () => {
      cnt.textContent = ta.value.length + " characters";
    });
  }

  /* ─── App 8: Let's Chat (MSN Style Q&A) ─── */
  function renderChatApp() {
    const body = document.getElementById("chat-body");
    body.innerHTML = `
      <div class="chat-shell">
        <div class="chat-header">
          <div class="chat-avatar">😎</div>
          <div>
            <strong style="font-size:13px">Shubhransh Gupta</strong>
            <div style="font-family:var(--font-os);font-size:14px;color:#2c7a2c">● Online · Bengaluru, IN</div>
          </div>
        </div>
        <div class="chat-messages" id="chat-msgs">
          <div class="bubble bot">Hey! Welcome to my retro CRT desktop 👋 Ask me anything using the quick chips below:</div>
        </div>
        <div class="chat-chips">
          ${DATA.chatPrompts.map((cp, i) => `<button class="retro-tab" data-chat="${i}">${esc(cp.q)}</button>`).join("")}
        </div>
      </div>`;

    const msgs = body.querySelector("#chat-msgs");
    body.querySelectorAll("[data-chat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cp = DATA.chatPrompts[Number(btn.dataset.chat)];
        const u = document.createElement("div");
        u.className = "bubble user";
        u.textContent = cp.q;
        msgs.appendChild(u);
        const b = document.createElement("div");
        b.className = "bubble bot";
        b.textContent = cp.a;
        msgs.appendChild(b);
        msgs.scrollTop = msgs.scrollHeight;
        beep(640, 0.04, "sine");
      });
    });
  }

  /* ─── App 9: Internet Explorer Bookmarks ─── */
  function renderInternetApp() {
    const p = DATA.profile;
    const links = [
      { ico: "📄", title: "Official PDF Resume", sub: "Download or view directly", url: p.resumePdf },
      { ico: "🐙", title: "GitHub Profile", sub: "github.com/shubhransh-gupta", url: p.github },
      { ico: "✍️", title: "Medium Articles", sub: "medium.com/@Shubhransh-Gupta", url: p.medium },
      { ico: "💼", title: "LinkedIn Profile", sub: "linkedin.com/in/shubhransh-gupta", url: p.linkedin },
      { ico: "🌙", title: "Live CV Site", sub: "shubhransh.is-a.dev", url: p.website },
      { ico: "🎨", title: "Design Co-Author", sub: "Sayana Chand.K (schand-k)", url: p.designCredit.url }
    ];
    document.getElementById("internet-body").innerHTML = `
      <div class="retro-toolbar">
        <span style="font-family:var(--font-os);font-size:17px">Address: http://shubhransh.is-a.dev/bookmarks</span>
      </div>
      <div class="app-pad">
        <div class="grid-2">
          ${links
            .map(
              (l) => `
            <a class="exp-card" href="${l.url}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;margin-bottom:0">
              <div class="exp-company">${l.ico} ${esc(l.title)}</div>
              <div class="exp-role" style="margin-top:4px">${esc(l.sub)} ↗</div>
            </a>`
            )
            .join("")}
        </div>
      </div>`;
  }

  /* ─── Clock ─── */
  function updateClock() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    document.getElementById("tray-clock").textContent = `${hh}:${mm}`;
  }

  /* ─── Toggle Fullscreen Monitor Mode ─── */
  function toggleFullscreenMode() {
    const active = document.body.classList.toggle("fullscreen-os");
    const btn = document.getElementById("btn-fullscreen");
    btn.textContent = active ? "🗗 Desk View" : "⛶ Expand";
    beep(active ? 680 : 480, 0.03);
  }

  /* ─── Wire Everything Up ─── */
  renderResumeApp("overview");
  renderDeck();
  renderGitHubApp();
  renderMediumApp();
  renderLinkedInApp();
  renderExplorer("root");
  renderAboutNotepad();
  renderChatApp();
  renderInternetApp();
  updateClock();
  setInterval(updateClock, 15000);

  document.querySelectorAll(".os-window").forEach((win) => {
    enableDragging(win);
    win.addEventListener("pointerdown", () => focusWindow(win));
    win.querySelectorAll(".win-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const act = btn.dataset.action;
        if (act === "close") closeWindow(win);
        else if (act === "min") minimizeWindow(win);
        else if (act === "max") toggleMaximize(win);
      });
    });
  });

  // Launch buttons (desktop icons, sticky notes, start menu, tray)
  document.querySelectorAll("[data-open]").forEach((el) => {
    el.addEventListener("click", () => {
      if (el.classList.contains("desk-icon")) {
        document.querySelectorAll(".desk-icon").forEach((i) => i.classList.remove("selected"));
        el.classList.add("selected");
      }
      openApp(el.dataset.open);
    });
  });

  // Top nav pills
  document.querySelectorAll(".top-nav .nav-pill[data-app]").forEach((pill) => {
    pill.addEventListener("click", () => openApp(pill.dataset.app));
  });

  document.getElementById("btn-fullscreen").addEventListener("click", toggleFullscreenMode);
  document.getElementById("tray-fullscreen").addEventListener("click", toggleFullscreenMode);
  document.getElementById("btn-sound").addEventListener("click", (e) => {
    soundEnabled = !soundEnabled;
    e.currentTarget.textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) beep(660, 0.05, "sine");
  });

  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleStartMenu();
  });

  document.addEventListener("click", (e) => {
    if (!startMenu.contains(e.target) && e.target !== startBtn) closeStartMenu();
  });

  document.getElementById("bios-skip").addEventListener("click", finishBootToDesktop);
  document.getElementById("btn-shutdown").addEventListener("click", shutDownSystem);
  document.getElementById("tower-power-btn").addEventListener("click", shutDownSystem);
  document.getElementById("btn-reboot").addEventListener("click", runBootSequence);
  document.getElementById("floppy-btn").addEventListener("click", () => openApp("computer"));
  document.getElementById("toast-close").addEventListener("click", (e) => {
    e.stopPropagation();
    osToast.classList.add("hidden");
  });
  osToast.addEventListener("click", () => {
    osToast.classList.add("hidden");
    openApp("github");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !biosOverlay.classList.contains("hidden")) {
      finishBootToDesktop();
    }
  });

  // Kick off snappy CRT boot!
  runBootSequence();
})();
