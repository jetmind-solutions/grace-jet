/* Jeith & Gracious · invitation */
(function () {
  "use strict";
  var W = window.WEDDING || {};
  var body = document.body;
  var ROOT = body.getAttribute("data-root") || "./";
  var TYPE = body.getAttribute("data-sheet") || "Guest";
  var PAIR = parseInt(body.getAttribute("data-pair") || "1", 10) || 1;   // 2 on Ninong & Ninang pages: both names go in the name field
  var SEATS = parseInt(body.getAttribute("data-seats"), 10) || 1;
  var PAGE = body.getAttribute("data-page") || "";
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = (navigator.connection || {}).saveData;

  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  var KEY = "jg-rsvp-" + PAGE;

  // ---------- personal greeting (?to=Name) ----------
  var params = new URLSearchParams(location.search);
  var toName = (params.get("to") || "").trim().slice(0, 60);
  if (toName) $$("[data-dear]").forEach(function (el) { if (!el.textContent.trim()) el.textContent = "Dear " + toName + ","; });

  // ---------- settings from config.js ----------
  $$("[data-rsvp-by]").forEach(function (el) { el.textContent = W.rsvpBy || ""; });
  $$("[data-maps]").forEach(function (el) { if (W.mapsUrl) el.href = W.mapsUrl; });
  if (W.messengerUrl) $$("[data-messenger]").forEach(function (el) { el.href = W.messengerUrl; el.hidden = false; });

  // ---------- background loops (tall file on phones/portrait tablets) ----------
  var tall = window.innerWidth / window.innerHeight < 1;
  var loops = $$("video[data-loop]");
  loops.forEach(function (v) {
    var base = ROOT + "assets/media/" + v.getAttribute("data-loop") + "-" + (tall ? "tall" : "wide");
    v.poster = base + ".jpg";
    if (v.parentNode.classList.contains("band")) v.parentNode.style.backgroundImage = "url('" + base + ".jpg')";
    if (!saveData && !reduce) { v.src = base + ".mp4"; v.muted = true; }
  });
  function playIfVisible(v, on) {
    if (!v.src) return;
    if (on) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
  }
  if ("IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { playIfVisible(e.target, e.isIntersecting && opened); });
    }, { threshold: 0.05 });
    loops.forEach(function (v) { vio.observe(v); });
  }

  // ---------- music ----------
  var song = $("#song"), musicBtn = $(".music"), musicOk = !!W.musicFile;
  if (musicOk) {
    song.src = ROOT + "assets/media/" + W.musicFile;
    song.volume = 0.6;
    song.addEventListener("error", function () { musicOk = false; musicBtn.hidden = true; });
  }
  function setMusic(on) {
    if (!musicOk) return;
    if (on) {
      var p = song.play();
      if (p && p.then) p.then(function () { musicBtn.setAttribute("aria-pressed", "true"); }).catch(function () { musicBtn.setAttribute("aria-pressed", "false"); });
      else musicBtn.setAttribute("aria-pressed", "true");
    } else { song.pause(); musicBtn.setAttribute("aria-pressed", "false"); }
  }
  musicBtn.addEventListener("click", function () { setMusic(song.paused); wantMusic = !song.paused; });
  var wantMusic = false;
  document.addEventListener("visibilitychange", function () {
    if (!musicOk) return;
    if (document.hidden) song.pause(); else if (wantMusic) setMusic(true);
  });

  // ---------- cover ----------
  var opened = false, cover = $("#cover"), hero = $(".hero");
  function openInvite() {
    if (opened) return;
    opened = true;
    cover.classList.add("opening");
    body.classList.remove("locked");
    hero.classList.add("play");
    loops.forEach(function (v) { if (v.closest(".hero")) playIfVisible(v, true); });
    if (musicOk) { musicBtn.hidden = false; setTimeout(function () { musicBtn.classList.add("show"); }, 900); wantMusic = true; setMusic(true); }
    setTimeout(function () { cover.classList.add("gone"); }, 1700);
  }
  $(".open-btn", cover).addEventListener("click", openInvite);
  if (!cover || getComputedStyle(cover).display === "none") openInvite();

  // ---------- countdown ----------
  var target = new Date(W.dateISO || "2027-01-16T15:00:00+08:00").getTime();
  var cd = $(".count");
  function tick() {
    var ms = target - Date.now();
    if (ms <= 0) { cd.innerHTML = '<p class="seat-label">Today is the day! &middot; Ngayon na!</p>'; return; }
    cd.querySelector("[data-d]").textContent = Math.floor(ms / 864e5);
    cd.querySelector("[data-h]").textContent = Math.floor(ms / 36e5) % 24;
    cd.querySelector("[data-m]").textContent = Math.floor(ms / 6e4) % 60;
    cd.querySelector("[data-s]").textContent = Math.floor(ms / 1e3) % 60;
  }
  if (cd) { tick(); setInterval(tick, 1000); }

  // ---------- copy buttons (GCash number) ----------
  $$("[data-copy]").forEach(function (b) {
    var label = b.textContent;
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-copy");
      function done() { b.textContent = "Copied!"; setTimeout(function () { b.textContent = label; }, 1600); }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(v).then(done).catch(function () { prompt("Copy this number:", v); });
      else prompt("Copy this number:", v);
    });
  });

  // ---------- calendar ----------
  function stamp(iso) { return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  var title = "Jeith & Gracious Wedding";
  var where = (W.venue || "Westwood Farm") + ", " + (W.venueArea || "Care, Tarlac City");
  var gcal = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(title) +
    "&dates=" + stamp(W.dateISO) + "/" + stamp(W.endISO || W.dateISO) +
    "&location=" + encodeURIComponent(where) + "&details=" + encodeURIComponent(location.href.split("?")[0]);
  $$("[data-gcal]").forEach(function (el) { el.href = gcal; });
  $$("[data-ics]").forEach(function (el) { el.href = ROOT + "assets/wedding.ics"; });

  // ---------- slideshow ----------
  var slides = $$(".slide"), si = 0, timer = null, bar = $(".slides-ui .bar i"), curEl = $("[data-cur]");
  function go(n) {
    if (!slides.length) return;
    slides[si].classList.remove("on");
    si = (n + slides.length) % slides.length;
    var s = slides[si], img = $("img", s);
    if (img.loading === "lazy") img.loading = "eager";
    s.classList.add("on");
    curEl.textContent = (si < 9 ? "0" : "") + (si + 1);
    var nx = slides[(si + 1) % slides.length]; var ni = $("img", nx); if (ni.loading === "lazy") ni.loading = "eager";
    restart();
  }
  function restart() {
    clearTimeout(timer);
    if (bar) { bar.classList.remove("run"); void bar.offsetWidth; bar.classList.add("run"); }
    timer = setTimeout(function () { go(si + 1); }, 6000);
  }
  if (slides.length) {
    $(".slides .prev").onclick = function () { go(si - 1); };
    $(".slides .next").onclick = function () { go(si + 1); };
    var box = $(".slides"), sx = null;
    box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) go(si + (dx < 0 ? 1 : -1));
    });
    slides.forEach(function (s, i) { $("img", s).addEventListener("click", function () { openLb(i); }); });
    restart();
  }

  // ---------- lightbox (slides + collage) ----------
  var lb = $(".lightbox"), lbImg = $("img", lb);
  var shots = slides.concat($$(".collage figure")), li = 0;
  function showLb(i) {
    li = (i + shots.length) % shots.length;
    lbImg.classList.add("fade");
    var src = shots[li].getAttribute("data-full");
    var pre = new Image(); pre.onload = function () { lbImg.src = src; lbImg.classList.remove("fade"); }; pre.src = src;
  }
  function openLb(i) { showLb(i); lb.classList.add("open"); clearTimeout(timer); }
  function closeLb() { lb.classList.remove("open"); if (slides.length) restart(); }
  $$(".collage figure").forEach(function (f, i) { f.addEventListener("click", function () { openLb(slides.length + i); }); });
  $(".lb.x", lb).onclick = closeLb;
  $(".lb.p", lb).onclick = function (e) { e.stopPropagation(); showLb(li - 1); };
  $(".lb.n", lb).onclick = function (e) { e.stopPropagation(); showLb(li + 1); };
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(li - 1);
    if (e.key === "ArrowRight") showLb(li + 1);
  });
  var lx = null;
  lb.addEventListener("touchstart", function (e) { lx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (lx === null) return; var dx = e.changedTouches[0].clientX - lx; lx = null;
    if (Math.abs(dx) > 40) showLb(li + (dx < 0 ? 1 : -1));
  });

  // ---------- reveal on scroll ----------
  var revealEls = $$(".rv, .wipe");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, delay = 0;
        if (el.classList.contains("wipe")) delay = (Array.prototype.indexOf.call(el.parentNode.children, el) % 4) * 120;
        setTimeout(function () { el.classList.add("in"); }, delay);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else revealEls.forEach(function (el) { el.classList.add("in"); });

  // ---------- floating RSVP button ----------
  var fab = $(".rsvp-fab"), rsvpSec = $("#rsvp"), rsvpInView = false, answered = !!(store.get(KEY) || {}).name;
  function updFab() {
    if (!fab) return;
    var show = opened && !answered && !rsvpInView && window.scrollY > window.innerHeight * 0.85;
    fab.classList.toggle("show", show);
  }
  if (fab && rsvpSec && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { rsvpInView = es[0].isIntersecting; updFab(); }, { threshold: 0.05 }).observe(rsvpSec);
  }
  window.addEventListener("scroll", updFab, { passive: true });

  // ---------- RSVP ----------
  var form = $("#rsvp-form");
  if (!form) return;
  var url = (W.rsvpScriptUrl || "").trim();
  var preview = !/^https?:\/\//.test(url);
  if (preview) $(".preview-note").classList.add("show");

  var answer = null, using = SEATS;
  var fields = $(".fields", form), yesOnly = $$(".yes-only", form), btnYes = $(".choice .yes", form), btnNo = $(".choice .no", form);
  var nameInp = $("#rsvp-name"), companionsBox = $("#companions"), pick = $(".count-pick", form);
  var submit = $(".submit", form), err = $(".err", form), done = $(".done"), card = $(".rsvp-body");
  if (toName && !nameInp.value) nameInp.value = toName;

  function label() { return answer === "yes" ? "Confirm my attendance" : "Send my reply"; }
  function setAnswer(a) {
    answer = a;
    btnYes.setAttribute("aria-pressed", a === "yes");
    btnNo.setAttribute("aria-pressed", a === "no");
    fields.classList.add("show");
    yesOnly.forEach(function (el) { el.style.display = a === "yes" ? "" : "none"; });
    submit.textContent = label();
    err.classList.remove("show");
    drawCompanions();
  }
  btnYes.onclick = function () { setAnswer("yes"); };
  btnNo.onclick = function () { setAnswer("no"); };

  function drawCompanions() {
    if (!companionsBox) return;
    var keep = $$("input", companionsBox).map(function (i) { return i.value; });
    companionsBox.innerHTML = "";
    for (var i = PAIR; i < using; i++) {
      var inp = document.createElement("input"), n = i - PAIR + 1;
      inp.className = "inp"; inp.type = "text"; inp.autocomplete = "off"; inp.maxLength = 80;
      inp.placeholder = using - PAIR > 1 ? "Companion " + n : "Companion's name";
      if (n > 1) inp.style.marginTop = "8px";
      inp.value = keep[n - 1] || "";
      companionsBox.appendChild(inp);
    }
    $$(".companion-wrap", form).forEach(function (w) { w.style.display = using > PAIR && answer === "yes" ? "" : "none"; });
  }
  if (pick) $$("button", pick).forEach(function (b) {
    b.onclick = function () {
      using = parseInt(b.getAttribute("data-n"), 10);
      $$("button", pick).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      drawCompanions();
    };
  });
  drawCompanions();

  function newId() { return "R" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function callName(n) {
    var parts = n.split(" ");
    var honor = /^(tito|tita|ninong|ninang|kuya|ate|lolo|lola|sir|ma'?am|pastor|ptr\.?|pr\.?|dr\.?|mr\.?|mrs\.?|ms\.?|engr\.?|atty\.?|bro\.?|sis\.?)$/i;
    return parts.length > 1 && honor.test(parts[0]) ? parts[0] + " " + parts[1] : parts[0];
  }
  function showDone(rec) {
    var who = callName(rec.name);
    card.style.display = "none";
    $(".preview-note").classList.remove("show");
    done.classList.add("show");
    var yes = rec.response === "Attending";
    done.classList.toggle("no", !yes);
    $(".mark", done).textContent = yes ? "\u2713" : "\u2661";
    $("h3", done).textContent = (yes ? "Salamat, " : "Thank you, ") + who + "!";
    $("[data-done-msg]", done).textContent = yes
      ? (rec.seats_confirmed > 1 ? "Your " + rec.seats_confirmed + " seats are confirmed." : "Your seat is confirmed.") + " We can't wait to celebrate with you on January\u00a016!"
      : "We're sorry you can't make it, and grateful you let us know.";
    $("[data-done-fil]", done).textContent = yes ? "Kita-kits sa Enero 16! God bless po." : "Kayo po ay nasa aming puso at panalangin.";
    $(".done-yes", done).style.display = yes ? "" : "none";
  }
  var saved = store.get(KEY);
  if (saved && saved.name) showDone(saved);

  $("[data-change]").onclick = function () {
    var s = store.get(KEY) || {};
    done.classList.remove("show"); card.style.display = "";
    if (preview) $(".preview-note").classList.add("show");
    if (s.name) nameInp.value = s.name;
    setAnswer(s.response === "Attending" ? "yes" : "no");
    drawCompanions();
    form.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  $("[data-someone]").onclick = function () {
    store.del(KEY); answered = false;
    done.classList.remove("show"); card.style.display = "";
    if (preview) $(".preview-note").classList.add("show");
    form.reset(); answer = null; using = SEATS;
    btnYes.setAttribute("aria-pressed", false); btnNo.setAttribute("aria-pressed", false);
    fields.classList.remove("show");
    if (pick) $$("button", pick).forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-n") == SEATS); });
    drawCompanions();
    form.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  function fail(msg) { err.innerHTML = msg; err.classList.add("show"); submit.disabled = false; submit.textContent = label(); }
  var MSG_FALLBACK = " Or simply reply <b>\u201cYes\u201d</b> or <b>\u201cOo\u201d</b> to our Messenger message.";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!answer) return fail("Please choose an answer first. <i>Pumili po muna ng sagot.</i>");
    var name = nameInp.value.trim().replace(/\s+/g, " ");
    if (name.length < 2) { nameInp.focus(); return fail("Please type your name. <i>Pakilagay po ang inyong pangalan.</i>"); }
    if ($(".hp", form).value) return;

    var prev = store.get(KEY);
    var companions = answer === "yes" && companionsBox
      ? $$("input", companionsBox).slice(0, Math.max(0, using - PAIR)).map(function (i) { return i.value.trim(); }).filter(Boolean).join(", ") : "";
    var rec = {
      id: (prev && prev.id) || newId(), name: name,
      response: answer === "yes" ? "Attending" : "Not attending",
      seats_reserved: SEATS, seats_confirmed: answer === "yes" ? using : 0,
      companions: companions, invitation: TYPE,
      message: ($("#rsvp-msg").value || "").trim().slice(0, 500),
      page: PAGE, link_name: toName
    };
    submit.disabled = true; submit.textContent = "Sending\u2026"; err.classList.remove("show");
    function ok() { store.set(KEY, rec); answered = true; updFab(); submit.disabled = false; showDone(rec); done.scrollIntoView({ behavior: "smooth", block: "center" }); }
    if (preview) { setTimeout(ok, 700); return; }

    sendReply(rec).then(ok).catch(function (e) {
      if (e && e.server) return fail("Something went wrong saving your reply (" + e.server + "). Please try again in a moment." + MSG_FALLBACK);
      fail("We couldn't send your reply. Please check your internet connection and tap the button again." + MSG_FALLBACK);
    });
  });

  // ---------- talking to the Google Sheet ----------
  // 1) POST the reply. 2) If the browser can't read the answer, ask the sheet whether the reply arrived.
  // 3) If it didn't, send it again the backup way (GET). The guest only sees "confirmed" once the sheet says so.
  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var t = setTimeout(function () { reject(new Error("timeout")); }, ms);
      promise.then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
    });
  }
  function readJson(r) {
    return r.text().then(function (t) {
      try { return JSON.parse(t); } catch (e) { throw new Error("not json"); }
    });
  }
  // JSONP: loads the sheet's answer as a script, which browsers allow even when they block reading JSON
  function apiGet(params) {
    return new Promise(function (resolve, reject) {
      var cb = "jg" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), s = document.createElement("script"), settled = false;
      function finish() { clearTimeout(t); try { delete window[cb]; } catch (e) { window[cb] = undefined; } if (s.parentNode) s.parentNode.removeChild(s); }
      var t = setTimeout(function () { if (!settled) { settled = true; finish(); reject(new Error("timeout")); } }, 20000);
      window[cb] = function (data) { if (settled) return; settled = true; finish(); resolve(data); };
      var q = new URLSearchParams(params); q.set("callback", cb); q.set("_", Date.now());
      s.src = url + (url.indexOf("?") > -1 ? "&" : "?") + q.toString();
      s.onerror = function () { if (!settled) { settled = true; finish(); reject(new Error("network")); } };
      s.onload = function () { setTimeout(function () { if (!settled) { settled = true; finish(); reject(new Error("no answer")); } }, 300); };
      document.head.appendChild(s);
    });
  }
  function serverError(j) { var e = new Error("server"); e.server = (j && j.error) || "unknown"; return e; }
  function sendReply(rec) {
    return withTimeout(fetch(url, { method: "POST", body: new URLSearchParams(rec) }).then(readJson), 20000)
      .then(function (j) { if (j && j.ok) return j; throw serverError(j); })
      .catch(function (e) {
        if (e && e.server) throw e;                       // the sheet answered "no": don't retry blindly
        return apiGet({ action: "check", id: rec.id }).then(function (c) {
          if (c && c.found) return c;                     // the first send did arrive
          var params = { action: "rsvp" }; for (var k in rec) params[k] = rec[k];
          return apiGet(params).then(function (j) { if (j && j.ok) return j; throw serverError(j); });
        });
      });
  }
})();
