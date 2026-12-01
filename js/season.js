/**
 * Seasonal look for the whole site. Sets <html data-season="christmas"> from
 * Dec 1 through Jan 1, and CSS (section 13) dresses every page from that.
 * Preview any time with ?season=christmas, and go back with ?season=none.
 * Loaded in <head> without defer so the page never flashes the normal look.
 */
"use strict";

(function () {
  function seasonFor(day) {
    const month = day.getMonth();   // 0 = January, 11 = December
    if (month === 11 || (month === 0 && day.getDate() === 1)) return "christmas";
    return "";
  }

  let season = seasonFor(new Date());
  try {
    const asked = new URLSearchParams(location.search).get("season");
    if (asked !== null) sessionStorage.setItem("fd-season", asked);
    const saved = sessionStorage.getItem("fd-season");
    if (saved !== null) season = saved === "none" ? "" : saved;
  } catch (error) {
    // Private mode or blocked storage: keep the date-based season
  }

  if (!season) return;
  document.documentElement.dataset.season = season;

  // Menu link to the holiday page on every page (flyers.js renames it if staff upload a menu)
  document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector(".main-nav ul");
    if (!list) return;
    const existing = list.querySelector('a[href="holiday.html"]');
    if (existing) {
      if (existing.textContent === "Holiday Menu") existing.textContent = "Christmas";
      return;
    }
    const item = document.createElement("li");
    item.innerHTML = '<a class="nav-holiday" href="holiday.html">Christmas</a>';
    const catering = list.querySelector('a[href="catering.html"]');
    list.insertBefore(item, catering ? catering.parentElement.nextSibling : null);
  });
})();
