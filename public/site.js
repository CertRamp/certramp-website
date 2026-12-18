/*
 * Static-page behaviour for CertRamp pages served without React hydration.
 * scripts/prune-export.mjs strips the React runtime and its inline RSC payload
 * from content pages (to stay under the 50 MB host quota) and adds this file
 * instead. It reproduces the only client behaviour those pages need:
 *   1. the mobile menu (src/components/layout/Nav.tsx, MobileNav)
 *   2. analytics events (src/components/analytics/Tracked.tsx, src/lib/analytics.ts)
 * plus the glossary search and the catalogue filters (/practice-exams/).
 */
(function () {
  "use strict";

  /* ── Analytics (mirrors track() in src/lib/analytics.ts, provider umami) ── */
  var queue = [];
  function send(event, props) {
    try {
      window.dispatchEvent(new CustomEvent("certramp:analytics", { detail: Object.assign({ event: event }, props) }));
      if (window.umami && typeof window.umami.track === "function") window.umami.track(event, props);
      else queue.push([event, props]);
    } catch {
      /* Analytics must never break navigation. */
    }
  }
  function flush() {
    if (!(window.umami && typeof window.umami.track === "function")) return false;
    while (queue.length) {
      var item = queue.shift();
      try { window.umami.track(item[0], item[1]); } catch { /* ignore */ }
    }
    return true;
  }
  function props(el) {
    try { return JSON.parse(el.getAttribute("data-track-props") || "{}"); } catch { return {}; }
  }

  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest("[data-track]") : null;
    if (el) send(el.getAttribute("data-track"), props(el));
  }, true);

  function initViews() {
    var views = document.querySelectorAll("[data-track-view]");
    for (var i = 0; i < views.length; i++) send(views[i].getAttribute("data-track-view"), props(views[i]));
    // The Umami script loads with defer; deliver queued events once it is ready.
    var tries = 0;
    var timer = setInterval(function () { if (flush() || ++tries > 40) clearInterval(timer); }, 250);
  }

  /* ── Mobile menu ── */
  function initMenu() {
    var button = document.querySelector("[data-mobile-menu-toggle]");
    var panel = document.getElementById("mobile-menu");
    if (!button || !panel) return;
    var label = button.querySelector("[data-open-label]");
    function set(open) {
      button.setAttribute("aria-expanded", open ? "true" : "false");
      panel.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
      if (label) label.textContent = label.getAttribute(open ? "data-close-label" : "data-open-label");
    }
    button.addEventListener("click", function () { set(panel.hidden); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { set(false); button.focus(); }
    });
  }

  /* ── Brevo double opt-in forms: exam change alerts and newsletter ── */
  function initAlerts() {
    var forms = document.querySelectorAll("form[data-alert-form]");
    for (var i = 0; i < forms.length; i++) {
      forms[i].addEventListener("submit", function (e) {
        var form = e.currentTarget;
        if (!window.fetch || !window.FormData) return; // plain POST in a new tab
        e.preventDefault();
        var status = form.querySelector("[data-alert-status]");
        var btn = form.querySelector("button[type=submit]");
        if (btn) btn.disabled = true;
        var url = form.action + (form.action.indexOf("?") < 0 ? "?" : "&") + "isAjax=1";
        fetch(url, { method: "POST", body: new FormData(form), mode: "cors" })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            var ok = j && j.success;
            if (status) status.textContent = form.getAttribute(ok ? "data-ok" : "data-err");
            if (ok) { form.reset(); send(form.getAttribute("data-event") || "exam_alert_signup", { location: form.getAttribute("data-location") || location.pathname }); }
          })
          .catch(function () { form.submit(); })
          .then(function () { if (btn) btn.disabled = false; });
      });
    }
  }

  /* ── Glossary search (src/components/blocks/GlossarySearch.tsx) ── */
  function initGlossary() {
    var box = document.querySelector("[data-glossary-search]");
    var root = document.getElementById("glossary-list");
    if (!box || !root) return;
    var input = box.querySelector("input");
    var status = box.querySelector("[data-glossary-status]");
    box.hidden = false;
    function filter() {
      var needle = input.value.trim().toLowerCase();
      var shown = 0;
      var items = root.querySelectorAll("[data-glossary-text]");
      for (var i = 0; i < items.length; i++) {
        var hay = ((items[i].getAttribute("data-glossary-text") || "") + " " + items[i].textContent).toLowerCase();
        var hit = !needle || hay.indexOf(needle) >= 0;
        items[i].hidden = !hit;
        if (hit) shown++;
      }
      var groups = root.querySelectorAll("[data-letter-group]");
      for (var g = 0; g < groups.length; g++) groups[g].hidden = !groups[g].querySelector("[data-glossary-text]:not([hidden])");
      status.textContent = !needle ? "" : shown === 0 ? box.getAttribute("data-empty") : box.getAttribute("data-count").replace("{n}", String(shown));
    }
    input.addEventListener("input", filter);
    if (input.value) filter();
  }

  /* ── Catalogue filters (src/components/marketing/CatalogueBrowser.tsx) ── */
  function initCatalogue() {
    var root = document.querySelector("[data-catalogue]");
    if (!root) return;
    var get = function (name) { return root.querySelector('[data-filter="' + name + '"]'); };
    var q = get("q"), level = get("level"), provider = get("provider"), lang = get("lang");
    var status = root.querySelector("[data-catalogue-status]");
    var empty = root.querySelector("[data-catalogue-empty]");
    var cards = root.querySelectorAll("[data-cert]");
    var sections = root.querySelectorAll("[data-catalogue-section]");
    var total = cards.length;
    var norm = function (s) { return String(s || "").toLowerCase().replace(/[^a-z0-9+]+/g, " ").trim(); };
    for (var c = 0; c < cards.length; c++) cards[c]._hay = norm(cards[c].getAttribute("data-hay"));

    function apply() {
      var words = norm(q.value).split(" ").filter(Boolean);
      var lv = level.value, pv = provider.value, lg = lang.value, shown = 0;
      for (var i = 0; i < cards.length; i++) {
        var el = cards[i], hit = true;
        if (lv !== "all" && el.getAttribute("data-level") !== lv) hit = false;
        else if (pv !== "all" && el.getAttribute("data-provider") !== pv) hit = false;
        else if (lg !== "all" && (" " + el.getAttribute("data-langs") + " ").indexOf(" " + lg + " ") < 0) hit = false;
        else for (var w = 0; w < words.length; w++) if (el._hay.indexOf(words[w]) < 0) { hit = false; break; }
        el.hidden = !hit;
        if (hit) shown++;
      }
      for (var s = 0; s < sections.length; s++) {
        var n = sections[s].querySelectorAll("[data-cert]:not([hidden])").length;
        sections[s].hidden = n === 0;
        var count = sections[s].querySelector("[data-catalogue-count]");
        if (count) count.textContent = String(n);
      }
      status.textContent = shown === total ? total + " certifications" : shown + " of " + total + " certifications";
      empty.hidden = shown !== 0;
    }

    var timer;
    q.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(apply, 80); });
    level.addEventListener("change", apply);
    provider.addEventListener("change", apply);
    lang.addEventListener("change", apply);
    root.querySelector("[data-catalogue-clear]").addEventListener("click", function () {
      q.value = ""; level.value = "all"; provider.value = "all"; lang.value = "all"; apply(); q.focus();
    });
    // Pre-fill from the homepage search (/practice-exams/?q=SC-200). Browsers may also restore
    // field values on back/forward navigation, so apply whatever the fields hold now.
    var fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) q.value = fromUrl.slice(0, 80);
    if (q.value || level.value !== "all" || provider.value !== "all" || lang.value !== "all") apply();
  }

  /* Exam pages: the mobile sticky CTA waits until the hero CTA has scrolled out of view. */
  function initStickyCta() {
    var bar = document.querySelector("[data-sticky-cta]");
    var anchor = document.querySelector("[data-sticky-anchor]");
    if (!bar || !anchor || !("IntersectionObserver" in window)) return;
    bar.setAttribute("data-hidden", "");
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      var above = e.boundingClientRect.top < 0;
      if (e.isIntersecting || !above) bar.setAttribute("data-hidden", "");
      else bar.removeAttribute("data-hidden");
    }).observe(anchor);
  }

  function init() { initMenu(); initViews(); initAlerts(); initGlossary(); initCatalogue(); initStickyCta(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
