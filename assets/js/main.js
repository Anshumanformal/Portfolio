(() => {
  const D = window.PORTFOLIO;
  const { icon, esc, ext, points, detailIcon, copy, countUp, reveal } = window.KIT;
  const $ = (s, r = document) => r.querySelector(s);
  const current = D.experience.find((e) => e.current);
  const [first, ...rest] = D.name.split(" ");
  const socialBtns = D.socials
    .map((s) => `<a class="icon-btn" ${ext(s.url)} title="${esc(s.title)}" aria-label="${esc(s.label)}">${icon(s.id)}</a>`)
    .join("");

  document.querySelectorAll(".search-ico").forEach((el) => (el.innerHTML = icon("search")));
  $("#nav-resume").href = D.links.resume;

  /* ---------- Hero bento ---------- */
  const marqueeRow = (list) => `<div class="track">${list.map((s) => `<span class="tag">${esc(s.name)}</span>`).join("")}</div>`;
  const half = Math.ceil(D.skills.length / 2);
  $("#top").innerHTML = `
    <article class="card b-intro reveal">
      <span class="status"><span class="dot"></span><span>Currently at <b>${esc(current.company)}</b> · ${esc(current.role)}</span></span>
      <div>
        <h1>${esc(first)} <span class="grad">${esc(rest.join(" "))}</span></h1>
      </div>
      <div class="taglines">${D.taglines.map((t) => `<p>${esc(t.lead)} <strong>${esc(t.highlight)}</strong></p>`).join("")}</div>
      <div class="cta">
        <a class="btn primary" ${ext(D.links.resume)}>${icon("file")} View Resume</a>
        <button class="btn" data-copy="${esc(D.contact.email)}" aria-label="Copy email">${icon("mail")}<span>${esc(D.contact.email)}</span><span class="copied">Copied to clipboard</span></button>
        <div class="socials">${socialBtns}</div>
      </div>
    </article>

    <figure class="card b-photo reveal">
      <img src="${D.photo}" alt="Portrait of ${esc(D.name)}" title="${esc(D.name)}">
      <figcaption><span class="chip">${icon("pin")} ${esc(D.contact.address)}</span><span class="chip">${icon("briefcase")} MERN</span></figcaption>
    </figure>

    <div class="card b-stats reveal">
      <div class="intro"><h3>Personal Stats</h3><p>${esc(D.statsIntro)}</p></div>
      ${D.stats
        .map(
          (s) => `<div class="stat"><div class="num"><span data-count="${s.value}">${s.value}</span><span class="suf">${esc(s.suffix)}</span></div><div class="lbl">${esc(s.label)}</div></div>`
        )
        .join("")}
    </div>

    <article class="card b-about reveal" id="about">
      <span class="eyebrow">About · Get to know me</span>
      <h2>${esc(D.headline)}</h2>
      <p class="objective">${esc(D.objective)}</p>
      <p class="bio">${esc(D.bio)}</p>
    </article>

    <article class="card b-details reveal">
      <span class="eyebrow">Details</span>
      <ul class="details">
        ${D.details
          .map(
            (d) => `<li><span class="ico">${icon(detailIcon[d.key])}</span><div><small>${esc(d.label)}</small>${
              d.href ? `<a href="${esc(d.href)}">${esc(d.value)}</a>` : `<span>${esc(d.value)}</span>`
            }</div></li>`
          )
          .join("")}
      </ul>
    </article>

    <div class="card b-stack reveal" aria-label="Tech stack">
      <div class="label"><span class="eyebrow" style="margin:0">Tech I work with</span><a class="pill" href="#skills">All skills ${icon("arrowRight")}</a></div>
      <div class="marquee">${marqueeRow(D.skills.slice(0, half))}${marqueeRow(D.skills.slice(0, half))}</div>
      <div class="marquee rev">${marqueeRow(D.skills.slice(half))}${marqueeRow(D.skills.slice(half))}</div>
    </div>`;
  // Duplicate marquee tracks are decorative only.
  document.querySelectorAll(".marquee .track:nth-child(2)").forEach((t) => t.setAttribute("aria-hidden", "true"));

  /* ---------- Experience ---------- */
  const initials = (name) => {
    const words = name.replace(/\(.*?\)/g, "").match(/[A-Z][a-z]+|[A-Z]{2,}/g) || [name];
    if (words.length === 1) return /^[A-Z]+$/.test(words[0]) ? words[0].slice(0, 3) : words[0].slice(0, 2).toUpperCase();
    return words.slice(0, 2).map((w) => w[0]).join("");
  };
  $("#timeline").innerHTML = D.experience
    .map(
      (e) => `<li class="card tl-item reveal${e.current ? " current" : ""}">
        <span class="tl-logo" aria-hidden="true">${esc(initials(e.company))}</span>
        <div><h3>${esc(e.company)}</h3><p>${esc(e.role)}</p></div>
        <div class="tl-meta">
          ${e.current ? `<span class="badge live">Current</span>` : ""}
          ${e.doc ? `<a class="pill" ${ext(e.doc.url)}>${icon("file")} ${esc(e.doc.label)} ${icon("arrow")}</a>` : ""}
        </div>
      </li>`
    )
    .join("");

  /* ---------- Projects ---------- */
  const counts = { all: D.projects.length, personal: D.projects.filter((p) => !p.company).length, company: D.projects.filter((p) => p.company).length };
  $("#filters").innerHTML = [
    ["all", "All"],
    ["personal", "Personal"],
    ["company", "Company"]
  ]
    .map(([k, l], i) => `<button role="tab" aria-selected="${i === 0}" data-f="${k}">${l}<small>${counts[k]}</small></button>`)
    .join("");

  $("#proj-grid").innerHTML = D.projects
    .map(
      (p) => `<article class="card proj reveal" data-kind="${p.company ? "company" : "personal"}">
        <div class="proj-top">
          <span class="proj-icon"><img src="${esc(p.icon)}" alt="" loading="lazy" width="30" height="30"></span>
          <span class="period">${icon("calendar")} ${esc(p.period)}</span>
        </div>
        <div>
          <h3>${esc(p.title)}</h3>
          ${p.company ? `<span class="badge" style="margin-top:10px">${icon("building")} Company Project</span>` : ""}
        </div>
        <div class="proj-body">${points(p)}</div>
        <div class="tech" aria-label="Tech stack used">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="proj-links">
          ${
            p.links.length
              ? p.links.map((l) => `<a class="pill" ${ext(l.url)}>${icon(/github/i.test(l.label) ? "github" : "globe")} ${esc(l.label)} ${icon("arrow")}</a>`).join("")
              : `<span class="muted">${icon("building")} Private / client codebase</span>`
          }
        </div>
      </article>`
    )
    .join("") +
    `<a class="card proj gh-tile reveal" data-kind="personal" ${ext(D.links.github)}>
      <span class="gh-ico">${icon("github")}</span>
      <h3>More on GitHub</h3>
      <p>Explore all repositories, experiments and contributions.</p>
      <span class="pill">github.com/Anshumanformal ${icon("arrow")}</span>
    </a>`;

  // Clamp long descriptions with a "show more" toggle.
  requestAnimationFrame(() => {
    document.querySelectorAll(".proj-body").forEach((b) => {
      if (b.scrollHeight > b.clientHeight + 4) {
        b.classList.add("clamped");
        const btn = document.createElement("button");
        btn.className = "more";
        btn.textContent = "Show more";
        btn.setAttribute("aria-expanded", "false");
        btn.onclick = () => {
          const open = b.classList.toggle("open");
          btn.textContent = open ? "Show less" : "Show more";
          btn.setAttribute("aria-expanded", String(open));
        };
        b.after(btn);
      }
    });
  });

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    document.querySelectorAll("#filters button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    document.querySelectorAll(".proj").forEach((c) => (c.hidden = b.dataset.f !== "all" && c.dataset.kind !== b.dataset.f));
  });

  /* ---------- Skills ---------- */
  $("#skill-grid").innerHTML = D.skillGroups
    .map((g) => {
      const list = D.skills.filter((s) => s.group === g);
      return `<div class="card skill-card reveal"><h3>${esc(g)} <small>${list.length}</small></h3><div class="skill-list">${list
        .map(
          (s) => `<div class="skill"><div class="skill-row"><span>${esc(s.name)}</span><i>${s.level}%</i></div><div class="meter" role="progressbar" aria-label="${esc(s.name)}" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100"><span style="--w:${s.level}%"></span></div></div>`
        )
        .join("")}</div></div>`;
    })
    .join("");

  /* ---------- Certifications & interests ---------- */
  $("#certs").innerHTML = `<span class="eyebrow">Learning</span><h2>Certifications</h2><ul class="cert-list">${D.certifications
    .map((c) =>
      c.url
        ? `<li><a ${ext(c.url)}><span class="ico">${icon("award")}</span><span>${esc(c.title)}</span>${icon("arrow", "icon arr")}</a></li>`
        : `<li><div><span class="ico">${icon("award")}</span><span>${esc(c.title)}</span></div></li>`
    )
    .join("")}</ul>`;
  $("#interests").innerHTML = `<span class="eyebrow">Beyond code</span><h2>Interests</h2><div class="interest-wrap">${D.interests
    .map((i) => `<span class="interest" style="--c:${i.color}"><span class="ico">${icon(i.icon)}</span>${esc(i.name)}</span>`)
    .join("")}</div>`;

  /* ---------- Contact ---------- */
  $("#contact-info").innerHTML = `
    <span class="eyebrow">Contact Me</span>
    <h2>Let's build something <span class="grad">great together.</span></h2>
    <p class="lead">Open to conversations about backend systems, fullstack products and interesting problems.</p>
    <div class="contact-list">
      <a href="mailto:${esc(D.contact.email)}">${icon("mail")} ${esc(D.contact.email)}<small>Email Me</small></a>
      <a href="${esc(D.contact.phoneHref)}">${icon("phone")} ${esc(D.contact.phone)}<small>Call Me</small></a>
      <div>${icon("pin")} ${esc(D.contact.address)}<small>My Address</small></div>
    </div>
    <div class="cta">
      <a class="btn" ${ext(D.links.resume)}>${icon("file")} Resume</a>
      <div class="socials" aria-label="Social Profiles">${socialBtns}</div>
    </div>`;

  // Netlify Forms via AJAX; falls back to a mailto link if the endpoint is unavailable.
  const form = $("#contact-form");
  const status = $("#form-status");
  const sendBtn = $("#send-btn");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    sendBtn.disabled = true;
    status.dataset.state = "";
    status.textContent = "Sending…";
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.dataset.state = "ok";
      status.textContent = "Your message has been sent. Thank you!";
    } catch (_) {
      status.dataset.state = "err";
      status.innerHTML = `Couldn't send right now — please email <a href="mailto:${esc(D.contact.email)}">${esc(D.contact.email)}</a>.`;
    } finally {
      sendBtn.disabled = false;
    }
  });

  $("#footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(D.name)}</span><span>Designed by <a href="#top">${esc(D.firstName)}</a></span>`;

  /* ---------- Interactions ---------- */
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-copy]");
    if (c) copy(c.dataset.copy, c);
  });

  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest && e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  const themeBtn = $("#theme");
  const paintTheme = () => (themeBtn.innerHTML = icon(document.documentElement.dataset.theme === "dark" ? "sun" : "moon"));
  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    paintTheme();
  };
  themeBtn.onclick = toggleTheme;
  paintTheme();

  // Scroll-spy for nav pills
  const links = [...document.querySelectorAll(".nav-links a")];
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
      }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["about", "experience", "projects", "skills", "contact"].forEach((id) => spy.observe(document.getElementById(id)));

  /* ---------- Command palette ---------- */
  const actions = [
    ...["About", "Experience", "Projects", "Skills", "Contact"].map((s) => ({ g: "Navigate", label: s, ic: "arrowRight", run: () => location.assign(`#${s.toLowerCase()}`) })),
    { g: "Links", label: "Open Resume", ic: "file", run: () => open(D.links.resume, "_blank") },
    ...D.socials.map((s) => ({ g: "Links", label: s.title, ic: s.id, run: () => open(s.url, "_blank") })),
    { g: "Actions", label: "Copy email address", ic: "copy", hint: D.contact.email, run: () => copy(D.contact.email) },
    { g: "Actions", label: "Toggle light / dark theme", ic: "sun", run: toggleTheme },
    ...D.projects.map((p) => ({ g: "Projects", label: p.title, ic: "code", hint: p.period, run: () => location.assign("#projects") }))
  ];
  const cmdk = $("#cmdk"), q = $("#cmdk-q"), list = $("#cmdk-list");
  let sel = 0, shown = actions;
  const paint = () => {
    let g = "";
    list.innerHTML = shown
      .map((a, i) => {
        const head = a.g !== g ? `<li class="grp">${(g = a.g)}</li>` : "";
        return `${head}<li class="opt" role="option" data-i="${i}" aria-selected="${i === sel}">${icon(a.ic)}${esc(a.label)}${a.hint ? `<small>${esc(a.hint)}</small>` : ""}</li>`;
      })
      .join("") || `<li class="grp">No results</li>`;
    const s = list.querySelector('[aria-selected="true"]');
    if (s) s.scrollIntoView({ block: "nearest" });
  };
  const openK = () => { cmdk.hidden = false; q.value = ""; shown = actions; sel = 0; paint(); q.focus(); };
  const closeK = () => (cmdk.hidden = true);
  const exec = (i) => { const a = shown[i]; if (!a) return; closeK(); a.run(); };
  $("#open-cmdk").onclick = openK;
  cmdk.addEventListener("click", (e) => { if (e.target.dataset.close !== undefined) closeK(); const o = e.target.closest(".opt"); if (o) exec(+o.dataset.i); });
  q.addEventListener("input", () => { const t = q.value.toLowerCase(); shown = actions.filter((a) => (a.label + a.g).toLowerCase().includes(t)); sel = 0; paint(); });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); cmdk.hidden ? openK() : closeK(); }
    if (cmdk.hidden) return;
    if (e.key === "Escape") closeK();
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); paint(); }
    if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); paint(); }
    if (e.key === "Enter") exec(sel);
  });

  countUp();
  reveal();
})();
