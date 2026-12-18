"use strict";

const guestName = new URLSearchParams(window.location.search).get("to")?.trim();
if (guestName) {
  document.querySelector("#cover-guest").textContent = guestName.slice(0, 80);
}

document.querySelector("#open-invitation").addEventListener("click", () => {
  const cover = document.querySelector("#cover");
  const invitation = document.querySelector("#invitation");
  cover.hidden = true;
  invitation.hidden = false;
  invitation.scrollIntoView({ behavior: "smooth", block: "start" });
});
