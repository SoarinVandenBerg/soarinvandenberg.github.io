// Popup logic

/* MAKE SURE TO ADD TO EVERY EGG's CODE:

if (!localStorage.getItem("eggXFound")) {
      localStorage.setItem("eggXFound", "true")
      localStorage.setItem("popupReload", "eggXFound", "true")
    }

*/

function openEggPopup(eggkey) {
  if (!localStorage.getItem(eggkey)) {
    localStorage.setItem(eggkey, "true");
  };

  const overlay = document.querySelector(".background");
  const yesBtn = document.querySelector("#eggPopupYes");
  const noBtn = document.querySelector("#eggPopupNo");

  overlay.style.display = "flex";

  yesBtn.onclick = () => {
    overlay.style.display = "none";
    window.location.href = "/easter-eggs";
  };
  noBtn.onclick = () => {
    overlay.style.display = "none";
  };
}


// Egg 1

document.getElementById("Egg1")?.addEventListener("click", function() {
  localStorage.setItem("egg1Found", "true");
  openEggPopup("egg1Found");
});


// Egg 2

const allShortcuts = [
  "egg19Found",
  "keyLinks",
  "keyEsc",
  "keyHome",
  "keyAbout",
  "key01",
  "key02",
  "key03",
  "key04",
  "key05",
  "key06",
  "key07",
  "key08",
  "key09",
]

let allShortcutsFound = allShortcuts.every(key => localStorage.getItem(key));
if (allShortcutsFound && !localStorage.getItem("egg2Found")) {
  localStorage.setItem("egg2Found", "true");
  openEggPopup("egg2Found");
}



// Egg 3

const countdownPages = [
  "visited_countdowns",
  "count01",
  "count02",
  "count03",
  "count04",
  "count05",
  "count06",
  "count07",
  "count08",
  "count09",
  "count10",
  "count11",
  "count12",
];

let allCountVisited = countdownPages.every(key => localStorage.getItem(key));
if (allCountVisited && !localStorage.getItem("egg3Found")) {
  localStorage.setItem("egg3Found", "true");
  localStorage.setItem("popupReload", "egg3Found");
  location.reload();
}


// Egg 4

document.getElementById("Egg4")?.addEventListener("click", function() {
  localStorage.setItem("egg4Found", "true");
  openEggPopup("egg4Found");
});


// Egg 6

const brokenPage = ["visited_404"];

let brokenVisited = brokenPage.every(key => localStorage.getItem(key));
if (brokenVisited && !localStorage.getItem("egg6Found")) {
  localStorage.setItem("egg6Found", "true");
  localStorage.setItem("popupReload", "egg6Found");
  location.reload();
}


// Egg 7

const allEggs = [
  "egg1Found",
  "egg2Found",
  "egg3Found",
  "egg4Found",
  "egg5Found",
  "egg6Found",
  "egg8Found",
  "egg9Found",
  "egg10Found",
  "egg11Found",
  "egg12Found",
  "egg13Found",
  "egg14Found",
  "egg15Found",
  "egg16Found",
  "egg17Found",
  "egg18Found",
  "egg19Found",
  "egg20Found",
  "egg21Found",
  "egg22Found",
]

let allEggsFound = allEggs.every(key => localStorage.getItem(key));
if (allEggsFound && !localStorage.getItem("egg7Found")) {
  localStorage.setItem("egg7Found", "true");
  openEggPopup("egg7Found");
}


// Egg 8

const konamiCode = [
  "ArrowUp", "ArrowUp",
  "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight",
  "ArrowLeft", "ArrowRight",
  "b", "a"
];

let konamiPosition = 0;

document.addEventListener("keydown", (e) => {
  if (e.key === konamiCode[konamiPosition]) {
  konamiPosition++;

  if (konamiPosition === konamiCode.length) {
    if (!localStorage.getItem("egg8Found")) {
      localStorage.setItem("egg8Found", "true"); 
      openEggPopup("egg8Found");
    }
    konamiPosition = 0;
  }
} else {
    konamiPosition = 0;
  }
});


 // Egg 10

const ansLife = [
    "4", "2"
];

let ansPos = 0;

document.addEventListener("keydown", (e) => {
  if (e.key === ansLife[ansPos]) {
    ansPos++;

    if (ansPos === ansLife.length) {
    if (!localStorage.getItem("egg10Found")) {
      localStorage.setItem("egg10Found", "true"); 
      openEggPopup("egg10Found");
    }
    ansPos = 0;
  }
} else {
  ansPos = 0;
  }
});


 // Egg 11

document.getElementById("Egg11")?.addEventListener("click", function() {
  localStorage.setItem("egg11Found", "true");
  openEggPopup("egg11Found");
});


 // Egg 12

document.getElementById("site1")?.addEventListener("click", function() {
  localStorage.setItem("link1", "true");
});
document.getElementById("site2")?.addEventListener("click", function() {
  localStorage.setItem("link2", "true");
});
document.getElementById("site3")?.addEventListener("click", function() {
  localStorage.setItem("link3", "true");
});
document.getElementById("site4")?.addEventListener("click", function() {
  localStorage.setItem("link4", "true");
});
document.getElementById("site5")?.addEventListener("click", function() {
  localStorage.setItem("link5", "true");
});
document.getElementById("site6")?.addEventListener("click", function() {
  localStorage.setItem("link6", "true");
});
document.getElementById("site7")?.addEventListener("click", function() {
  localStorage.setItem("link7", "true");
});
document.getElementById("site8")?.addEventListener("click", function() {
  localStorage.setItem("link8", "true");
});
document.getElementById("site9")?.addEventListener("click", function() {
  localStorage.setItem("link9", "true");
});
document.getElementById("site10")?.addEventListener("click", function() {
  localStorage.setItem("link10", "true");
});
document.getElementById("site11")?.addEventListener("click", function() {
  localStorage.setItem("link11", "true");
});
document.getElementById("site13")?.addEventListener("click", function() {
  localStorage.setItem("link13", "true");
});

 const linkPages = [
  "link1",
  "link2",
  "link3",
  "link4",
  "link5",
  "link6",
  "link7",
  "link8",
  "link9",
  "link10",
  "link11",
  "link12",
  "link13",
  "link14",
  "visited_about",
  "visited_notes",
  "visited_books",
  "visited_contact",
  "visited_countdowns",
  "visited_index",
  "visited_pages",
  "visited_projects",
  "visited_links",
];

let allLinkVisited = linkPages.every(key => localStorage.getItem(key));
if (allLinkVisited && !localStorage.getItem("egg12Found")) {
  localStorage.setItem("egg12Found", "true");
  localStorage.setItem("popupReload", "egg12Found");
  location.reload();
}


// Egg 13

const allRead = [
  "read1", "read2",
  "read3", "read4",
  "read5", "read6",
  "read7", "read8",
  "read9", "read10",
  "read11", "read12",
  "read13", "read14",
  "read15", "read16",
  "read17", "read18",
  "read19", "read20",
  "read21", "read22",
  "read23", "read24",
  "read25", "read26",
  "read27", "read28",
  "read29", "read30",
  "read31", "read32",
  "read33", "read34",
  "read35", "read36",
  "read37", "read38",
  "read39", "read40",
  "read41", "read42",
  "read43", "read44",
  "read45", "read46",
  "read47", "read48",
  "read49", "read50",
]

let allPagesRead = allRead.every(key => localStorage.getItem(key));
if (allPagesRead && !localStorage.getItem("egg13Found")) {
  localStorage.setItem("egg13Found", "true");
  localStorage.setItem("popupReload", "egg13Found");
  location.reload();
}


// Egg 14

document.addEventListener("DOMContentLoaded", () => {

if (localStorage.getItem("popupReload")) {
  const key = localStorage.getItem("popupReload");
  localStorage.removeItem("popupReload");
  openEggPopup(key);
}
    
const easterEggs = document.querySelectorAll('.egg a');

  easterEggs.forEach(egg => {
    egg.addEventListener('click', (e) => {
      if (!localStorage.getItem('egg14Found')) {
        e.preventDefault();
        openEggPopup('egg14Found');
      }
    });
  });
});


// Egg 16

const OldPages = [
  "OldIndex",
  "OldAI",
  "OldESP-32",
  "OldNotes",
  "OldBooks",
];

let allOldVisited = OldPages.every(key => localStorage.getItem(key));
if (allOldVisited && !localStorage.getItem("egg16Found")) {
  localStorage.setItem("egg16Found", "true");
  localStorage.setItem("popupReload", "egg16Found");
  location.reload();
}


// Egg 17

const gavriilCode = [
  "g", "a",
  "v", "r",
  "i", "i",
  "l", "i",
  "s", "s",
  "t", "u",
  "p", "i",
  "d",
];

let gavriilPosition = 0;

document.addEventListener("keydown", (e) => {
  if (e.key === gavriilCode[gavriilPosition]) {
  gavriilPosition++;

  if (gavriilPosition === gavriilCode.length) {

    if (!localStorage.getItem("egg17Found")) {
      localStorage.setItem("egg17Found", "true"); 
      openEggPopup("egg17Found");
    }
    gavriilPosition = 0;
  }
} else {
  gavriilPosition = 0;
  }
});


// Egg 20

const allProjects = [
  "visited_books_project",
  "visited_projects_index",
  "visited_esp-32_project",
  "visited_codingsprint_project",
];

let allProjectsVisited = allProjects.every(key => localStorage.getItem(key));
if (allProjectsVisited && !localStorage.getItem("egg20Found")) {
  localStorage.setItem("egg20Found", "true");
  localStorage.setItem("popupReload", "egg20Found");
  location.reload();
}


// Egg 21

const allMainRead = [
  "read1",
  "read2",
  "read3",
  "read4",
  "read5",
  "read6",
  "read7",
  "read8",
  "read9",
];

let allMainPagesRead = allMainRead.every(key => localStorage.getItem(key));
if (allMainPagesRead && !localStorage.getItem("egg21Found")) {
  localStorage.setItem("egg21Found", "true");
  localStorage.setItem("popupReload", "egg21Found");
  location.reload();
}


// Egg 22

const inspectCode = [
  "i", "c",
  "a", "n",
  "t", "t",
  "h", "i",
  "n", "k",
  "o", "f",
  "a", "w",
  "o", "r",
  "d",
];

let codePosition = 0;

document.addEventListener("keydown", (e) => {
  if (e.key === inspectCode[codePosition]) {
  codePosition++;

  if (codePosition === inspectCode.length) {

    if (!localStorage.getItem("egg22Found")) {
      localStorage.setItem("egg22Found", "true"); 
      openEggPopup("egg22Found");
    }
    codePosition = 0;
  }
} else {
  codePosition = 0;
  }
});


// This cheatcode is for testing only! It gives you all of the eggs :D

const cheatCode = [
  "1", "3",
  "2", "4",
  "3", "5",
];

let cheatPosition = 0;

document.addEventListener("keydown", (e) => {
if (e.key === cheatCode[cheatPosition]) {
  cheatPosition++;

  if (cheatPosition === cheatCode.length) {
    localStorage.setItem("egg1Found", "true");
    localStorage.setItem("egg2Found", "true");
    localStorage.setItem("egg3Found", "true");
    localStorage.setItem("egg4Found", "true");
    localStorage.setItem("egg5Found", "true");
    localStorage.setItem("egg6Found", "true");
    localStorage.setItem("egg7Found", "true");
    localStorage.setItem("egg8Found", "true");
    localStorage.setItem("egg9Found", "true");
    localStorage.setItem("egg10Found", "true");
    localStorage.setItem("egg11Found", "true");
    localStorage.setItem("egg12Found", "true");
    localStorage.setItem("egg13Found", "true");
    localStorage.setItem("egg14Found", "true");
    localStorage.setItem("egg15Found", "true");
    localStorage.setItem("egg16Found", "true");
    localStorage.setItem("egg17Found", "true");
    localStorage.setItem("egg18Found", "true");
    localStorage.setItem("egg19Found", "true");
    localStorage.setItem("egg20Found", "true");
    localStorage.setItem("egg21Found", "true");
    localStorage.setItem("egg22Found", "true");
    localStorage.setItem("egg23Found", "true");
    localStorage.setItem("visits_index", "true");
    localStorage.setItem("timeChecks", "true");
    localStorage.setItem("visited_about", "true");
    localStorage.setItem("visited_ai", "true");
    localStorage.setItem("visited_notes", "true");
    localStorage.setItem("visited_books", "true");
    localStorage.setItem("visited_contact", "true");
    localStorage.setItem("visited_guestbook", "true");
    localStorage.setItem("visited_countdowns", "true");
    localStorage.setItem("visited_index", "true");
    localStorage.setItem("visited_pages", "true");
    localStorage.setItem("visited_projects", "true");
    localStorage.setItem("visited_404", "true");
    localStorage.setItem("visited_guide", "true");
    localStorage.setItem("visited_links", "true");
    localStorage.setItem("OldIndex", "true");
    localStorage.setItem("OldAI", "true");
    localStorage.setItem("OldESP-32", "true");
    localStorage.setItem("OldNotes", "true");
    localStorage.setItem("OldBooks", "true");
    localStorage.setItem("gamblingVisits", "true");
    localStorage.setItem("visited_codingsprint_project", "true");
    localStorage.setItem("visited_projects_index", "true");
    localStorage.setItem("visited_books_project", "true");
    localStorage.setItem("visited_codingsprint_project", "true");
    localStorage.setItem("count01", "true");
    localStorage.setItem("count02", "true");
    localStorage.setItem("count03", "true");
    localStorage.setItem("count04", "true");
    localStorage.setItem("count05", "true");
    localStorage.setItem("count06", "true");
    localStorage.setItem("count07", "true");
    localStorage.setItem("count08", "true");
    localStorage.setItem("count09", "true");
    localStorage.setItem("count10", "true");
    localStorage.setItem("count11", "true");
    localStorage.setItem("count12", "true");
    localStorage.setItem("link1", "true");
    localStorage.setItem("link2", "true");
    localStorage.setItem("link3", "true");
    localStorage.setItem("link4", "true");
    localStorage.setItem("link5", "true");
    localStorage.setItem("link6", "true");
    localStorage.setItem("link7", "true");
    localStorage.setItem("link8", "true");
    localStorage.setItem("link9", "true");
    localStorage.setItem("link10", "true");
    localStorage.setItem("link11", "true");
    localStorage.setItem("link12", "true");
    localStorage.setItem("link13", "true");
    localStorage.setItem("read1", "true");
    localStorage.setItem("read2", "true");
    localStorage.setItem("read3", "true");
    localStorage.setItem("read4", "true");
    localStorage.setItem("read5", "true");
    localStorage.setItem("read6", "true");
    localStorage.setItem("read7", "true");
    localStorage.setItem("read8", "true");
    localStorage.setItem("read9", "true");
    localStorage.setItem("read1", "true");
    localStorage.setItem("read2", "true");
    localStorage.setItem("read3", "true");
    localStorage.setItem("read4", "true");
    localStorage.setItem("read5", "true");
    localStorage.setItem("read6", "true");
    localStorage.setItem("read7", "true");
    localStorage.setItem("read8", "true");
    localStorage.setItem("read9", "true");
    localStorage.setItem("read10", "true");
    localStorage.setItem("read11", "true");
    localStorage.setItem("read12", "true");
    localStorage.setItem("read13", "true");
    localStorage.setItem("read14", "true");
    localStorage.setItem("read15", "true");
    localStorage.setItem("read16", "true");
    localStorage.setItem("read17", "true");
    localStorage.setItem("read18", "true");
    localStorage.setItem("read19", "true");
    localStorage.setItem("read20", "true");
    localStorage.setItem("read21", "true");
    localStorage.setItem("read22", "true");
    localStorage.setItem("read23", "true");
    localStorage.setItem("read24", "true");
    localStorage.setItem("read25", "true");
    localStorage.setItem("read26", "true");
    localStorage.setItem("read27", "true");
    localStorage.setItem("read28", "true");
    localStorage.setItem("read29", "true");
    localStorage.setItem("read30", "true");
    localStorage.setItem("read41", "true");
    localStorage.setItem("read42", "true");
    localStorage.setItem("read43", "true");
    localStorage.setItem("read44", "true");
    localStorage.setItem("read45", "true");
    localStorage.setItem("read46", "true");
    localStorage.setItem("read47", "true");
    localStorage.setItem("read48", "true");
    localStorage.setItem("read49", "true");
    localStorage.setItem("read50", "true");
    localStorage.setItem("keyLinks", "true");
    localStorage.setItem("keyEsc", "true");
    localStorage.setItem("keyHome", "true");
    localStorage.setItem("keyAbout", "true");
    localStorage.setItem("key01", "true");
    localStorage.setItem("key02", "true");
    localStorage.setItem("key03", "true");
    localStorage.setItem("key04", "true");
    localStorage.setItem("key05", "true");
    localStorage.setItem("key06", "true");
    localStorage.setItem("key07", "true");
    localStorage.setItem("key08", "true");
    localStorage.setItem("key09", "true");

    
    location.reload();

    cheatPosition = 0;
  }
} else {
    cheatPosition = 0;
  }
 });