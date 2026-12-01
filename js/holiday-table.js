/**
 * The Holiday Table (homepage and holiday page): Christmas Dinner, New Year's
 * packages and fruit platters, built from catering-menu.js so prices live in one place.
 * Each offer shows only while it can still be ordered online.
 */
"use strict";

(function () {
  const box = document.getElementById("holiday-table");
  if (!box || typeof CATERING_MENU === "undefined") return;

  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  // 299 -> "$299", 129.99 -> "$129.99"
  function price(amount) {
    return "$" + (Number.isInteger(amount) ? amount : amount.toFixed(2));
  }

  function category(id) {
    const found = CATERING_MENU.find(function (c) { return c.id === id; });
    return found && categoryInSeason(found) ? found : null;
  }

  // "Order by Monday, Dec 22"
  function deadline(cat) {
    const range = seasonWindow(cat.season, new Date().getFullYear());
    return "Order by " + range.to.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  }

  // "Christmas Dinner for 8–10" -> "8–10"
  function serves(name) {
    const match = name.match(/for (.+)$/);
    return match ? match[1] : name;
  }

  function dinnerHTML(cat) {
    const first = cat.items[0];
    return (
      '<article class="xmas-dinner">' +
        "<h3>Christmas Dinner</h3>" +
        '<ul class="xmas-tiers">' +
          cat.items.map(function (item) {
            return "<li>" +
              '<span class="xmas-tier-price">' + price(item.sizes[0][1]) + "</span>" +
              '<span class="xmas-tier-who">Feeds ' + esc(serves(item.name)) + "</span>" +
              '<span class="xmas-tier-trays">' + esc(item.sizes[0][0]) + ", plus tax</span>" +
            "</li>";
          }).join("") +
        "</ul>" +
        '<p class="xmas-pick">You pick one of each</p>' +
        '<dl class="xmas-courses">' +
          first.choices.map(function (choice) {
            // Each option stays on one line; the dots between them can wrap
            return "<div><dt>" + esc(choice.name) + "</dt><dd>" +
              choice.options.map(function (option) { return '<span class="xmas-opt">' + esc(option) + "</span>"; })
                .join('<span class="xmas-dot" aria-hidden="true"> · </span>') +
              "</dd></div>";
          }).join("") +
        "</dl>" +
        '<p class="xmas-includes">' + esc(XMAS_INCLUDES.replace("Includes", "Every dinner also comes with")) + "</p>" +
        '<p class="xmas-actions">' +
          '<a class="button" href="order.html#christmas">Order Christmas Dinner</a>' +
          '<span class="xmas-deadline">' + esc(deadline(cat)) + "</span>" +
        "</p>" +
      "</article>"
    );
  }

  function packagesHTML(cat) {
    return (
      '<article class="xmas-panel xmas-nye">' +
        "<h3>New Year&rsquo;s Party Packages</h3>" +
        '<ol class="xmas-packages">' +
          cat.items.map(function (item) {
            const picks = item.choices ? " Choose a " + item.choices[0].options.map(function (o) { return o.replace(/^(Small|Large) /, "").toLowerCase(); }).join(" or ") + "." : "";
            return "<li>" +
              '<span class="xmas-pk-price">' + price(item.sizes[0][1]) + "</span>" +
              '<span class="xmas-pk-what">' + esc(item.hint + picks) + "</span>" +
            "</li>";
          }).join("") +
        "</ol>" +
        '<p class="xmas-actions">' +
          '<a class="button button-outline" href="order.html#new-year">Order a Package</a>' +
          '<span class="xmas-deadline">' + esc(deadline(cat)) + "</span>" +
        "</p>" +
      "</article>"
    );
  }

  // The Fresh Fruit Platter is on the catering menu all year (Cold Platters); the season just features it
  function fruitHTML(item) {
    return (
      '<article class="xmas-panel xmas-fruit">' +
        '<img src="images/holiday-fruit-platter.jpg" alt="A fresh fruit platter with watermelon, pineapple, melon, strawberries, grapes, kiwi and blueberries around a bowl of dip" loading="lazy" width="600" height="250">' +
        "<h3>Fresh Fruit Platters</h3>" +
        '<ul class="xmas-sizes">' +
          item.sizes.map(function (size) {
            const parts = size[0].split(", ");
            return "<li><strong>" + price(size[1]) + "</strong><span>" + esc(parts[0]) + "</span><small>" + esc(parts[1] || "") + "</small></li>";
          }).join("") +
        "</ul>" +
        '<p class="xmas-actions">' +
          '<a class="button button-outline" href="order.html#cold-platters">Order a Platter</a>' +
          '<span class="xmas-deadline">Order 3 days ahead</span>' +
        "</p>" +
      "</article>"
    );
  }

  const dinner = category("christmas");

  // The banner's order deadline ("Christmas dinners: order by Monday, Dec 22")
  const note = document.querySelector("[data-xmas-deadline]");
  if (note && dinner) {
    note.textContent = "Christmas dinners: " + deadline(dinner).replace("Order", "order");
    note.hidden = false;
  }
  const packages = category("new-year");
  const coldPlatters = CATERING_MENU.find(function (c) { return c.id === "cold-platters"; });
  const fruit = coldPlatters && coldPlatters.items.find(function (item) { return item.name === "Fresh Fruit Platter"; });
  const side = (packages ? packagesHTML(packages) : "") + (fruit ? fruitHTML(fruit) : "");

  const grid = box.querySelector("[data-table]");
  if (!dinner && !side) {
    grid.innerHTML =
      '<div class="xmas-closed"><p>Holiday catering orders are closed for this year. Thank you for celebrating with us.</p>' +
      '<p>Trays, heroes and platters are on the <a href="catering.html">catering menu</a> every day.</p></div>';
  } else {
    grid.innerHTML = (dinner ? dinnerHTML(dinner) : "") + (side ? '<div class="xmas-side">' + side + "</div>" : "");
    grid.classList.toggle("xmas-grid-single", !dinner || !side);
  }
  box.hidden = false;
  // Slide the panels in as they scroll into view (js/animate.js; skipped with reduced motion)
  if (window.FDReveal) window.FDReveal(box.querySelectorAll(".xmas-dinner, .xmas-panel"));
})();
