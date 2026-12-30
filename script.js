// portfolio interactions — no dependencies
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* year */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* topbar + scroll progress */
  var topbar = document.getElementById("topbar");
  var bar = document.getElementById("progress-bar");
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (topbar) topbar.classList.toggle("scrolled", y > 24);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* reveal on scroll */
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var siblings = Array.prototype.slice.call(
          el.parentElement ? el.parentElement.children : []
        ).filter(function (n) { return n.classList && n.classList.contains("reveal"); });
        var i = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = Math.min(i * 70, 350) + "ms";
        el.classList.add("in");
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
    /* safety net: anything already on screen reveals even if the observer is late */
    function sweep() {
      items.forEach(function (el) {
        if (el.classList.contains("in")) return;
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.96 && r.bottom > 0) el.classList.add("in");
      });
    }
    setTimeout(sweep, 700);
    window.addEventListener("load", sweep);
  }

  /* hero word lift */
  document.querySelectorAll("[data-split] .line").forEach(function (line, i) {
    line.innerHTML = "<span>" + line.innerHTML + "</span>";
    var inner = line.firstElementChild;
    inner.style.transform = "translateY(105%)";
    inner.style.transition = "transform .9s cubic-bezier(.22,1,.36,1) " + (0.08 * i + 0.1) + "s";
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { inner.style.transform = "none"; });
    });
  });

  /* card spotlight */
  if (!reduce) {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
    });
  }

  /* external links: new tab + safe rel */
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (a.hostname && a.hostname !== window.location.hostname) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  });
})();
