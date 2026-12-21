let totalEggs = 22;
let foundEggs = 0;

if (localStorage.getItem("egg1Found")) foundEggs++;
if (localStorage.getItem("egg2Found")) foundEggs++;
if (localStorage.getItem("egg3Found")) foundEggs++;
if (localStorage.getItem("egg4Found")) foundEggs++;
if (localStorage.getItem("egg5Found")) foundEggs++;
if (localStorage.getItem("egg6Found")) foundEggs++;
if (localStorage.getItem("egg7Found")) foundEggs++;
if (localStorage.getItem("egg8Found")) foundEggs++;
if (localStorage.getItem("egg9Found")) foundEggs++;
if (localStorage.getItem("egg10Found")) foundEggs++;
if (localStorage.getItem("egg11Found")) foundEggs++;
if (localStorage.getItem("egg12Found")) foundEggs++;
if (localStorage.getItem("egg13Found")) foundEggs++;
if (localStorage.getItem("egg14Found")) foundEggs++;
if (localStorage.getItem("egg15Found")) foundEggs++;
if (localStorage.getItem("egg16Found")) foundEggs++;
if (localStorage.getItem("egg17Found")) foundEggs++;
if (localStorage.getItem("egg18Found")) foundEggs++;
if (localStorage.getItem("egg19Found")) foundEggs++;
if (localStorage.getItem("egg20Found")) foundEggs++;
if (localStorage.getItem("egg21Found")) foundEggs++;
if (localStorage.getItem("egg22Found")) foundEggs++;
if (localStorage.getItem("egg23Found")) foundEggs++;

if (foundEggs === 0) {
  document.getElementById("eggListHead").style.display = "none";
}
else {
  document.getElementById("eggListHead").style.display = "";
}

document.getElementById("eggCount").innerText =
`${foundEggs}/${totalEggs} Easter Eggs Found!`;

let list = document.getElementById("eggList");

const listEggs = [
  { key: "egg1Found", text: "-The bottom-right button" },
  { key: "egg2Found", text: "-Use every available shortcut!" },
  { key: "egg3Found", text: "-Go to every separate countdown!" },
  { key: "egg4Found", text: "-Find the typo in the book reviews" },
  { key: "egg5Found", text: "-Beat the easter egg game!" },
  { key: "egg6Found", text: "-Visit a page that doesn't exist" },
  { key: "egg7Found", text: "-Easter egg for getting them all!" },
  { key: "egg8Found", text: "-Type the Konami code to unlock" },
  { key: "egg9Found", text: "-Visit the site 25 times!" },
  { key: "egg10Found", text: "-Type 42, the answer to everything" },
  { key: "egg11Found", text: "-Find the egg in the notes page" },
  { key: "egg12Found", text: "-Click on every link in the links" },
  { key: "egg13Found", text: "-Read every page on the site! (41 total)" },
  { key: "egg14Found", text: "-Find the original link to this page" },
  { key: "egg15Found", text: "-Scroll to the end of the books" },
  { key: "egg16Found", text: "-Archivist! Explore the forgotten pages" },
  { key: "egg17Found", text: "-It should say soarin is stew pid instead" },
  { key: "egg18Found", text: "-Gambling addict! Press random 25 times!" },
  { key: "egg19Found", text: "-Free from Corporation Rim!" },
  { key: "egg20Found", text: "-Visit every project on projects page!" },
  { key: "egg21Found", text: "-Read the pages on the main tree" },
  { key: "egg22Found", text: "-Find the codeword by looking at the code!" },
  { key: "egg23Found", text: "-Check the countdowns page 100 times!" },
]

listEggs.forEach(egg => {
  if (localStorage.getItem(egg.key)) {
    let item = document.createElement("li");
    item.innerText = egg.text;
    list.appendChild(item);
  }
});

  document.getElementById("resetEggs").addEventListener("click",() => {
    const overlay = document.querySelector(".verify");
    const yesBtn = document.querySelector(".yes");
    const noBtn = document.querySelector(".no");

    overlay.style.display = "flex";

    yesBtn.onclick = () => {
      overlay.style.display = "none";

    localStorage.removeItem("egg1Found");
    localStorage.removeItem("egg2Found");
    localStorage.removeItem("egg3Found");
    localStorage.removeItem("egg4Found");
    localStorage.removeItem("egg5Found");
    localStorage.removeItem("egg6Found");
    localStorage.removeItem("egg7Found");
    localStorage.removeItem("egg8Found");
    localStorage.removeItem("egg9Found");
    localStorage.removeItem("egg10Found");
    localStorage.removeItem("egg11Found");
    localStorage.removeItem("egg12Found");
    localStorage.removeItem("egg13Found");
    localStorage.removeItem("egg14Found");
    localStorage.removeItem("egg15Found");
    localStorage.removeItem("egg16Found");
    localStorage.removeItem("egg17Found");
    localStorage.removeItem("egg18Found");
    localStorage.removeItem("egg19Found");
    localStorage.removeItem("egg20Found");
    localStorage.removeItem("egg21Found");
    localStorage.removeItem("egg22Found");
    localStorage.removeItem("egg23Found");
    localStorage.removeItem("timeChecks");
    localStorage.removeItem("visits_index");
    localStorage.removeItem("visited_about");
    localStorage.removeItem("visited_ai");
    localStorage.removeItem("visited_notes");
    localStorage.removeItem("visited_books");
    localStorage.removeItem("visited_contact");
    localStorage.removeItem("visited_guestbook");
    localStorage.removeItem("visited_countdowns");
    localStorage.removeItem("visited_index");
    localStorage.removeItem("visited_pages");
    localStorage.removeItem("visited_projects");
    localStorage.removeItem("visited_links");
    localStorage.removeItem("visited_404");
    localStorage.removeItem("visited_guide");
    localStorage.removeItem("visited_codingsprint_project");
    localStorage.removeItem("visited_esp-32_project");
    localStorage.removeItem("visited_projects_index");
    localStorage.removeItem("visited_books_project");
    localStorage.removeItem("gamblingVisits");
    localStorage.removeItem("randomVisits");
    localStorage.removeItem("OldESP-32");
    localStorage.removeItem("OldAI");
    localStorage.removeItem("OldIndex");
    localStorage.removeItem("OldNotes");
    localStorage.removeItem("OldBooks");
    localStorage.removeItem("count01");
    localStorage.removeItem("count02");
    localStorage.removeItem("count03");
    localStorage.removeItem("count04");
    localStorage.removeItem("count05");
    localStorage.removeItem("count06");
    localStorage.removeItem("count07");
    localStorage.removeItem("count08");
    localStorage.removeItem("count09");
    localStorage.removeItem("count10");
    localStorage.removeItem("count11");
    localStorage.removeItem("count12");
    localStorage.removeItem("link1");
    localStorage.removeItem("link2");
    localStorage.removeItem("link3");
    localStorage.removeItem("link4");
    localStorage.removeItem("link5");
    localStorage.removeItem("link6");
    localStorage.removeItem("link7");
    localStorage.removeItem("link8");
    localStorage.removeItem("link9");
    localStorage.removeItem("link10");
    localStorage.removeItem("link11");
    localStorage.removeItem("link12");
    localStorage.removeItem("link13");
    localStorage.removeItem("link14");
    localStorage.removeItem("read1");
    localStorage.removeItem("read2");
    localStorage.removeItem("read3");
    localStorage.removeItem("read4");
    localStorage.removeItem("read5");
    localStorage.removeItem("read6");
    localStorage.removeItem("read7");
    localStorage.removeItem("read8");
    localStorage.removeItem("read9");
    localStorage.removeItem("read10");
    localStorage.removeItem("read11");
    localStorage.removeItem("read12");
    localStorage.removeItem("read13");
    localStorage.removeItem("read14");
    localStorage.removeItem("read15");
    localStorage.removeItem("read16");
    localStorage.removeItem("read17");
    localStorage.removeItem("read18");
    localStorage.removeItem("read19");
    localStorage.removeItem("read20");
    localStorage.removeItem("read21");
    localStorage.removeItem("read22");
    localStorage.removeItem("read23");
    localStorage.removeItem("read24");
    localStorage.removeItem("read25");
    localStorage.removeItem("read26");
    localStorage.removeItem("read27");
    localStorage.removeItem("read28");
    localStorage.removeItem("read29");
    localStorage.removeItem("read30");
    localStorage.removeItem("read31");
    localStorage.removeItem("read32");
    localStorage.removeItem("read33");
    localStorage.removeItem("read34");
    localStorage.removeItem("read35");
    localStorage.removeItem("read36");
    localStorage.removeItem("read37");
    localStorage.removeItem("read38");
    localStorage.removeItem("read39");
    localStorage.removeItem("read40");
    localStorage.removeItem("read41");
    localStorage.removeItem("read42");
    localStorage.removeItem("read43");
    localStorage.removeItem("read44");
    localStorage.removeItem("read45");
    localStorage.removeItem("read46");
    localStorage.removeItem("read47");
    localStorage.removeItem("read48");
    localStorage.removeItem("read49");
    localStorage.removeItem("read50");
    localStorage.removeItem("keyLinks", "true");
    localStorage.removeItem("keyEsc", "true");
    localStorage.removeItem("keyHome", "true");
    localStorage.removeItem("keyAbout", "true");
    localStorage.removeItem("key01", "true");
    localStorage.removeItem("key02", "true");
    localStorage.removeItem("key03", "true");
    localStorage.removeItem("key04", "true");
    localStorage.removeItem("key05", "true");
    localStorage.removeItem("key06", "true");
    localStorage.removeItem("key07", "true");
    localStorage.removeItem("key08", "true");
    localStorage.removeItem("key09", "true");

    location.reload();
    }
    
  noBtn.onclick = () => {
    overlay.style.display = "none";
  }
});