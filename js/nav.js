/**
 * Phone menu: on small screens the links fold into a "Menu" dropdown.
 * Loaded in <head> without defer so the links never flash open first.
 * Without JavaScript the links simply stay visible, as before.
 */
"use strict";

(function () {
  document.documentElement.classList.add("has-nav-toggle");

  document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector(".site-header .container");
    const nav = header && header.querySelector(".main-nav");
    if (!nav) return;

    nav.id = nav.id || "main-nav";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "nav-toggle";
    button.setAttribute("aria-controls", nav.id);
    button.setAttribute("aria-expanded", "false");
    button.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">' +
        '<path class="nav-toggle-line nav-toggle-top" d="M4 7h16"/>' +
        '<path class="nav-toggle-line nav-toggle-mid" d="M4 12h16"/>' +
        '<path class="nav-toggle-line nav-toggle-bot" d="M4 17h16"/>' +
      "</svg><span>Menu</span>";
    header.insertBefore(button, nav);

    function setOpen(open) {
      button.setAttribute("aria-expanded", String(open));
      button.querySelector("span").textContent = open ? "Close" : "Menu";
      header.parentElement.classList.toggle("nav-open", open);
    }

    button.addEventListener("click", function () {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    // Close with Escape, and after picking a link (for #jump links on the same page)
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        button.focus();
      }
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
  });
})();
