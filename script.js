/* ==========================================================================
   Ahmed Ayman | Personal links page
   ========================================================================== */

/* --------------------------------------------------------------------------
   LINKS CONFIG
   Replace the URLs below with your real profiles. This is the only place
   you need to edit. Set a value to "" (empty) to hide that card.
   WhatsApp format: https://wa.me/<country code + number, digits only>
   -------------------------------------------------------------------------- */
const SOCIAL_LINKS = Object.freeze({
  portfolio: "https://ahmedaymanweb.vercel.app/",
  facebook:  "https://www.facebook.com/share/1KW3uPAPVP/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/ahmedayman_web?hvrq=ZHFlMGJvMjExNnB0&utm_source=qr",
  tiktok:    "https://www.tiktok.com/@ahmedayman_web?_r=1&_t=ZS-9CDMdwxif6P",
  youtube:   "https://youtube.com/@ahmedayman_web?si=_wBBiveL3zAm0-OE",
  linkedin:  "https://www.linkedin.com/in/ahmedaymanweb?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  github:    "https://github.com/ahmedaymanweb",
  whatsapp:  "https://wa.me/message/EBEVDYFANYNXB1"
  
});

(function () {
  "use strict";

  /* Only allow http(s) links, so a typo in the config can never produce an unsafe URL */
  function safeUrl(value) {
    if (typeof value !== "string" || value.trim() === "") return null;
    try {
      var url = new URL(value.trim(), window.location.href);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch (err) {
      return null;
    }
  }

  /* 1. Apply the configured URLs to the cards */
  function applyLinks() {
    var cards = document.querySelectorAll("[data-platform]");
    cards.forEach(function (card) {
      var href = safeUrl(SOCIAL_LINKS[card.dataset.platform]);
      var item = card.closest(".link-item");
      if (href) {
        card.setAttribute("href", href);
      } else if (item) {
        item.hidden = true; // no valid URL configured: hide the card
      }
    });
  }

  /* 2. Fall back gracefully if cover.png or logo.png is missing */
  function watchImage(img, wrapper) {
    if (!img || !wrapper) return;
    function fail() { wrapper.classList.add("is-fallback"); }
    img.addEventListener("error", fail, { once: true });
    if (img.complete && img.naturalWidth === 0) fail();
  }

  /* 3. Reveal cards in staggered batches as they scroll into view */
  function revealCards() {
    var items = Array.prototype.slice.call(
      document.querySelectorAll(".link-item:not([hidden])")
    );
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-in"); });
      return;
    }

    var firstBatch = true;
    var STAGGER = 70;      // ms between cards
    var HERO_WAIT = 480;   // let the cover, avatar and name finish first

    var observer = new IntersectionObserver(function (entries) {
      var visible = entries.filter(function (entry) { return entry.isIntersecting; });
      if (!visible.length) return;

      var base = firstBatch ? HERO_WAIT : 0;
      firstBatch = false;

      visible.forEach(function (entry, index) {
        entry.target.style.setProperty("--d", base + index * STAGGER + "ms");
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    items.forEach(function (item) { observer.observe(item); });
  }

  /* 4. Pointer spotlight on the cards (CSS reads --mx and --my) */
  function trackPointer() {
    var list = document.querySelector(".links");
    if (!list) return;

    list.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      var card = event.target.closest(".card");
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", event.clientX - rect.left + "px");
      card.style.setProperty("--my", event.clientY - rect.top + "px");
    });
  }

  function init() {
    applyLinks();
    watchImage(document.querySelector("#cover img"), document.getElementById("cover"));
    watchImage(document.querySelector("#avatar img"), document.getElementById("avatar"));
    revealCards();
    trackPointer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
