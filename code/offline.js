  document.addEventListener("DOMContentLoaded", () => {
  const allowed = localStorage.getItem("deviceAllowed") === "true";

  if (allowed === "false" && window.location.pathname !== "/offline") {
    window.location.href = "/offline";
  }
});


const lockCode = [
    "l", "o", 
    "c", "k"
];

let lockPosition = 0;



document.addEventListener("keydown", (e) => {
  if (e.key === lockCode[lockPosition]) {
    lockPosition++;

    if (lockCode === lockPosition.length) {
    localStorage.setItem("deviceAllowed", "false");
    window.location.href = "/offline";
    lockPosition = 0;
    }
  } else {
  lockPosition = 0;
  }
});

