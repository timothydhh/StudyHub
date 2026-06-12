/* ============================================================
   content.js — content registry + progress store.
   Each content/<subject>.js file calls StudyHub.add({...}).
   ============================================================ */
window.StudyHub = (function () {
  "use strict";

  var subjects = [];

  function add(subject) {
    // give every topic an index + back-reference to its subject
    subject.topics.forEach(function (t, idx) {
      t.index = idx;
      t.subjectId = subject.id;
      t.flashcards = t.flashcards || [];
      t.quiz = t.quiz || [];
    });
    subjects.push(subject);
  }

  function all() { return subjects; }
  function subject(id) { return subjects.filter(function (s) { return s.id === id; })[0]; }
  function topic(sid, tid) {
    var s = subject(sid);
    if (!s) return null;
    return s.topics.filter(function (t) { return t.id === tid; })[0];
  }
  function totalTopics() {
    return subjects.reduce(function (n, s) { return n + s.topics.length; }, 0);
  }

  /* ---------- progress (localStorage) ---------- */
  var KEY = "studyhub.progress.v1";
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }

  var progress = {
    isDone: function (sid, tid) { var p = load(); return !!(p[sid] && p[sid][tid] && p[sid][tid].done); },
    toggle: function (sid, tid) {
      var p = load(); p[sid] = p[sid] || {}; p[sid][tid] = p[sid][tid] || {};
      p[sid][tid].done = !p[sid][tid].done; save(p); return p[sid][tid].done;
    },
    setQuiz: function (sid, scope, score, total) {
      var p = load(); p[sid] = p[sid] || {}; p[sid]._quiz = p[sid]._quiz || {};
      p[sid]._quiz[scope] = { score: score, total: total, at: Date.now() }; save(p);
    },
    getQuiz: function (sid, scope) { var p = load(); return p[sid] && p[sid]._quiz && p[sid]._quiz[scope]; },
    subjectPct: function (sid) {
      var s = subject(sid); if (!s || !s.topics.length) return 0;
      var done = s.topics.filter(function (t) { return progress.isDone(sid, t.id); }).length;
      return Math.round((done / s.topics.length) * 100);
    },
    subjectDone: function (sid) {
      var s = subject(sid); if (!s) return 0;
      return s.topics.filter(function (t) { return progress.isDone(sid, t.id); }).length;
    },
    overallPct: function () {
      var tot = totalTopics(); if (!tot) return 0;
      var done = subjects.reduce(function (n, s) { return n + progress.subjectDone(s.id); }, 0);
      return Math.round((done / tot) * 100);
    },
    reset: function () { save({}); }
  };

  /* ---------- search ---------- */
  function search(q) {
    q = (q || "").trim().toLowerCase();
    if (q.length < 2) return [];
    var res = [];
    subjects.forEach(function (s) {
      s.topics.forEach(function (t) {
        var body = (window.MD ? MD.strip(t.body || "") : (t.body || ""));
        var hay = (t.title + " " + (t.summary || "") + " " + body).toLowerCase();
        var idx = hay.indexOf(q);
        if (idx >= 0) {
          var plain = (t.summary || "") + " " + body;
          var pi = plain.toLowerCase().indexOf(q);
          var start = Math.max(0, pi - 60);
          var snippet = (start > 0 ? "…" : "") + plain.substr(start, 160).trim() + "…";
          // score: title hits rank higher
          var score = t.title.toLowerCase().indexOf(q) >= 0 ? 0 : 1;
          res.push({ subject: s, topic: t, snippet: snippet, score: score });
        }
      });
    });
    res.sort(function (a, b) { return a.score - b.score; });
    return res;
  }

  return {
    add: add, all: all, subject: subject, topic: topic,
    totalTopics: totalTopics, progress: progress, search: search
  };
})();
