  document.addEventListener("DOMContentLoaded", () => {
  const allowed = localStorage.getItem("deviceAllowed");

  if (allowed === "false" && window.location.pathname !== "../clutter/offline") {
    window.location.href = "../clutter/offline";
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

    if (lockPosition === lockCode.length) {
    localStorage.setItem("deviceAllowed", "false");
    window.location.href = "../clutter/offline";
    lockPosition = 0;
    }
  } else {
  lockPosition = 0;
  }
});

