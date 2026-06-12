/* ============================================================
   app.js — hash router + views for StudyHub.
   Routes:
     #/                      home (subject grid)
     #/s/<sid>               subject page
     #/t/<sid>/<tid>         topic study guide
     #/cards/<sid>[/<tid>]   flashcards
     #/quiz/<sid>[/<tid>]    quiz
     #/search?q=...          search results
   ============================================================ */
(function () {
  "use strict";
  var SH = window.StudyHub, app;

  /* ---------- helpers ---------- */
  function el(id) { return document.getElementById(id); }
  function h(html) { var d = document.createElement("div"); d.innerHTML = html; return d; }
  function esc(s) { return (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function go(hash) { location.hash = hash; }

  /* ---------- theme ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("studyhub.theme", t); } catch (e) {}
    var b = el("themeBtn"); if (b) b.textContent = t === "dark" ? "☀️" : "🌙";
  }
  function initTheme() {
    var saved;
    try { saved = localStorage.getItem("studyhub.theme"); } catch (e) {}
    if (!saved) saved = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(saved);
  }
  window.SH_toggleTheme = function () {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  };

  /* ---------- views ---------- */
  function viewHome() {
    var subs = SH.all();
    var pct = SH.progress.overallPct();
    var totalCards = subs.reduce(function (n, s) { return n + s.topics.reduce(function (m, t) { return m + t.flashcards.length; }, 0); }, 0);
    var html = '<div class="wrap">';
    html += '<div class="hero">' +
      '<h1>Your exam study hub 📚</h1>' +
      '<p>Everything you need for finals in one place — exam-focused guides, flashcards, self-test quizzes, and an AI study assistant. Pick a subject to start.</p>' +
      '<div class="hero-stats">' +
      stat(subs.length, "Subjects") +
      stat(SH.totalTopics(), "Topics") +
      stat(totalCards, "Flashcards") +
      stat(pct + "%", "Overall progress") +
      "</div></div>";

    html += '<div class="section-title">Subjects <span class="count">' + subs.length + "</span></div>";
    html += '<div class="grid">';
    subs.forEach(function (s) {
      var sp = SH.progress.subjectPct(s.id);
      html += '<a class="card subject-card" href="#/s/' + s.id + '">' +
        '<div class="top"><div class="ic" style="background:' + s.color + '">' + s.icon + "</div>" +
        "<div><h3>" + esc(s.title) + "</h3><div class=\"code\">" + esc(s.code || "") + "</div></div></div>" +
        '<p class="desc">' + esc(s.tagline || "") + "</p>" +
        '<div class="meta"><span>📄 ' + s.topics.length + " topics</span>" +
        (s.examInfo ? '<span>🗓️ ' + esc(s.examInfo) + "</span>" : "") + "</div>" +
        '<div class="progress"><i style="width:' + sp + '%"></i></div>' +
        "</a>";
    });
    html += "</div>";

    html += '<div class="section-title">Quick actions</div>';
    html += '<div class="tool-row">' +
      '<a class="btn primary" href="chat.html">💬 Open AI Study Assistant</a>' +
      '<a class="btn" href="#/search">🔎 Search all material</a>' +
      '<button class="btn ghost" onclick="SH_resetProgress()">↺ Reset progress</button>' +
      "</div>";
    html += "</div>";
    app.innerHTML = html;
  }

  function stat(v, l) { return '<div class="stat"><b>' + v + "</b><span>" + l + "</span></div>"; }

  window.SH_resetProgress = function () {
    if (confirm("Reset all your study progress and quiz scores?")) { SH.progress.reset(); render(); }
  };

  function viewSubject(sid) {
    var s = SH.subject(sid);
    if (!s) return notFound();
    var html = '<div class="wrap">';
    html += crumb([["#/", "Home"], [null, s.title]]);
    html += '<div class="subject-head"><div class="ic" style="background:' + s.color + '">' + s.icon + "</div>" +
      "<div><h1>" + esc(s.title) + '</h1><div class="code">' + esc(s.code || "") + "</div></div></div>";
    if (s.intro) html += '<p style="color:var(--text-soft);max-width:70ch">' + esc(s.intro) + "</p>";

    if (s.blueprint && s.blueprint.length) {
      html += '<div class="blueprint"><h4>🎯 Final exam blueprint</h4><div class="rows">';
      s.blueprint.forEach(function (b) {
        html += '<div class="bp-row"><div class="lbl">' + esc(b.area) + '</div><div class="pct">' + esc(b.weight) + "</div>" +
          '<div class="bar"><i style="width:' + (parseInt(b.weight, 10) || 0) + '%"></i></div></div>';
      });
      html += "</div></div>";
    }

    html += '<div class="tool-row">' +
      '<a class="btn primary" href="#/cards/' + s.id + '">🃏 Flashcards (' + countCards(s) + ")</a>" +
      '<a class="btn" href="#/quiz/' + s.id + '">📝 Quiz (' + countQuiz(s) + " Q)</a>" +
      '<a class="btn ghost" href="chat.html">💬 Ask the AI assistant</a>' +
      "</div>";

    html += '<div class="section-title">Study guides <span class="count">' + s.topics.length + "</span></div>";
    html += '<div class="topic-list">';
    s.topics.forEach(function (t, i) {
      var done = SH.progress.isDone(s.id, t.id);
      html += '<div class="topic-item">' +
        '<div class="num">' + (i + 1) + "</div>" +
        '<div class="chk ' + (done ? "done" : "") + '" title="Mark reviewed" onclick="SH_toggle(\'' + s.id + "','" + t.id + "')\">✓</div>" +
        '<div class="body"><a href="#/t/' + s.id + "/" + t.id + '">' + esc(t.title) + "</a>" +
        "<p>" + esc(t.summary || "") + "</p></div>" +
        (t.flashcards.length ? '<a class="btn sm ghost" href="#/cards/' + s.id + "/" + t.id + '">🃏</a>' : "") +
        (t.quiz.length ? '<a class="btn sm ghost" href="#/quiz/' + s.id + "/" + t.id + '">📝</a>' : "") +
        "</div>";
    });
    html += "</div></div>";
    app.innerHTML = html;
  }

  window.SH_toggle = function (sid, tid) {
    SH.progress.toggle(sid, tid);
    render();
  };

  function countCards(s) { return s.topics.reduce(function (n, t) { return n + t.flashcards.length; }, 0); }
  function countQuiz(s) { return s.topics.reduce(function (n, t) { return n + t.quiz.length; }, 0); }

  function viewTopic(sid, tid) {
    var s = SH.subject(sid), t = SH.topic(sid, tid);
    if (!t) return notFound();
    var done = SH.progress.isDone(sid, tid);
    var prev = s.topics[t.index - 1], next = s.topics[t.index + 1];

    var html = '<div class="wrap">';
    html += crumb([["#/", "Home"], ["#/s/" + sid, s.title], [null, t.title]]);
    html += '<div class="article-layout"><article class="guide">';
    html += "<h1>" + esc(t.title) + "</h1>";
    if (t.summary) html += '<p style="color:var(--text-soft);font-size:1.05rem;margin-top:2px">' + esc(t.summary) + "</p>";
    html += '<div class="guide-actions">' +
      '<button class="btn sm ' + (done ? "primary" : "") + '" onclick="SH_toggle(\'' + sid + "','" + tid + "');render()\">" + (done ? "✓ Reviewed" : "Mark as reviewed") + "</button>" +
      (t.flashcards.length ? '<a class="btn sm" href="#/cards/' + sid + "/" + tid + '">🃏 ' + t.flashcards.length + " flashcards</a>" : "") +
      (t.quiz.length ? '<a class="btn sm" href="#/quiz/' + sid + "/" + tid + '">📝 ' + t.quiz.length + " quiz questions</a>" : "") +
      '<button class="btn sm ghost" onclick="window.print()">🖨️ Print</button>' +
      "</div><hr>";
    html += MD.render(t.body || "");

    // prev/next
    html += '<div class="article-nav">';
    html += prev ? '<a class="prev" href="#/t/' + sid + "/" + prev.id + '"><small>← Previous</small><b>' + esc(prev.title) + "</b></a>" : "<span></span>";
    html += next ? '<a class="next" href="#/t/' + sid + "/" + next.id + '"><small>Next →</small><b>' + esc(next.title) + "</b></a>" : "<span></span>";
    html += "</div>";
    html += "</article>";

    // TOC
    var toc = MD.toc(t.body || "");
    if (toc.length > 2) {
      html += '<aside class="toc"><h5>On this page</h5>';
      toc.forEach(function (e) {
        html += '<a class="' + (e.level === 3 ? "h3" : "") + '" href="#' + e.id + '" data-toc="' + e.id + '">' + esc(e.text) + "</a>";
      });
      html += "</aside>";
    }
    html += "</div></div>";
    app.innerHTML = html;
    setupTocScroll(toc);
    // jump to in-page anchor if present after a tick
    window.scrollTo(0, 0);
  }

  function setupTocScroll(toc) {
    if (!toc.length) return;
    var links = Array.prototype.slice.call(document.querySelectorAll("[data-toc]"));
    document.querySelectorAll('aside.toc a').forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var target = document.getElementById(a.getAttribute("data-toc"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ---------- flashcards ---------- */
  function gatherCards(sid, tid) {
    var s = SH.subject(sid), cards = [];
    if (tid) {
      var t = SH.topic(sid, tid);
      (t.flashcards || []).forEach(function (c) { cards.push({ q: c.q, a: c.a, topic: t.title }); });
    } else {
      s.topics.forEach(function (t) { (t.flashcards || []).forEach(function (c) { cards.push({ q: c.q, a: c.a, topic: t.title }); }); });
    }
    return cards;
  }

  var fcState = null;
  function viewCards(sid, tid) {
    var s = SH.subject(sid); if (!s) return notFound();
    var t = tid ? SH.topic(sid, tid) : null;
    var cards = gatherCards(sid, tid);
    fcState = { cards: cards, i: 0, flipped: false, order: cards.map(function (_, k) { return k; }) };
    var html = '<div class="wrap">';
    html += crumb([["#/", "Home"], ["#/s/" + sid, s.title], [null, "Flashcards" + (t ? " · " + t.title : "")]]);
    html += '<div class="section-title">🃏 Flashcards <span class="count">' + (t ? t.title : s.title) + "</span></div>";
    if (!cards.length) { app.innerHTML = html + '<div class="empty">No flashcards here yet.</div></div>'; return; }
    html += '<div class="fc-stage"><div class="fc-counter" id="fcCounter"></div>' +
      '<div class="flashcard" id="fcCard" onclick="SH_fcFlip()">' +
      '<div class="inner">' +
      '<div class="face front"><div class="tag" id="fcTag"></div><div class="q" id="fcQ"></div></div>' +
      '<div class="face back"><div class="tag">Answer</div><div class="a" id="fcA"></div></div>' +
      "</div></div>" +
      '<div class="fc-controls">' +
      '<button class="btn" onclick="SH_fcPrev()">← Prev</button>' +
      '<button class="btn primary" onclick="SH_fcFlip()">Flip</button>' +
      '<button class="btn" onclick="SH_fcNext()">Next →</button>' +
      '<button class="btn ghost" onclick="SH_fcShuffle()">🔀 Shuffle</button>' +
      "</div>" +
      '<div class="fc-hint">Tip: use ← / → to move, Space to flip</div>' +
      "</div></div>";
    app.innerHTML = html;
    drawCard();
  }
  function drawCard() {
    if (!fcState) return;
    var k = fcState.order[fcState.i], c = fcState.cards[k];
    el("fcCounter").textContent = (fcState.i + 1) + " / " + fcState.cards.length;
    el("fcQ").innerHTML = MD.render(c.q).replace(/^<p>|<\/p>$/g, "");
    el("fcA").innerHTML = MD.render(c.a);
    el("fcTag").textContent = c.topic;
    var card = el("fcCard"); card.classList.remove("flipped"); fcState.flipped = false;
  }
  window.SH_fcFlip = function () { fcState.flipped = !fcState.flipped; el("fcCard").classList.toggle("flipped"); };
  window.SH_fcNext = function () { if (!fcState) return; fcState.i = (fcState.i + 1) % fcState.cards.length; drawCard(); };
  window.SH_fcPrev = function () { if (!fcState) return; fcState.i = (fcState.i - 1 + fcState.cards.length) % fcState.cards.length; drawCard(); };
  window.SH_fcShuffle = function () {
    for (var j = fcState.order.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var tmp = fcState.order[j]; fcState.order[j] = fcState.order[r]; fcState.order[r] = tmp; }
    fcState.i = 0; drawCard();
  };

  /* ---------- quiz ---------- */
  function gatherQuiz(sid, tid) {
    var s = SH.subject(sid), qs = [];
    if (tid) { var t = SH.topic(sid, tid); (t.quiz || []).forEach(function (q) { qs.push(q); }); }
    else { s.topics.forEach(function (t) { (t.quiz || []).forEach(function (q) { qs.push(q); }); }); }
    return qs;
  }
  var qzState = null;
  function viewQuiz(sid, tid) {
    var s = SH.subject(sid); if (!s) return notFound();
    var t = tid ? SH.topic(sid, tid) : null;
    var qs = gatherQuiz(sid, tid).slice();
    qzState = { qs: qs, i: 0, score: 0, answered: false, sid: sid, scope: tid || "all" };
    var html = '<div class="wrap">';
    html += crumb([["#/", "Home"], ["#/s/" + sid, s.title], [null, "Quiz" + (t ? " · " + t.title : "")]]);
    html += '<div class="section-title">📝 Quiz <span class="count">' + (t ? t.title : s.title) + "</span></div>";
    if (!qs.length) { app.innerHTML = html + '<div class="empty">No quiz questions here yet.</div></div>'; return; }
    html += '<div class="quiz-stage" id="quizStage"></div></div>';
    app.innerHTML = html;
    drawQuestion();
  }
  function drawQuestion() {
    var st = qzState, q = st.qs[st.i];
    var html = '<div class="qcard"><div class="qprogress">Question ' + (st.i + 1) + " of " + st.qs.length + " · Score " + st.score + '</div>' +
      '<div class="qtext">' + MD.render(q.q).replace(/^<p>|<\/p>$/g, "") + '</div><div class="qopts">';
    q.options.forEach(function (opt, k) {
      html += '<button class="qopt" data-k="' + k + '" onclick="SH_answer(' + k + ')"><span class="ltr">' + "ABCDEF"[k] + "</span><span>" + esc(opt) + "</span></button>";
    });
    html += '</div><div id="qexpl"></div><div class="quiz-foot" id="qfoot"></div></div>';
    el("quizStage").innerHTML = html;
  }
  window.SH_answer = function (k) {
    var st = qzState; if (st.answered) return;
    st.answered = true;
    var q = st.qs[st.i];
    var btns = document.querySelectorAll(".qopt");
    btns.forEach(function (b) {
      b.disabled = true;
      var bk = +b.getAttribute("data-k");
      if (bk === q.answer) b.classList.add("correct");
      else if (bk === k && k !== q.answer) b.classList.add("wrong");
    });
    if (k === q.answer) st.score++;
    if (q.explain) el("qexpl").innerHTML = '<div class="qexpl"><b>' + (k === q.answer ? "Correct. " : "Explanation. ") + "</b>" + esc(q.explain) + "</div>";
    var foot = el("qfoot");
    if (st.i < st.qs.length - 1) foot.innerHTML = '<span></span><button class="btn primary" onclick="SH_nextQ()">Next question →</button>';
    else foot.innerHTML = '<span></span><button class="btn primary" onclick="SH_finishQuiz()">See results →</button>';
  };
  window.SH_nextQ = function () { qzState.i++; qzState.answered = false; drawQuestion(); };
  window.SH_finishQuiz = function () {
    var st = qzState;
    SH.progress.setQuiz(st.sid, st.scope, st.score, st.qs.length);
    var pct = Math.round((st.score / st.qs.length) * 100);
    var msg = pct >= 80 ? "Excellent — you're exam-ready! 🎉" : pct >= 60 ? "Good progress. Review the misses and retry." : "Keep studying — revisit the guide, then try again.";
    el("quizStage").innerHTML = '<div class="qcard"><div class="score-ring">' +
      '<div class="big">' + pct + "%</div>" +
      '<div class="lbl">' + st.score + " of " + st.qs.length + " correct</div>" +
      '<p style="margin-top:10px">' + msg + "</p></div>" +
      '<div class="quiz-foot"><button class="btn" onclick="render()">↺ Retry</button>' +
      '<a class="btn primary" href="#/s/' + st.sid + '">Back to subject</a></div></div>';
  };

  /* ---------- search ---------- */
  function viewSearch(q) {
    var html = '<div class="wrap">';
    html += crumb([["#/", "Home"], [null, "Search"]]);
    html += '<div class="searchbar" style="max-width:520px;margin-bottom:20px"><span>🔎</span>' +
      '<input id="pageSearch" placeholder="Search guides, definitions, flashcards…" value="' + esc(q || "") + '"></div>';
    html += '<div class="search-results" id="searchResults"></div></div>';
    app.innerHTML = html;
    var input = el("pageSearch");
    function run() {
      var val = input.value;
      var res = SH.search(val);
      var box = el("searchResults");
      if (val.trim().length < 2) { box.innerHTML = '<div class="empty"><div class="big">🔎</div>Type at least 2 characters to search across all subjects.</div>'; return; }
      if (!res.length) { box.innerHTML = '<div class="empty"><div class="big">🤔</div>No matches for “' + esc(val) + "”.</div>"; return; }
      box.innerHTML = res.slice(0, 40).map(function (r) {
        var snip = esc(r.snippet);
        var re = new RegExp("(" + val.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
        snip = snip.replace(re, "<mark>$1</mark>");
        return '<a class="sr-item" href="#/t/' + r.subject.id + "/" + r.topic.id + '">' +
          '<div class="where">' + r.subject.icon + " " + esc(r.subject.title) + "</div>" +
          "<h4>" + esc(r.topic.title) + "</h4><p>" + snip + "</p></a>";
      }).join("");
    }
    input.addEventListener("input", run);
    input.focus();
    run();
  }

  /* ---------- shared bits ---------- */
  function crumb(items) {
    return '<div class="crumb">' + items.map(function (it, i) {
      var sep = i ? '<span class="sep">/</span>' : "";
      return sep + (it[0] ? '<a href="' + it[0] + '">' + esc(it[1]) + "</a>" : "<span>" + esc(it[1]) + "</span>");
    }).join(" ") + "</div>";
  }
  function notFound() {
    app.innerHTML = '<div class="wrap"><div class="empty"><div class="big">🧭</div>Page not found. <a href="#/">Back home</a></div></div>';
  }

  /* ---------- router ---------- */
  function render() {
    var hash = location.hash.replace(/^#/, "") || "/";
    var qIdx = hash.indexOf("?");
    var query = "";
    if (qIdx >= 0) { query = hash.slice(qIdx + 1); hash = hash.slice(0, qIdx); }
    var p = hash.split("/").filter(Boolean); // e.g. ['s','oop']
    if (p.length === 0) return viewHome();
    switch (p[0]) {
      case "s": return viewSubject(p[1]);
      case "t": return viewTopic(p[1], p[2]);
      case "cards": return viewCards(p[1], p[2]);
      case "quiz": return viewQuiz(p[1], p[2]);
      case "search":
        var m = query.match(/q=([^&]*)/);
        return viewSearch(m ? decodeURIComponent(m[1]) : "");
      default: return notFound();
    }
  }
  window.render = render;

  /* ---------- keyboard ---------- */
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") {
      if (e.key === "Enter" && e.target.id === "topSearch") {
        go("/search?q=" + encodeURIComponent(e.target.value));
      }
      return;
    }
    if (e.key === "/") { e.preventDefault(); var ts = el("topSearch"); if (ts) ts.focus(); }
    if (fcState && location.hash.indexOf("#/cards") === 0) {
      if (e.key === "ArrowRight") SH_fcNext();
      if (e.key === "ArrowLeft") SH_fcPrev();
      if (e.key === " ") { e.preventDefault(); SH_fcFlip(); }
    }
  });

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    app = el("app");
    initTheme();
    var ts = el("topSearch");
    if (ts) ts.addEventListener("keydown", function (e) {
      if (e.key === "Enter") go("/search?q=" + encodeURIComponent(ts.value));
    });
    window.addEventListener("hashchange", render);
    render();
  });
})();
