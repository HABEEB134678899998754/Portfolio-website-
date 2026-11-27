/* ===================================================================
   script.js: all behaviour. Edit the DATA section to change content.
   =================================================================== */
document.documentElement.classList.add("js");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- DATA: REPLACE with your real content ---------- */
const SKILLS = {
  "Data Analysis": ["Excel", "SQL", "Power BI", "Data Cleaning", "Data Visualization", "Data Analysis", "Dashboard Development"],
  "Web Development": ["HTML", "CSS", "JavaScript", "Responsive Web Design", "UI implementation", "Git/GitHub"],
  "AI & Emerging Technology": ["Claude AI", "Prompt Engineering", "AI-assisted development", "AI automation", "AI engineering fundamentals", "LLM concepts"]
};
// Shown when a skill card is tapped. Add a line per skill; missing ones show a reminder.
const SKILL_NOTES = {
  "Excel": "REPLACE: e.g. pivot tables and dashboards I built for a class project.",
  "SQL": "REPLACE: what you query and how (joins, aggregates, window functions)."
};

/* category: "data" | "web" | "ai". image: path like "assets/p1.png" (blank = auto placeholder).
   details: shown in the case-study window. Remove github/demo to hide that button. */
const PROJECTS = [
  { title: "Retail Sales Data Analysis Dashboard", category: "data", image: "",
    desc: "Placeholder: an Excel dashboard exploring sales by product and region.",
    tech: ["Excel", "Pivot Tables"], features: ["REPLACE: a real finding", "REPLACE: a real feature"],
    github: "https://github.com/your-username/retail-dashboard",
    details: [["Problem","REPLACE"],["Dataset","REPLACE: source, size, period"],["Cleaning process","REPLACE"],["Analysis","REPLACE"],["Insights","REPLACE"],["Recommendations","REPLACE"]] },
  { title: "SQL Sales Analysis Project", category: "data", image: "",
    desc: "Placeholder: SQL queries answering business questions from a sales database.",
    tech: ["SQL"], features: ["REPLACE: questions answered"], github: "https://github.com/your-username/sql-sales",
    details: [["Problem","REPLACE"],["Dataset","REPLACE"],["Cleaning process","REPLACE"],["Analysis","REPLACE"],["Insights","REPLACE"],["Recommendations","REPLACE"]] },
  { title: "Business Intelligence Dashboard", category: "data", image: "",
    desc: "Placeholder: an interactive Power BI report with filters and KPIs.",
    tech: ["Power BI", "DAX"], features: ["REPLACE: what the report shows"], github: "",
    details: [["Problem","REPLACE"],["Dataset","REPLACE"],["Cleaning process","REPLACE"],["Analysis","REPLACE"],["Insights","REPLACE"],["Recommendations","REPLACE"]] },
  { title: "Responsive Personal Website", category: "web", image: "",
    desc: "Placeholder: a mobile-first site built with plain HTML, CSS and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"], features: ["Works on any screen size"],
    github: "https://github.com/your-username/site", demo: "https://your-username.github.io/site",
    details: [["Goal","REPLACE"],["What I built","REPLACE"],["What I learned","REPLACE"]] },
  { title: "JavaScript Quiz Application", category: "web", image: "",
    desc: "Placeholder: a quiz app with scoring and progress tracking.",
    tech: ["JavaScript", "DOM"], features: ["REPLACE: real features"],
    github: "https://github.com/your-username/quiz", demo: "https://your-username.github.io/quiz",
    details: [["Goal","REPLACE"],["What I built","REPLACE"],["What I learned","REPLACE"]] },
  { title: "AI / Claude Experiment", category: "ai", image: "",
    desc: "Placeholder: a small experiment using Claude and prompt design.",
    tech: ["Claude", "Prompting"], features: ["REPLACE: what you tested"], github: "https://github.com/your-username/claude-experiment",
    details: [["Goal","REPLACE"],["Approach","REPLACE"],["What worked and what didn't","REPLACE"]] }
];

/* ---------- Theme ---------- */
const root = document.documentElement, themeBtn = $("#theme");
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  try { localStorage.setItem("theme", t); } catch (e) {}
}
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
setTheme(root.dataset.theme);

/* ---------- Mobile menu ---------- */
const menu = $("#menu"), burger = $("#burger");
function toggleMenu(open) { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); }
burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.tagName === "A") toggleMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") toggleMenu(false); });

/* ---------- Skills ---------- */
$("#skills-root").innerHTML = Object.entries(SKILLS).map(([group, list]) =>
  `<div><h3>${group}</h3><div class="skill-row">${list.map(s =>
    `<button class="skill" aria-expanded="false">${s}<small>${SKILL_NOTES[s] || "REPLACE: add a note in SKILL_NOTES."}</small></button>`).join("")}</div></div>`).join("");
$("#skills-root").addEventListener("click", e => {
  const b = e.target.closest(".skill"); if (b) b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true");
});

/* ---------- Projects ---------- */
const COLORS = { data: "#3d5afe", web: "#ffd84d", ai: "#7c93ff" };
function thumb(p) {   // auto placeholder image when p.image is empty
  if (p.image) return `<img class="thumb" src="${p.image}" alt="${p.title} screenshot" loading="lazy">`;
  const c = COLORS[p.category];
  return `<svg class="thumb" viewBox="0 0 160 90" role="img" aria-label="Placeholder for ${p.title}"><rect width="160" height="90" fill="none"/>
  ${[20, 44, 30, 62, 50].map((h, i) => `<rect x="${20 + i * 26}" y="${80 - h}" width="16" height="${h}" fill="${c}" opacity="${.5 + i * .1}"/>`).join("")}</svg>`;
}
function renderProjects(f = "all") {
  $("#cards").innerHTML = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => f === "all" || p.category === f).map(({ p, i }) => `
    <article class="card">${thumb(p)}<div class="card-body">
      <h3>${p.title}</h3><p>${p.desc}</p>
      <ul class="tags">${p.tech.map(t => `<li>${t}</li>`).join("")}</ul>
      <ul class="feat">${p.features.map(x => `<li>${x}</li>`).join("")}</ul>
      <div class="card-btns">
        <button class="btn" data-case="${i}">Details</button>
        ${p.github ? `<a class="btn" href="${p.github}" target="_blank" rel="noopener">GitHub</a>` : ""}
        ${p.demo ? `<a class="btn primary" href="${p.demo}" target="_blank" rel="noopener">Live demo</a>` : ""}
      </div></div></article>`).join("");
}
renderProjects();
$(".filters").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  $$(".chip").forEach(c => c.classList.toggle("on", c === b)); renderProjects(b.dataset.f);
});

/* ---------- Case-study dialog ---------- */
const dlg = $("#case");
$("#cards").addEventListener("click", e => {
  const b = e.target.closest("[data-case]"); if (!b) return;
  const p = PROJECTS[b.dataset.case];
  $("#case-body").innerHTML = `<h3>${p.title}</h3><dl>${p.details.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`;
  dlg.showModal();
});
dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".close")) dlg.close(); });

/* ---------- Hero: type a prompt after the chart grows ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const line = "Ask Claude: why is West ahead?", formula = "=SUM(B2:E2)";
$("#formula").textContent = formula;
if (reduce) $("#typed").textContent = line;
else { let n = 0; setTimeout(function t() { $("#typed").textContent = line.slice(0, ++n); if (n < line.length) setTimeout(t, 55); }, 1500); }

/* ---------- Scroll reveal on headings + active nav link ---------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { $("h2", en.target)?.classList.add("in"); $$("#menu a").forEach(a => a.classList.toggle("on", a.hash === "#" + en.target.id)); }
}), { rootMargin: "-40% 0px -50% 0px" });
$$("main section[id]").forEach(s => io.observe(s));
$$(".sec h2").forEach(h => { if (h.getBoundingClientRect().top < innerHeight) h.classList.add("in"); });

/* ---------- Contact form validation ---------- */
const form = $("#form"), status = $("#status");
const rules = {
  name: v => v.trim().length >= 2 || "Enter your name (2+ characters).",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Enter a valid email like name@example.com.",
  message: v => v.trim().length >= 10 || "Write at least 10 characters."
};
function check(input) {
  const r = rules[input.name](input.value), ok = r === true;
  input.setAttribute("aria-invalid", !ok); input.nextElementSibling.textContent = ok ? "" : r; return ok;
}
$$("input,textarea", form).forEach(i => i.addEventListener("blur", () => check(i)));
form.addEventListener("submit", e => {
  e.preventDefault();
  if (!$$("input,textarea", form).map(check).every(Boolean)) { status.textContent = "Fix the highlighted fields."; return; }
  const d = new FormData(form);
  /* No backend yet: this opens the visitor's email app. REPLACE the address.
     To send without an email app, see "Contact form" in README.md (Formspree). */
  location.href = `mailto:you@example.com?subject=${encodeURIComponent("Portfolio message from " + d.get("name"))}&body=${encodeURIComponent(d.get("message") + "\n\nFrom: " + d.get("email"))}`;
  status.textContent = "Opening your email app. Send the message there.";
});
$("#year").textContent = new Date().getFullYear();
