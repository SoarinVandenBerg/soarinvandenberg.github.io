const randomButton = document.getElementById("randomPageButton");

const allPages = [

  "https://soarinvandenberg.ca/clutter/life",
  "https://soarinvandenberg.ca/clutter/offline",
  "https://soarinvandenberg.ca/lock",
  "https://soarinvandenberg.ca/unlock",
  "https://soarinvandenberg.ca/clutter/guestbook",
  "https://soarinvandenberg.ca/countdowns",
  "https://soarinvandenberg.ca/countdowns/01",
  "https://soarinvandenberg.ca/countdowns/02",
  "https://soarinvandenberg.ca/countdowns/03",
  "https://soarinvandenberg.ca/countdowns/04",
  "https://soarinvandenberg.ca/countdowns/05",
  "https://soarinvandenberg.ca/countdowns/06",
  "https://soarinvandenberg.ca/countdowns/07",
  "https://soarinvandenberg.ca/countdowns/08",
  "https://soarinvandenberg.ca/countdowns/09",
  "https://soarinvandenberg.ca/countdowns/10",
  "https://soarinvandenberg.ca/countdowns/11",
  "https://soarinvandenberg.ca/countdowns/12",
  "https://soarinvandenberg.ca/old/ai",
  "https://soarinvandenberg.ca/old/esp-32",
  "https://soarinvandenberg.ca/old",
  "https://soarinvandenberg.ca/videos/podcasts/dearhankandjohn",
  "https://soarinvandenberg.ca/videos/podcasts/humanswithhank",
  "https://soarinvandenberg.ca/videos/podcasts",
  "https://soarinvandenberg.ca/videos/podcasts/waveform",
  "https://soarinvandenberg.ca/projects/esp-32",
  "https://soarinvandenberg.ca/projects",
  "https://soarinvandenberg.ca/videos",
  "https://soarinvandenberg.ca/videos/searchengine",
  "https://soarinvandenberg.ca/404",
  "https://soarinvandenberg.ca/about",
  "https://soarinvandenberg.ca/ai",
  "https://soarinvandenberg.ca/books",
  "https://soarinvandenberg.ca/contact",
  "https://soarinvandenberg.ca/easter-eggs",
  "https://soarinvandenberg.ca/ideas",
  "https://soarinvandenberg.ca",
  "https://soarinvandenberg.ca/links",
  "https://soarinvandenberg.ca/notes",
  "https://soarinvandenberg.ca/pages",
  "https://soarinvandenberg.ca/cheatcodes",
  "https://soarinvandenberg.ca/guide",
  "https://soarinvandenberg.ca/template",
  "https://soarinvandenberg.ca/projects/codingsprint",
  "https://soarinvandenberg.ca/videos/hankgreen",
  "https://soarinvandenberg.ca/videos/davidachu",
  "https://soarinvandenberg.ca/videos/bog",
  "https://soarinvandenberg.ca/videos/stuffmadehere",
  "https://soarinvandenberg.ca/videos/morelykert",
  "https://soarinvandenberg.ca/videos/vlogbrothers",
  "https://soarinvandenberg.ca/videos/commentviewer",
];

if (randomButton) {
  randomButton.addEventListener("click", (e) => {
    let clicks = Number(localStorage.getItem("randomVisits") || 0);
     clicks++;
     localStorage.setItem("randomVisits", clicks);

    if (clicks >= 25 && !localStorage.getItem("egg18Found")) {
    localStorage.setItem("egg18Found", "true");

      if (typeof openEggPopup === "function") {
        e.preventDefault();
        openEggPopup("egg18Found");

        return;
      }
    }

    const randomIndex = Math.floor(Math.random() * allPages.length);
    window.open(allPages[randomIndex], '_blank', 'noopener, noreferrer');
  });
}