/* ============================================================
   chat.js — Bring-your-own-key AI study assistant.
   Calls Anthropic, OpenAI, Google Gemini or DeepSeek directly
   from the browser. The API key is stored only in this browser's
   localStorage. No backend, nothing leaves your machine except
   the call to the provider you choose.
   ============================================================ */
(function () {
  "use strict";

  var CFG_KEY = "studyhub.ai.config.v1";
  var HIST_KEY = "studyhub.ai.history.v1";

  var PROVIDERS = {
    anthropic: "Anthropic (Claude)",
    openai: "OpenAI (GPT)",
    gemini: "Google (Gemini)",
    deepseek: "DeepSeek"
  };

  var MODELS = {
    anthropic: ["claude-3-5-sonnet-latest", "claude-3-5-haiku-latest", "claude-3-opus-latest"],
    openai: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo"],
    gemini: ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-2.0-flash"],
    deepseek: ["deepseek-chat", "deepseek-reasoner"]
  };

  var KEY_HINTS = {
    anthropic: "Get a key at console.anthropic.com. Calls use the browser-direct header.",
    openai: "Get a key at platform.openai.com/api-keys.",
    gemini: "Get a key at aistudio.google.com/apikey (Google AI Studio).",
    deepseek: "Get a key at platform.deepseek.com/api_keys."
  };

  function cfg() {
    try { return JSON.parse(localStorage.getItem(CFG_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveCfg(c) { try { localStorage.setItem(CFG_KEY, JSON.stringify(c)); } catch (e) {} }

  var history = [];
  function loadHist() { try { history = JSON.parse(localStorage.getItem(HIST_KEY)) || []; } catch (e) { history = []; } }
  function saveHist() { try { localStorage.setItem(HIST_KEY, JSON.stringify(history.slice(-40))); } catch (e) {} }

  function el(id) { return document.getElementById(id); }
  function esc(s) { return (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* ---------- theme ---------- */
  function initTheme() {
    var saved;
    try { saved = localStorage.getItem("studyhub.theme"); } catch (e) {}
    if (!saved) saved = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", saved);
    el("themeBtn").textContent = saved === "dark" ? "☀️" : "🌙";
  }
  window.CHAT_toggleTheme = function () {
    var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("studyhub.theme", t); } catch (e) {}
    el("themeBtn").textContent = t === "dark" ? "☀️" : "🌙";
  };

  /* ---------- system prompt seeded with the course catalog ---------- */
  function catalog() {
    var subs = StudyHub.all();
    var lines = subs.map(function (s) {
      return "- " + s.title + " (" + (s.code || "") + "): " +
        s.topics.map(function (t) { return t.title; }).join("; ");
    });
    return lines.join("\n");
  }
  function systemPrompt() {
    return "You are the StudyHub AI Study Assistant, helping a university student prepare for final exams. " +
      "Be clear, accurate, and exam-focused. Explain concepts step by step, give worked examples, and when useful, " +
      "produce flashcards or practice questions. Use Markdown (headings, lists, tables, fenced code blocks).\n\n" +
      "The student's StudyHub currently contains these subjects and topics:\n" + catalog() + "\n\n" +
      "When the student asks you to CREATE new study material for the site, output a single fenced ```js code block " +
      "containing a StudyHub.add({...}) call (or a topic object) following this shape: " +
      "{ id, title, summary, body (Markdown string), flashcards:[{q,a}], quiz:[{q,options:[...],answer:index,explain}] }. " +
      "Tell the student they can paste it into a file in the content/ folder. " +
      "If they prefer, they can also ask their Claude/Cowork assistant to add it for them.";
  }

  /* ---------- rendering ---------- */
  function renderAll() {
    var box = el("chatMsgs");
    if (!history.length) { box.innerHTML = welcome(); return; }
    box.innerHTML = history.map(function (m, i) { return bubble(m, i); }).join("");
    scrollBottom();
  }
  function welcome() {
    var c = cfg();
    var warn = c.key ? "" :
      '<div class="banner">⚠️ No API key set yet. Click <b>⚙️ API settings</b> to add your own key (Anthropic, OpenAI, Gemini or DeepSeek) — it stays in this browser only.</div>';
    return '<div class="msg assistant"><div class="av">S</div><div class="content guide">' + warn +
      MD.render(
        "### 👋 Welcome to your AI Study Assistant\n\n" +
        "I know about all the subjects in your StudyHub and I'm here to help you cram smarter. I can:\n\n" +
        "- **Explain** any concept (e.g. *“explain Lamport timestamps with an example”*)\n" +
        "- **Quiz you** on a topic and mark your answers\n" +
        "- **Make flashcards** for anything\n" +
        "- **Generate a worked exam answer** (e.g. the VlogVerse scenario)\n" +
        "- **Turn notes into a new study guide** you can add to the site\n\n" +
        "Use a quick action below, or just type your question. Your key and chat history are stored only on this device."
      ) + "</div></div>";
  }
  function bubble(m, i) {
    var av = m.role === "user" ? "Y" : "S";
    var cls = m.role === "user" ? "user" : "assistant";
    var copy = m.role === "assistant" ? '<button class="btn sm ghost copy" onclick="CHAT_copy(' + i + ')">📋 Copy</button>' : "";
    return '<div class="msg ' + cls + '"><div class="av">' + av + '</div>' +
      '<div class="content guide">' + MD.render(m.content) + copy + "</div></div>";
  }
  window.CHAT_copy = function (i) {
    var txt = history[i] && history[i].content;
    if (txt && navigator.clipboard) navigator.clipboard.writeText(txt);
  };
  function scrollBottom() { var s = el("chatScroll"); s.scrollTop = s.scrollHeight; }

  /* ---------- quick action chips ---------- */
  function chips() {
    var items = [
      ["🎯 Worked exam answer", "Give a full, exam-grade model answer to the VlogVerse Part I essay on why perimeter security fails for data in use, and how homomorphic encryption helps."],
      ["🃏 Make flashcards", "Make 8 flashcards on the SOLID principles, formatted as Q/A."],
      ["📝 Quiz me", "Quiz me with 5 multiple-choice questions on pairwise sequence alignment. Ask one at a time and wait for my answer."],
      ["🧠 Explain simply", "Explain the difference between a Data Lake and a Data Warehouse using schema-on-read vs schema-on-write, with an example."],
      ["🆕 New study guide", "Turn these notes into a StudyHub topic I can add to the site: "]
    ];
    el("chipRow").innerHTML = items.map(function (it) {
      return '<button class="chip" onclick="CHAT_chip(' + JSON.stringify(it[1]).replace(/"/g, "&quot;") + ')">' + it[0] + "</button>";
    }).join("");
  }
  window.CHAT_chip = function (text) {
    var inp = el("chatInput"); inp.value = text; inp.focus(); autoGrow(inp);
    inp.setSelectionRange(inp.value.length, inp.value.length);
  };

  /* ---------- settings modal ---------- */
  window.CHAT_settings = function () {
    var c = cfg();
    var prov = c.provider || "anthropic";
    var back = document.createElement("div");
    back.className = "modal-back";
    back.innerHTML =
      '<div class="modal"><h3>AI provider settings</h3>' +
      '<p class="sub">Use your own API key. It is stored only in this browser (localStorage) and sent directly to the provider you pick — never to StudyHub.</p>' +
      '<div class="field"><label>Provider</label><select id="mProv">' +
      Object.keys(PROVIDERS).map(function (k) {
        return '<option value="' + k + '"' + (prov === k ? " selected" : "") + ">" + PROVIDERS[k] + "</option>";
      }).join("") +
      "</select></div>" +
      '<div class="field"><label>Model</label><select id="mModel"></select></div>' +
      '<div class="field"><label>API key</label><input id="mKey" type="password" placeholder="paste your key" value="' + esc(c.key || "") + '">' +
      '<div class="hint" id="keyHint"></div></div>' +
      '<div class="modal-foot"><button class="btn ghost" onclick="CHAT_closeModal()">Cancel</button>' +
      '<button class="btn primary" onclick="CHAT_saveSettings()">Save</button></div></div>';
    document.body.appendChild(back);
    back.addEventListener("click", function (e) { if (e.target === back) CHAT_closeModal(); });
    fillModels(c.model);
    el("mProv").addEventListener("change", function () { fillModels(); });
  };
  function fillModels(selected) {
    var prov = el("mProv").value;
    var sel = el("mModel");
    sel.innerHTML = MODELS[prov].map(function (m) {
      return '<option value="' + m + '"' + (m === selected ? " selected" : "") + ">" + m + "</option>";
    }).join("");
    el("keyHint").innerHTML = KEY_HINTS[prov] || "";
  }
  window.CHAT_closeModal = function () { var b = document.querySelector(".modal-back"); if (b) b.remove(); };
  window.CHAT_saveSettings = function () {
    saveCfg({ provider: el("mProv").value, model: el("mModel").value, key: el("mKey").value.trim() });
    CHAT_closeModal(); renderAll();
  };

  /* ---------- sending ---------- */
  window.CHAT_clear = function () {
    if (confirm("Clear the conversation?")) { history = []; saveHist(); renderAll(); }
  };

  function autoGrow(t) { t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight, 200) + "px"; }

  window.CHAT_send = function () {
    var inp = el("chatInput");
    var text = inp.value.trim();
    if (!text) return;
    var c = cfg();
    if (!c.key) { CHAT_settings(); return; }

    history.push({ role: "user", content: text });
    inp.value = ""; autoGrow(inp);
    saveHist(); renderAll();

    // typing indicator
    var box = el("chatMsgs");
    var typing = document.createElement("div");
    typing.className = "msg assistant"; typing.id = "typingMsg";
    typing.innerHTML = '<div class="av">S</div><div class="content"><div class="typing"><span></span><span></span><span></span></div></div>';
    box.appendChild(typing); scrollBottom();
    el("sendBtn").disabled = true;

    callLLM(c).then(function (reply) {
      history.push({ role: "assistant", content: reply });
      saveHist(); removeTyping(); renderAll();
    }).catch(function (err) {
      removeTyping();
      history.push({ role: "assistant", content: "⚠️ **Request failed.** " + (err && err.message ? err.message : err) +
        "\n\nCheck your API key/model in ⚙️ API settings. If you see a CORS or network error, your provider/account may not allow direct browser calls." });
      saveHist(); renderAll();
    }).then(function () { el("sendBtn").disabled = false; });
  };
  function removeTyping() { var t = el("typingMsg"); if (t) t.remove(); }

  function recentMessages() {
    // last ~16 turns, excluding system
    return history.slice(-16).map(function (m) { return { role: m.role, content: m.content }; });
  }

  function callLLM(c) {
    switch (c.provider) {
      case "openai":   return callOpenAICompatible(c, "https://api.openai.com/v1/chat/completions", "gpt-4o");
      case "deepseek": return callOpenAICompatible(c, "https://api.deepseek.com/chat/completions", "deepseek-chat");
      case "gemini":   return callGemini(c);
      default:         return callAnthropic(c);
    }
  }

  function callAnthropic(c) {
    return fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": c.key,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: c.model || "claude-3-5-sonnet-latest",
        max_tokens: 2000,
        system: systemPrompt(),
        messages: recentMessages()
      })
    }).then(parse).then(function (data) {
      if (data.error) throw new Error(data.error.message || "API error");
      return (data.content || []).map(function (b) { return b.text || ""; }).join("\n");
    });
  }

  // OpenAI-compatible chat APIs (OpenAI, DeepSeek)
  function callOpenAICompatible(c, endpoint, defaultModel) {
    var msgs = [{ role: "system", content: systemPrompt() }].concat(recentMessages());
    return fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", "authorization": "Bearer " + c.key },
      body: JSON.stringify({ model: c.model || defaultModel, max_tokens: 2000, messages: msgs })
    }).then(parse).then(function (data) {
      if (data.error) throw new Error(data.error.message || "API error");
      return data.choices[0].message.content;
    });
  }

  // Google Gemini (generateContent) — different request/response shape
  function callGemini(c) {
    var model = c.model || "gemini-1.5-flash";
    var url = "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(c.key);
    var contents = recentMessages().map(function (m) {
      return { role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] };
    });
    return fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt() }] },
        contents: contents,
        generationConfig: { maxOutputTokens: 2048 }
      })
    }).then(parse).then(function (data) {
      if (data.error) throw new Error(data.error.message || "API error");
      var cand = (data.candidates || [])[0];
      if (!cand || !cand.content) throw new Error("Empty response (possibly blocked by safety filters).");
      return (cand.content.parts || []).map(function (p) { return p.text || ""; }).join("\n");
    });
  }

  function parse(r) {
    return r.text().then(function (t) {
      try { return JSON.parse(t); }
      catch (e) { throw new Error("HTTP " + r.status + ": " + t.slice(0, 200)); }
    });
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    loadHist();
    chips();
    renderAll();
    var inp = el("chatInput");
    inp.addEventListener("input", function () { autoGrow(inp); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); CHAT_send(); }
    });
    inp.focus();
  });
})();
