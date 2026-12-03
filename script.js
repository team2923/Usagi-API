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
    Statustxt: "Site's still working in progress.<br>Last updated, <br> 9/25/2026 1:50PM",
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
    LearnTitle: "Learn",
    LearnIntro: "How to use Usagi API, step by step.",
    Learn1Title: "1. Get started",
    Learn1Txt: "Download Usagi API from the Download page, then follow the steps below.",
    Learn1Txt2: "Usagi API is a Roblox ModuleScript, a Framework used to simplify the process of making things. You can do many things with it, such as creating Hitboxes, storing data, and more.",
    Learn2Title: "2. Import and require the API.",
    Learn2Txt: "Import the Usagi API in your Roblox project's ReplicatedStorage and require it.",
    Learn3Title: "3. How to use.",
    Learn3Txt: "Now that you've required the API, you can use it in your project.",
    Learn3Txt2: "You can learn how to make Hitboxes, and do other things below.",
  },
  fr: {
    StatusTitle: "Statut",
    Statustxt: "Le site est toujours en construction.<br>Dernière mise à jour, <br>9/25/2026 1:50PM",
    AvLanTitle: "Langues disponibles",
    AvLangTxt: "Français<br>Anglais",
    ContactsTitle: "Contacts",
    NavDownloadBtn: "Télécharger",
    HeroDownloadBtn: "Télécharger ici !",
    DownloadTitle: "Télécharger",
    DownloadDesc: "Récupérez Usagi API avec le bouton ci-dessous.",
    DownloadFileBtn: "Télécharger maintenant",
    NavLearnBtn: "Apprendre",
    HeroLearnBtn: "Apprenez ici !",
    LearnTitle: "Apprendre",
    LearnIntro: "Comment utiliser Usagi API, étape par étape.",
    Learn1Title: "1. Pour commencer",
    Learn1Txt: "Téléchargez Usagi API depuis la page Télécharger, puis suivez les étapes ci-dessous.",
    Learn1Txt2: "Usagi API est un ModuleScript Roblox, un Framework utilisé pour simplifier le processus de création de choses. Vous pouvez faire beaucoup de choses avec, comme créer des Hitboxes, stocker des données, et plus encore.",
    Learn2Title: "2. Importer et requérir l'API",
    Learn2Txt: "Importez l'API Usagi dans ReplicatedStorage de votre projet Roblox et requérez-la.",
    Learn3Title: "3. Utiliser l'API",
    Learn3Txt: "Maintenant que vous avez requis l'API, vous pouvez l'utiliser dans votre projet.",
    Learn3Txt2: "Vous pouvez apprendre à créer des Hitboxes et faire d'autres choses ci-dessous.",
  },
};

// ---------- Pages ----------
function setpage(p) {
  if (typeof p != "string") {
    console.warn("Failed to switch page; p is NOT a string! Please make sure you typed it right.");
    return;
  }
  if (!Pages[p]) {
    console.warn("Failed to switch page; there is no page called '" + p + "'.");
    return;
  }

  currPage = p;
  window.location.hash = "#" + p + "/" + currLang;

  for (const [key, el] of Object.entries(Pages)) {
    if (el) el.classList.toggle("hidden", key !== p);
  }
  window.scrollTo(0, 0); // start each page at the top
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
    document.getElementById(id).innerHTML = t[id];
  }
  document.documentElement.lang = currLang;

  // Mark the current language in the dropdown
  langMenu.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currLang);
  });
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

langBtn.addEventListener("click", () => {
  playSFX("clickSFX");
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
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleLangMenu(false);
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
  if (scrollingDown) toggleLangMenu(false); // don't leave the menu floating without its bar

  prevScroll = currScroll;
});

// ---------- Start up (restores page/language from the URL, e.g. #home/fr) ----------
const [hashPage, hashLang] = window.location.hash.slice(1).split("/");
if (hashLang && Object.hasOwn(TEXT, hashLang)) currLang = hashLang;
if (hashPage && Pages[hashPage]) currPage = hashPage;

updateLanguage();
setpage(currPage);
