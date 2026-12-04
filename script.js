let currLang = "en";
let currPage = "home";

// Pages that don't exist in the HTML yet (like UserPage) are simply skipped
const Pages = {
  home: document.getElementById("HomePage"),
  download: document.getElementById("DownloadPage"),
  learn: document.getElementById("LearnPage"),
  user: document.getElementById("UserPage"),
};

// ---------- Text for each language ----------
const TEXT = {
  en: {
    StatusTitle: "Status",
    Statustxt: "This site is still a work in progress.<br>Template made by the author, then edited with Claude.",
    AvLanTitle: "Available languages",
    AvLangTxt: "English<br>French",
    ContactsTitle: "Contacts",
    NavDownloadBtn: "Download",
    HeroDownloadBtn: "Download here!",
    DownloadTitle: "Download",
    DownloadDesc: "Get Usagi API using the button below.",
    DownloadFileBtn: "Download now",
    NavLearnBtn: "Learn",
    HeroLearnBtn: "Learn here!",
    HomeDesc: "Usagi API is a Roblox framework that makes scripting easier. Create hitboxes, save data, work with tags, signals and networking, and more in just a few lines of code.",
    LearnTitle: "Learn",
    LearnIntro: "How to use Usagi API, step by step.",
    Learn1Title: "1. Get started",
    Learn1Txt: "Download Usagi API from the Download page, then follow the steps below.",
    Learn1Txt2: "Usagi API is a Roblox ModuleScript, a framework that simplifies scripting. You can do many things with it, such as creating hitboxes, saving data, and more.",
    Learn2Title: "2. Import and require the API",
    Learn2Txt: "Place Usagi API in your Roblox project's ReplicatedStorage, then load it with require.",
    Learn3Title: "3. Use the API",
    Learn3Txt: "Now that the API is loaded, you can use it in your project.",
    Learn3Txt2: "Pick a topic below to learn how to make hitboxes, save data and more.",
    TopicNetwork: "Network",
    TopicOthers: "Others",
    DocBackBtn: "← Back",
    DocDownloadBtn: "Download now",
  },
  fr: {
    StatusTitle: "Statut",
    Statustxt: "Ce site est toujours en construction.<br>Modèle créé par l'auteur, puis retouché avec Claude.",
    AvLanTitle: "Langues disponibles",
    AvLangTxt: "Français<br>Anglais",
    ContactsTitle: "Contacts",
    NavDownloadBtn: "Télécharger",
    HeroDownloadBtn: "Télécharger ici !",
    DownloadTitle: "Télécharger",
    DownloadDesc: "Téléchargez Usagi API avec le bouton ci-dessous.",
    DownloadFileBtn: "Télécharger maintenant",
    NavLearnBtn: "Apprendre",
    HeroLearnBtn: "Apprenez ici !",
    HomeDesc: "Usagi API est un framework Roblox qui simplifie le scripting. Créez des hitboxes, sauvegardez des données, utilisez des tags, des signaux et le réseau, et bien plus, en quelques lignes de code.",
    LearnTitle: "Apprendre",
    LearnIntro: "Comment utiliser Usagi API, étape par étape.",
    Learn1Title: "1. Pour commencer",
    Learn1Txt: "Téléchargez Usagi API depuis la page Télécharger, puis suivez les étapes ci-dessous.",
    Learn1Txt2: "Usagi API est un ModuleScript Roblox, un framework qui simplifie le scripting. Il permet de faire beaucoup de choses, comme créer des hitboxes, sauvegarder des données, et plus encore.",
    Learn2Title: "2. Importer et charger l'API",
    Learn2Txt: "Placez Usagi API dans le ReplicatedStorage de votre projet Roblox, puis chargez-la avec require.",
    Learn3Title: "3. Utiliser l'API",
    Learn3Txt: "Maintenant que l'API est chargée, vous pouvez l'utiliser dans votre projet.",
    Learn3Txt2: "Choisissez un sujet ci-dessous pour apprendre à créer des hitboxes, sauvegarder des données et plus encore.",
    TopicNetwork: "Réseau",
    TopicOthers: "Autres",
    DocBackBtn: "← Retour",
    DocDownloadBtn: "Télécharger maintenant",
  },
};

// ---------- Documentation pages ----------
// The content of every doc page lives in docs.js (DOCS). This file only displays it.

// All doc pages share the same <main>, so they all point at it
const DocPageEl = document.getElementById("DocPage");
for (const key in DOCS) Pages[key] = DocPageEl;

// ---------- Pages ----------
function setpage(p) {
  if (typeof p != "string") {
    console.warn("Failed to switch page; p is NOT a string! Please make sure you typed it right.");
    return;
  }
  if (!Object.hasOwn(Pages, p) || !Pages[p]) {
    console.warn("Failed to switch page; there is no page called '" + p + "'.");
    return;
  }

  currPage = p;
  window.location.hash = "#" + p + "/" + currLang;

  // Several doc pages share one element, so compare elements instead of page names
  const target = Pages[p];
  new Set(Object.values(Pages)).forEach((el) => {
    if (el) el.classList.toggle("hidden", el !== target);
  });

  if (Object.hasOwn(DOCS, p)) renderDoc(p);
  window.scrollTo(0, 0); // start each page at the top
}

// Small texts used inside doc pages
const DOC_UI = {
  en: { params: "Parameters", name: "Name", type: "Type", desc: "Description", returns: "Returns", functions: "Functions" },
  fr: { params: "Paramètres", name: "Nom", type: "Type", desc: "Description", returns: "Retourne", functions: "Fonctions" },
};

// Picks the right language from { en, fr } (plain strings are used as they are)
function tr(value) {
  if (value && typeof value == "object") return value[currLang] ?? value.en ?? "";
  return value ?? "";
}

// Tiny helper: makes an element with an optional class and plain text
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Syntax colors for a code block.
// Uses Luau if the Luau plugin loaded, otherwise Lua (built into highlight.js),
// so the colors never silently disappear when "luau" isn't available.
function highlightCode(code) {
  if (!window.hljs) return;
  const lang = hljs.getLanguage("luau") ? "luau" : "lua";
  code.classList.add("language-" + lang);
  try {
    hljs.highlightElement(code);
  } catch (err) {
    console.warn("Could not highlight code block:", err);
  }
}

// Fills the shared doc page with the content of DOCS[key] in the current language
function renderDoc(key) {
  const doc = DOCS[key];
  const ui = DOC_UI[currLang];

  document.getElementById("DocTitle").textContent = tr(doc.title);
  document.getElementById("DocIntro").innerHTML = tr(doc.intro);

  // Addons get a Download button at the very start of the page
  const dlBtn = document.getElementById("DocDownloadBtn");
  if (doc.download) {
    dlBtn.href = doc.download;
    dlBtn.classList.remove("hidden");
  } else {
    dlBtn.classList.add("hidden");
  }

  const body = document.getElementById("DocBody");
  const side = document.getElementById("DocSide");
  body.innerHTML = "";
  side.innerHTML = "";
  let hasNav = false;

  for (const s of doc.sections) {
    const section = el("section", "doc-section");
    if (s.id) section.id = "doc-" + s.id;
    section.append(el("h2", "", tr(s.h)));

    // How the function is called
    if (s.sig) {
      const sig = el("div", "doc-sig");
      sig.append(el("code", "", s.sig));
      section.append(sig);
    }

    if (s.p) {
      const p = el("p");
      p.innerHTML = tr(s.p);
      section.append(p);
    }

    if (s.note) {
      const note = el("div", "doc-note");
      note.innerHTML = tr(s.note);
      section.append(note);
    }

    // Parameters table
    if (s.params && s.params.length) {
      section.append(el("p", "doc-label", ui.params));
      const wrap = el("div", "doc-table-wrap");
      const table = el("table", "doc-params");
      const head = el("tr");
      for (const label of [ui.name, ui.type, ui.desc]) head.append(el("th", "", label));
      table.append(head);
      for (const prm of s.params) {
        const row = el("tr");
        const nameCell = el("td");
        nameCell.append(el("code", "", prm.name));
        const typeCell = el("td");
        typeCell.append(el("code", "", prm.type));
        row.append(nameCell, typeCell, el("td", "", tr(prm.d)));
        table.append(row);
      }
      wrap.append(table);
      section.append(wrap);
    }

    if (s.returns) {
      const ret = el("div", "doc-returns");
      ret.append(el("strong", "", ui.returns + " "), el("code", "", s.returns.type), el("span", "", " - " + tr(s.returns.d)));
      section.append(ret);
    }

    if (s.code) {
      const pre = el("pre");
      const code = el("code", "", s.code);
      pre.append(code);
      section.append(pre);
      highlightCode(code); // syntax colors, like the code on the Learn page
    }

    body.append(section);

    // Left-side button that scrolls to this function
    if (s.id) {
      if (s.group) side.append(el("p", "doc-side-group", tr(s.group)));
      const btn = el("button", "doc-side-btn", tr(s.nav ?? s.h));
      btn.type = "button";
      btn.dataset.target = "doc-" + s.id;
      side.append(btn);
      hasNav = true;
    }
  }

  // Pages without functions yet (like the addons for now) don't show the left-side list
  side.classList.toggle("hidden", !hasNav);
  if (hasNav) side.prepend(el("p", "doc-side-title", ui.functions));

  updateDocSpy();
}

// Left-side buttons: scroll to the function
document.getElementById("DocSide").addEventListener("click", (e) => {
  const btn = e.target.closest(".doc-side-btn");
  if (!btn) return;
  playSFX("clickSFX");
  const target = document.getElementById(btn.dataset.target);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Highlights the left-side button of the function you're currently reading
function updateDocSpy() {
  if (!Object.hasOwn(DOCS, currPage)) return;
  const sections = document.querySelectorAll("#DocBody .doc-section[id]");
  if (sections.length === 0) return;

  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 150) current = section;
  }
  document.querySelectorAll("#DocSide .doc-side-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === current.id);
  });
}

// ---------- Sound ----------
function playSFX(sfx) {
  if (typeof sfx != "string") {
    console.warn("Failed to play SFX; type of sfx is NOT a string! Please make sure you typed it right.");
    return;
  }
  const audio = document.getElementById(sfx);
  if (!audio) {
    console.warn("Failed to play SFX; no audio element with id '" + sfx + "'.");
    return;
  }
  audio.currentTime = 0; // lets rapid clicks replay the sound
  audio.play().catch(() => {}); // browsers may block audio before the first interaction
}

// ---------- Language ----------
const langBtn = document.getElementById("langBtn");
const langMenu = document.getElementById("langMenu");

function updateLanguage() {
  const t = TEXT[currLang];
  for (const id in t) {
    const node = document.getElementById(id);
    if (node) node.innerHTML = t[id]; // skip ids that aren't in the HTML instead of crashing
  }
  document.documentElement.lang = currLang;

  // Mark the current language in the dropdown
  langMenu.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currLang);
  });

  // If a doc page is open, redraw it in the new language
  if (Object.hasOwn(DOCS, currPage)) renderDoc(currPage);
}

function setLanguage(lang) {
  if (!Object.hasOwn(TEXT, lang)) return;
  currLang = lang;
  window.location.hash = "#" + currPage + "/" + currLang;
  updateLanguage();
}

// Show / hide the language options
function toggleLangMenu(force) {
  const open = typeof force === "boolean" ? force : langMenu.classList.contains("hidden");
  langMenu.classList.toggle("hidden", !open);
  langBtn.setAttribute("aria-expanded", String(open));
}

// ---------- Addons dropdown (top nav, center) ----------
const addonsBtn = document.getElementById("addonsBtn");
const addonsMenu = document.getElementById("addonsMenu");

function toggleAddonsMenu(force) {
  const open = typeof force === "boolean" ? force : addonsMenu.classList.contains("hidden");
  addonsMenu.classList.toggle("hidden", !open);
  addonsBtn.setAttribute("aria-expanded", String(open));
}

addonsBtn.addEventListener("click", () => {
  playSFX("clickSFX");
  toggleLangMenu(false); // only one menu open at a time
  toggleAddonsMenu(); // click once to open, click again to close
});

langBtn.addEventListener("click", () => {
  playSFX("clickSFX");
  toggleAddonsMenu(false);
  toggleLangMenu(); // click once to open, click again to close
});

langMenu.addEventListener("click", (e) => {
  const option = e.target.closest("[data-lang]");
  if (!option) return;
  playSFX("clickSFX");
  setLanguage(option.dataset.lang);
  toggleLangMenu(false);
});

// Clicking anywhere else, or pressing Escape, also closes the menu
document.addEventListener("click", (e) => {
  if (!e.target.closest(".lang-wrap")) toggleLangMenu(false);
  if (!e.target.closest(".addons-wrap")) toggleAddonsMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    toggleLangMenu(false);
    toggleAddonsMenu(false);
  }
});

// ---------- Any button with data-page (Learn topics + Addons menu) opens that page ----------
document.querySelectorAll("[data-page]").forEach((btn) => {
  btn.addEventListener("click", () => {
    playSFX("clickSFX");
    toggleAddonsMenu(false);
    setpage(btn.dataset.page); // doc pages color their own code blocks in renderDoc
  });
});

// Doc page: Back button + the addon Download button
document.getElementById("DocBackBtn").addEventListener("click", () => {
  playSFX("clickSFX");
  const doc = Object.hasOwn(DOCS, currPage) ? DOCS[currPage] : null;
  setpage((doc && doc.back) || "learn");
});

document.getElementById("DocDownloadBtn").addEventListener("click", () => {
  playSFX("clickSFX");
});

// ---------- Home button ----------
document.getElementById("homeBtn").addEventListener("click", () => {
  playSFX("clickSFX");
  setpage("home");
});

// ---------- Download buttons (nav + under the title) ----------
["NavDownloadBtn", "HeroDownloadBtn"].forEach((id) => {
  document.getElementById(id).addEventListener("click", () => {
    playSFX("clickSFX");
    setpage("download");
  });
});

document.getElementById("DownloadFileBtn").addEventListener("click", () => {
  playSFX("clickSFX");
});

// ---------- Learn buttons (nav + next to "Download here!") ----------
["NavLearnBtn", "HeroLearnBtn"].forEach((id) => {
  document.getElementById(id).addEventListener("click", () => {
    playSFX("clickSFX");
    setpage("learn");
  });
});

// ---------- Discord button (it's a normal link, we just add the click sound) ----------
document.getElementById("NavDiscordBtn").addEventListener("click", () => {
  playSFX("clickSFX");
});

// ---------- Show / hide the bars while scrolling ----------
const bottomBar = document.getElementById("bottomBar");
const topBar = document.getElementById("topBar");
let prevScroll = window.scrollY;

window.addEventListener("scroll", () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const currScroll = window.scrollY || document.documentElement.scrollTop;

  // Bottom bar only appears at the very bottom of the page
  bottomBar.classList.toggle("hidden", scrollableHeight - currScroll > 2);

  // Top bar shows when scrolling up, hides when scrolling down
  const scrollingDown = currScroll - prevScroll > 0;
  topBar.classList.toggle("hidden", scrollingDown);
  if (scrollingDown) {
    // don't leave a menu floating without its bar
    toggleLangMenu(false);
    toggleAddonsMenu(false);
  }

  updateDocSpy(); // keeps the left-side function list in sync on doc pages

  prevScroll = currScroll;
});

// ---------- Start up (restores page/language from the URL, e.g. #home/fr) ----------
const [hashPage, hashLang] = window.location.hash.slice(1).split("/");
if (hashLang && Object.hasOwn(TEXT, hashLang)) currLang = hashLang;
if (hashPage && Object.hasOwn(Pages, hashPage) && Pages[hashPage]) currPage = hashPage;

updateLanguage();
setpage(currPage);
