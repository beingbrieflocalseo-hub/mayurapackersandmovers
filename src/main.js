(function () {
  "use strict";
  var doc = document;
  doc.documentElement.classList.add("js");

  /* ---------- mobile navigation ---------- */
  var header = doc.querySelector(".header");
  var toggle = doc.querySelector(".nav-toggle");
  function setNav(open) {
    doc.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      setNav(!doc.body.classList.contains("nav-open"));
    });
    doc.querySelectorAll("#site-nav a").forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
  }
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- reveal on scroll ---------- */
  var items = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = ((i % 4) * 70) + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- gallery lightbox ---------- */
  var lb = doc.getElementById("lightbox");
  if (lb && typeof lb.showModal === "function") {
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector(".lightbox__caption");
    doc.querySelectorAll(".gallery__item").forEach(function (b) {
      b.addEventListener("click", function () {
        lbImg.src = b.dataset.full;
        lbImg.alt = b.dataset.alt;
        lbCap.textContent = b.dataset.alt;
        lb.showModal();
      });
    });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest(".lightbox__close")) lb.close(); });
  }

  /* ---------- WhatsApp enquiry forms ---------- */
  function setError(field, msg) {
    var wrap = field.closest(".field");
    var out = wrap.querySelector(".field__error");
    wrap.classList.toggle("has-error", !!msg);
    out.textContent = msg || "";
    field.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function normaliseMobile(v) {
    var d = String(v).replace(/[\s\-().]/g, "");
    if (d.indexOf("+91") === 0) d = d.slice(3);
    else if (d.indexOf("0091") === 0) d = d.slice(4);
    else if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    else if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }
  function validate(field) {
    var v = field.value.trim();
    var label = (field.closest(".field").querySelector("label").textContent || "").replace("*", "").trim();
    if (field.required && !v) { setError(field, "Please enter " + (field.tagName === "SELECT" ? "a " : "your ") + label.toLowerCase() + "."); return false; }
    if (field.name === "mobile" && v) {
      if (!/^[6-9]\d{9}$/.test(normaliseMobile(v))) {
        setError(field, "Enter a valid 10-digit Indian mobile number."); return false;
      }
    }
    if (field.name === "date" && v) {
      var today = new Date(); today.setHours(0, 0, 0, 0);
      if (new Date(v + "T00:00:00") < today) { setError(field, "Please choose today or a future date."); return false; }
    }
    setError(field, ""); return true;
  }
  function fmtDate(v) {
    if (!v) return "";
    var p = v.split("-");
    return p[2] + "/" + p[1] + "/" + p[0];
  }

  doc.querySelectorAll("form[data-wa-form]").forEach(function (form) {
    var fields = form.querySelectorAll("input, select, textarea");
    var dateEl = form.querySelector('input[type="date"]');
    if (dateEl) {
      var t = new Date();
      dateEl.min = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
    }
    fields.forEach(function (f) {
      f.addEventListener("blur", function () { if (f.value || f.closest(".field").classList.contains("has-error")) validate(f); });
      f.addEventListener("input", function () { if (f.closest(".field").classList.contains("has-error")) validate(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, first = null;
      fields.forEach(function (f) { if (!validate(f)) { ok = false; if (!first) first = f; } });
      if (!ok) { first.focus(); return; }
      var d = {};
      fields.forEach(function (f) { d[f.name] = f.value.trim(); });
      var lines;
      if (form.dataset.waForm === "quote") {
        lines = [
          "Hello Mayura Packers and Movers, I would like a moving quote.",
          "",
          "*Name:* " + d.name,
          "*Mobile:* " + normaliseMobile(d.mobile),
          "*Moving From:* " + d.from,
          "*Moving To:* " + d.to,
          "*Moving Date:* " + (fmtDate(d.date) || "Not decided yet"),
          "*Type of Shifting:* " + d.type,
          "*Additional Requirements:* " + (d.notes || "None")
        ];
      } else {
        lines = [
          "Hello Mayura Packers and Movers, I have an enquiry.",
          "",
          "*Name:* " + d.name,
          "*Mobile:* " + normaliseMobile(d.mobile),
          "*Message:* " + d.notes
        ];
      }
      var url = "https://wa.me/" + form.dataset.wa + "?text=" + encodeURIComponent(lines.join("\n"));
      var w = window.open(url, "_blank", "noopener");
      if (!w) window.location.href = url; // popup blocked fallback
    });
  });
})();
