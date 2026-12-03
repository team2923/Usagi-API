let currLang = "en";
let currPage = "home"
let Pages = {
  home:document.getElementById('HomePage'),
  user:document.getElementById('UserPage'),
}
function setpage(p){
  if (typeof p != "string"){
    console.warn("Failed to switch page; p is NOT a string! Please make sure you typed it right.");
  } else{
  window.location.hash = '#'+p+'/'+currLang;
  }
  if (currPage != p){
    Pages[currPage].classList.add('hidden');
  }
  Pages[p].classList.remove('hidden');
}
setpage(currPage)


const bottomBar = document.getElementById('bottomBar');
const topBar = document.getElementById('topBar');
window.scrollY = 0
let prevScroll = window.scrollY;
window.addEventListener('scroll', () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  
  const currScroll = window.scrollY || document.documentElement.scrollTop;

  if (scrollableHeight - currScroll <= 1) {
    bottomBar.classList.remove('hidden');
  } else {
    bottomBar.classList.add('hidden');
  }

  if (currScroll-prevScroll <=0){
    topBar.classList.remove('hidden');
  } else {
    topBar.classList.add('hidden');
  }
  prevScroll=currScroll;
});

function playSFX(sfx){
  if (typeof sfx!="string") {
    console.warn("Failed to play SFX; type of sfx is NOT a string! Please make sure you typed it right.");
  } else {
    const audio = document.getElementById(sfx);
    audio.play();
  }
}

// language text set up type shi
function updateLanguage(){
 if (currLang=="en"){
    document.getElementById("ChiikawaDescParagraph").innerHTML = "Chiikawa (short for Nanka Chiisai Yatsu, or \"Something Small and Cute\") follows a tiny, gentle creature navigating a surprisingly dark and realistic world created by Nagano. Despite its cute appearance, Chiikawa must earn a living alongside best friends Hachiware and Usagi by weeding lawns, fighting dangerous monsters with sasumata spears, and studying for qualification exams—all while surviving a mysterious realm where delicious food randomly sprouts from the ground and terrifying chimeras lurk around every corner.";
    document.getElementById("StatusTitle").innerHTML = "Status";
    document.getElementById("Statustxt").innerHTML = "Site's still working in progress.<br>Last updated, <br> 9/25/2026 1:50PM";
    document.getElementById("AvLanTitle").innerHTML = "Available languages";
    document.getElementById("AvLangTxt").innerHTML = "English<br>French";
    document.getElementById("ContactsTitle").innerHTML = "Contacts";
  }else{
    document.getElementById("ChiikawaDescParagraph").innerHTML = "Chiikawa (abréviation de Nanka Chiisai Yatsu, ou (\"Quelque chose de petit et mignon\") suit une petite créature douce qui évolue dans un monde étonnamment sombre et réaliste créé par Nagano. Malgré son apparence adorable, Chiikawa doit gagner sa vie aux côtés de ses meilleurs amis, Hachiware et Usagi, en désherbant des pelouses, en combattant de dangereux monstres avec des piques sasumata et en révisant des examens de qualification — tout cela en survivant dans un royaume mystérieux où de délicieux mets poussent spontanément du sol et où de terrifiantes chimères guettent à chaque coin de rue";
    document.getElementById("StatusTitle").innerHTML = "Statut";
    document.getElementById("Statustxt").innerHTML = "Le site est toujours en construction.<br>Dernière changement, <br>9/25/2026 1:50PM";
    document.getElementById("AvLanTitle").innerHTML = "Langues disponibles";
    document.getElementById("AvLangTxt").innerHTML = "Français<br>Anglais";
    document.getElementById("ContactsTitle").innerHTML = "Contacts";
  }
}

function ChangeLanguage() {
  if (currLang=="en"){
    currLang="fr";
  }else{
    currLang="en";
  }
  setpage('home');

  updateLanguage();
}

