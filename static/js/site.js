(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* Link lists in the masthead. One is open at a time. */
  function initMastLists() {
    var btns = Array.prototype.slice.call(document.querySelectorAll(".mast-more"));
    if (!btns.length) return;

    function show(btn) {
      btns.forEach(function (b) {
        b.setAttribute("aria-expanded", String(b === btn));
      });
    }

    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        show(b.getAttribute("aria-expanded") === "true" ? null : b);
      });
    });

    /* A click outside the list or on a link closes it. */
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".mast-group") || e.target.closest(".mast-list a")) show(null);
    });

    /* Escape returns the focus to the button. */
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var open = document.querySelector('.mast-more[aria-expanded="true"]');
      if (!open) return;
      show(null);
      open.focus();
    });
  }

  initMastLists();

  var btn = document.querySelector(".mast-toggle");
  var nav = document.getElementById("mast-nav");
  if (!btn || !nav) return;

  function set(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  }

  btn.addEventListener("click", function () {
    set(btn.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") set(false);
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) set(false);
  });
})();
