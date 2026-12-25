(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile menu ---------- */
  var toggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  function setMenu(open) {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.hidden = !open;
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 767) setMenu(false);
    });
  }

  /* ---------- subtle scroll reveal ---------- */
  var revealTargets = document.querySelectorAll(
    ".hero-copy > *, .hero-figure, .sec-head, .about-body > *, .section-intro," +
    ".program, .tile, .results-grid, .contact-bn, .contact-copy, .contact-actions, .gallery-foot"
  );

  if (!reduceMotion && "IntersectionObserver" in window) {
    revealTargets.forEach(function (el) { el.classList.add("reveal"); });

    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- active nav link ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".desktop-nav a[href^='#'], .mobile-nav a[href^='#']");

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- WhatsApp form ---------- */
  var WA_NUMBER = "918918288236";
  var waForm = document.getElementById("apply");
  if (waForm) {
    var errBox = document.getElementById("form-error");
    function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; }
    function markInvalid(id, bad) {
      var el = document.getElementById(id);
      if (el) el.setAttribute("aria-invalid", bad ? "true" : "false");
    }
    waForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = val("f-name"), age = val("f-age"), city = val("f-city"),
          goal = val("f-goal"), diet = val("f-diet"), program = val("f-program"), msg = val("f-message");
      var missing = [];
      if (!name) missing.push("name"); markInvalid("f-name", !name);
      if (!age) missing.push("age"); markInvalid("f-age", !age);
      if (!city) missing.push("city"); markInvalid("f-city", !city);
      if (!program) missing.push("program"); markInvalid("f-program", !program);
      if (missing.length) {
        errBox.hidden = false;
        errBox.textContent = "Please fill: " + missing.join(", ") + ".";
        var firstBad = document.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }
      errBox.hidden = true;
      var lines = [
        "Hi Suman, I want to start training.",
        "",
        "Name: " + name,
        "Age: " + age,
        "City: " + city
      ];
      if (goal) lines.push("Goal: " + goal);
      if (diet) lines.push("Diet: " + diet);
      lines.push("Program: " + program);
      if (msg) lines.push("", "Message: " + msg);
      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
    waForm.addEventListener("input", function (e) {
      if (e.target && e.target.id) markInvalid(e.target.id, false);
    });
  }

  /* ---------- back to top ---------- */
  var toTop = document.getElementById("to-top");
  if (toTop) {
    function updateToTop() { toTop.hidden = window.scrollY < 600; }
    window.addEventListener("scroll", updateToTop, { passive: true });
    updateToTop();
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
})();
