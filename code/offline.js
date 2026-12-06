/*
  document.addEventListener("DOMContentLoaded", () => {
  const ua = navigator.userAgent;

  const isIOS = /iPad|iPod/i.test(ua);
  const isMac = /Macintosh/i.test(ua);

  const allowed = localStorage.getItem("deviceAllowed") === "true";

  if ((isIOS || isMac) && !allowed) {
    window.location.href = "/offline";
  }
});
// NOT DONE
const ansLife = [
    "4", "2"
];

let ansPos = 0;

document.addEventListener("keydown", (e) => {
  if (e.key === ansLife[ansPos]) {
    ansPos++;

    if (ansPos === ansLife.length) {
    if (!localStorage.getItem("egg10_found")) {
      localStorage.setItem("egg10_found", "true"); 
      openEggPopup("egg10_found");
    }
    ansPos = 0;
  }
} else {
  ansPos = 0;
  }
});

*/