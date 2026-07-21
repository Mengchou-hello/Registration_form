(function () {
  "use strict";

  var GOOGLE_SHEETS_WEB_APP_URL =
    "https://script.google.com/macros/s/AKfycbzbW-69fktkgCqqRjfOqsQAEcCy2gxCK4T7WBkea99FObItFGQJTtVphT9syeTfCZ2X/exec";
  var GOOGLE_SHEETS_TIMEOUT_MS = 12000;

  function isGoogleSheetsConfigured() {
    return (
      GOOGLE_SHEETS_WEB_APP_URL.indexOf(
        "https://script.google.com/macros/s/",
      ) === 0 && GOOGLE_SHEETS_WEB_APP_URL.indexOf("PASTE_") === -1
    );
  }

  /* ---------- Nav scroll state ---------- */
  var nav = document.getElementById("siteNav");
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 30) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Ambient hero particles ---------- */
  var particleHost = document.getElementById("heroParticles");
  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (particleHost && !reduceMotion) {
    var colors = ["", "blue"];
    for (var i = 0; i < 18; i++) {
      var p = document.createElement("span");
      p.className = "hero-particle " + colors[i % 2];
      p.style.left = Math.random() * 100 + "%";
      p.style.top = 45 + Math.random() * 50 + "%";
      p.style.animationDuration = 7 + Math.random() * 7 + "s";
      p.style.animationDelay = Math.random() * 7 + "s";
      particleHost.appendChild(p);
    }
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Inside the Forum carousel ---------- */
  var itfTrack = document.getElementById("itfTrack");
  var itfPrev = document.getElementById("itfPrev");
  var itfNext = document.getElementById("itfNext");
  var itfDots = document.getElementById("itfDots");

  if (itfTrack && itfDots) {
    var itfSlides = Array.prototype.slice.call(
      itfTrack.querySelectorAll(".itf-slide"),
    );

    itfSlides.forEach(function (slide, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "itf-dot";
      dot.setAttribute("aria-label", "Go to image " + (i + 1));
      dot.addEventListener("click", function () {
        slide.scrollIntoView({
          behavior: "smooth",
          inline: "start",
          block: "nearest",
        });
      });
      itfDots.appendChild(dot);
    });

    var itfDotEls = Array.prototype.slice.call(
      itfDots.querySelectorAll(".itf-dot"),
    );

    function itfSetActiveDot() {
      var maxScroll = itfTrack.scrollWidth - itfTrack.clientWidth;
      var atEnd = maxScroll <= 0 || itfTrack.scrollLeft >= maxScroll - 2;

      var activeIndex;
      if (atEnd) {
        activeIndex = itfSlides.length - 1;
      } else {
        var trackRect = itfTrack.getBoundingClientRect();
        var closestIndex = 0;
        var closestDist = Infinity;
        itfSlides.forEach(function (slide, i) {
          var rect = slide.getBoundingClientRect();
          var dist = Math.abs(rect.left - trackRect.left);
          if (dist < closestDist) {
            closestDist = dist;
            closestIndex = i;
          }
        });
        activeIndex = closestIndex;
      }

      itfDotEls.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === activeIndex);
      });
      if (itfPrev) itfPrev.disabled = itfTrack.scrollLeft <= 2;
      if (itfNext) itfNext.disabled = atEnd;
    }

    function itfScrollByOne(direction) {
      var slideWidth = itfSlides[0].getBoundingClientRect().width;
      var gap = parseFloat(
        getComputedStyle(itfTrack).columnGap ||
          getComputedStyle(itfTrack).gap ||
          0,
      );
      itfTrack.scrollBy({
        left: direction * (slideWidth + gap),
        behavior: "smooth",
      });
    }

    if (itfPrev)
      itfPrev.addEventListener("click", function () {
        itfScrollByOne(-1);
      });
    if (itfNext)
      itfNext.addEventListener("click", function () {
        itfScrollByOne(1);
      });

    itfTrack.addEventListener(
      "scroll",
      function () {
        window.requestAnimationFrame(itfSetActiveDot);
      },
      { passive: true },
    );

    itfSetActiveDot();
  }

  /* ---------- The Community carousel ---------- */
  var cmTrack = document.getElementById("cmTrack");
  var cmPrev = document.getElementById("cmPrev");
  var cmNext = document.getElementById("cmNext");
  var cmDots = document.getElementById("cmDots");

  if (cmTrack && cmDots) {
    var cmSlides = Array.prototype.slice.call(
      cmTrack.querySelectorAll(".cm-slide"),
    );

    cmSlides.forEach(function (slide, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "cm-dot";
      dot.setAttribute("aria-label", "Go to image " + (i + 1));
      dot.addEventListener("click", function () {
        slide.scrollIntoView({
          behavior: "smooth",
          inline: "start",
          block: "nearest",
        });
      });
      cmDots.appendChild(dot);
    });

    var cmDotEls = Array.prototype.slice.call(
      cmDots.querySelectorAll(".cm-dot"),
    );

    function cmSetActiveDot() {
      var maxScroll = cmTrack.scrollWidth - cmTrack.clientWidth;
      var atEnd = maxScroll <= 0 || cmTrack.scrollLeft >= maxScroll - 2;

      var activeIndex;
      if (atEnd) {
        activeIndex = cmSlides.length - 1;
      } else {
        var trackRect = cmTrack.getBoundingClientRect();
        var closestIndex = 0;
        var closestDist = Infinity;
        cmSlides.forEach(function (slide, i) {
          var rect = slide.getBoundingClientRect();
          var dist = Math.abs(rect.left - trackRect.left);
          if (dist < closestDist) {
            closestDist = dist;
            closestIndex = i;
          }
        });
        activeIndex = closestIndex;
      }

      cmDotEls.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === activeIndex);
      });
      if (cmPrev) cmPrev.disabled = cmTrack.scrollLeft <= 2;
      if (cmNext) cmNext.disabled = atEnd;
    }

    function cmScrollByOne(direction) {
      var slideWidth = cmSlides[0].getBoundingClientRect().width;
      var gap = parseFloat(
        getComputedStyle(cmTrack).columnGap ||
          getComputedStyle(cmTrack).gap ||
          0,
      );
      cmTrack.scrollBy({
        left: direction * (slideWidth + gap),
        behavior: "smooth",
      });
    }

    if (cmPrev)
      cmPrev.addEventListener("click", function () {
        cmScrollByOne(-1);
      });
    if (cmNext)
      cmNext.addEventListener("click", function () {
        cmScrollByOne(1);
      });

    cmTrack.addEventListener(
      "scroll",
      function () {
        window.requestAnimationFrame(cmSetActiveDot);
      },
      { passive: true },
    );

    cmSetActiveDot();
  }

  /* ---------- Animated seat bar (real count from Google Sheets) ---------- */
  var seatFill = document.getElementById("seatFill");
  var seatRegisteredEl = document.getElementById("seatRegistered");

  if (seatFill) {
    var seatTotal = parseInt(seatFill.dataset.total || "50", 10);

    function animateSeatBar(registeredCount) {
      var percent = Math.min(
        100,
        Math.round((registeredCount / seatTotal) * 100),
      );
      if (seatRegisteredEl) {
        seatRegisteredEl.textContent = registeredCount + " registered";
      }
      var seatObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              requestAnimationFrame(function () {
                seatFill.style.width = percent + "%";
              });
              seatObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 },
      );
      seatObserver.observe(seatFill);
    }

    if (isGoogleSheetsConfigured()) {
      fetch(GOOGLE_SHEETS_WEB_APP_URL)
        .then(function (res) {
          return res.json();
        })
        .then(function (data) {
          animateSeatBar(data.count || 0);
        })
        .catch(function () {
          animateSeatBar(0); // fallback if fetch fails
        });
    } else {
      animateSeatBar(0);
    }
  }

  /* ---------- Live countdown ---------- */
  var countdown = document.getElementById("countdown");
  if (countdown) {
    var eventDate = new Date(countdown.dataset.eventDate);
    var dEl = document.getElementById("cd-days");
    var hEl = document.getElementById("cd-hours");
    var mEl = document.getElementById("cd-mins");
    var sEl = document.getElementById("cd-secs");

    function pad(n) {
      return String(n).padStart(2, "0");
    }

    function tick() {
      var diff = eventDate.getTime() - Date.now();
      if (diff <= 0) {
        dEl.textContent =
          hEl.textContent =
          mEl.textContent =
          sEl.textContent =
            "00";
        clearInterval(timer);
        return;
      }
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var mins = Math.floor((diff % 3600000) / 60000);
      var secs = Math.floor((diff % 60000) / 1000);
      dEl.textContent = pad(days);
      hEl.textContent = pad(hours);
      mEl.textContent = pad(mins);
      sEl.textContent = pad(secs);
    }
    tick();
    var timer = setInterval(tick, 1000);
  }

  /* ---------- Add to calendar (.ics download) ---------- */
  var calBtn = document.getElementById("addToCalBtn");
  if (calBtn) {
    calBtn.addEventListener("click", function () {
      var countdownEl = document.getElementById("countdown");
      var startDate = countdownEl
        ? new Date(countdownEl.dataset.eventDate)
        : new Date();
      var endDate = new Date(startDate.getTime() + 6 * 60 * 60 * 1000); // default 6-hour duration — adjust as needed

      function toICSDate(d) {
        return (
          d.getUTCFullYear() +
          String(d.getUTCMonth() + 1).padStart(2, "0") +
          String(d.getUTCDate()).padStart(2, "0") +
          "T" +
          String(d.getUTCHours()).padStart(2, "0") +
          String(d.getUTCMinutes()).padStart(2, "0") +
          "00Z"
        );
      }

      var ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "BEGIN:VEVENT",
        "SUMMARY:[EVENT NAME] — STMarket", // TODO: replace with the real event name
        "DTSTART:" + toICSDate(startDate),
        "DTEND:" + toICSDate(endDate),
        "LOCATION:[Venue Name, City]", // TODO: replace with the real venue
        "DESCRIPTION:Free entry — hosted by STMarket.",
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");
      var blob = new Blob([ics], { type: "text/calendar" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "event.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  /* ---------- Registration form submit to Google Sheets ---------- */
  var form = document.getElementById("registerForm");
  if (form) {
    var statusEl = document.getElementById("formStatus");
    var submitBtn =
      document.getElementById("registerSubmit") ||
      form.querySelector('button[type="submit"]');

    function setStatus(type, message) {
      if (!statusEl) return;
      statusEl.className = "form-status show " + type;
      statusEl.textContent = message;
    }

    function clearStatus() {
      if (!statusEl) return;
      statusEl.className = "form-status";
      statusEl.textContent = "";
    }

    var UTM_STORAGE_KEY = "stmarket_kampot_utm";
    var UTM_STORAGE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

    function readStoredUtm() {
      try {
        var raw = localStorage.getItem(UTM_STORAGE_KEY);
        if (!raw) return null;
        var parsed = JSON.parse(raw);
        if (Date.now() - (parsed.savedAt || 0) > UTM_STORAGE_MAX_AGE_MS) {
          localStorage.removeItem(UTM_STORAGE_KEY);
          return null;
        }
        return parsed.values || null;
      } catch (e) {
        return null;
      }
    }

    function storeUtm(values) {
      try {
        localStorage.setItem(
          UTM_STORAGE_KEY,
          JSON.stringify({ values: values, savedAt: Date.now() }),
        );
      } catch (e) {
        // localStorage unavailable (private mode, etc.) — silently skip persistence
      }
    }

    function getUtmParams() {
      var params = new URLSearchParams(window.location.search);
      var fromUrl = {
        utm_source: params.get("utm_source"),
        utm_medium: params.get("utm_medium"),
        utm_campaign: params.get("utm_campaign"),
        utm_term: params.get("utm_term"),
        utm_content: params.get("utm_content"),
      };
      var hasUrlUtm = Object.keys(fromUrl).some(function (key) {
        return !!fromUrl[key];
      });

      // First-touch attribution: only save if nothing is stored yet, so the
      // original agent link keeps credit even if the visitor later opens
      // the page again from a bookmark or a link with no UTM params.
      if (hasUrlUtm && !readStoredUtm()) {
        storeUtm(fromUrl);
      }

      var resolved = hasUrlUtm ? fromUrl : readStoredUtm() || {};

      return {
        utm_source: resolved.utm_source || "direct",
        utm_medium: resolved.utm_medium || "none",
        utm_campaign: resolved.utm_campaign || "none",
        utm_term: resolved.utm_term || "none",
        utm_content: resolved.utm_content || "none",
      };
    }

    function fillHiddenUtmFields() {
      var utm = getUtmParams();
      Object.keys(utm).forEach(function (key) {
        var field = form.querySelector('[name="' + key + '"]');
        if (field) field.value = utm[key];
      });
    }

    function normalizeCambodiaPhone(value) {
      var trimmed = (value || "").trim();
      if (!trimmed) return "";
      if (trimmed.indexOf("+") === 0) return trimmed;
      return "+855 " + trimmed.replace(/^0+/, "");
    }

    function buildPayload() {
      var data = new FormData(form);
      var payload = {};
      data.forEach(function (value, key) {
        payload[key] = String(value).trim();
      });

      payload.submitted_at = new Date().toISOString();
      payload.form_type = "event_registration";
      payload.event_name = document.title.replace(" — STMarket", "");
      payload.phone = normalizeCambodiaPhone(payload.phone);
      payload.accompany_phone = normalizeCambodiaPhone(payload.accompany_phone);
      payload.page_url = window.location.href;
      payload.language = document.documentElement.lang || "km";
      payload.user_agent = navigator.userAgent;

      return payload;
    }

    async function submitToGoogleSheets(payload) {
      if (!isGoogleSheetsConfigured()) {
        throw new Error(
          "Google Sheets is not connected yet. Paste your deployed Google Apps Script Web App URL into assets/script.js.",
        );
      }

      var controller = new AbortController();
      var timeout = window.setTimeout(function () {
        controller.abort();
      }, GOOGLE_SHEETS_TIMEOUT_MS);

      try {
        await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
      } finally {
        window.clearTimeout(timeout);
      }
    }

    fillHiddenUtmFields();

    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      clearStatus();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var originalHtml = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
      }

      try {
        await submitToGoogleSheets(buildPayload());
        form.reset();
        fillHiddenUtmFields();
        setStatus(
          "success",
          "បានចុះឈ្មោះដោយជោគជ័យ។ Registration successful. Our team will contact you to confirm your seat.",
        );

        // Refresh the seat count after a successful registration
        if (seatFill && isGoogleSheetsConfigured()) {
          fetch(GOOGLE_SHEETS_WEB_APP_URL)
            .then(function (res) {
              return res.json();
            })
            .then(function (data) {
              var newCount = data.count || 0;
              var newPercent = Math.min(
                100,
                Math.round((newCount / seatTotal) * 100),
              );
              if (seatRegisteredEl) {
                seatRegisteredEl.textContent = newCount + " registered";
              }
              seatFill.style.width = newPercent + "%";
            })
            .catch(function () {
              // silently ignore — the earlier initial count is still shown
            });
        }
      } catch (error) {
        setStatus(
          "error",
          error && error.message
            ? error.message
            : "Registration failed. Please try again.",
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
      }
    });
  }
})();