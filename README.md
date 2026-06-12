# 📚 StudyHub — your all-in-one exam study site

A fast, clean, **deployable** study website. Exam-focused study guides, flashcards,
self-test quizzes, full-text search, progress tracking, dark mode, and an **AI study
assistant** — all in one place. No build step, no server required.

It currently ships with 5 subjects, **36 study guides, ~197 flashcards and ~119 quiz
questions** drawn from your final-exam materials.

---

## ▶️ How to run it

**Just open it.** Double-click `index.html` — it runs straight in your browser. Nothing to install.

> A couple of features (the AI assistant's network calls) work best when the page is
> *served* rather than opened from a file path. If anything misbehaves, run a tiny local
> server from the `StudyHub` folder:
>
> ```bash
> # Python (already on most machines)
> python3 -m http.server 8000
> # then visit http://localhost:8000
> ```

Your progress, theme, and AI settings are saved in the browser (localStorage) on your device.

---

## 🌐 How to deploy it (free, ~2 minutes)

It's a static site, so it works on any static host:

- **Netlify / Vercel:** drag the whole `StudyHub` folder onto the dashboard. Done.
- **GitHub Pages:** push the folder to a repo, enable Pages on the `main` branch.
- **Cloudflare Pages / Firebase Hosting / S3:** upload the folder as-is.

No backend is needed because all study content lives in plain JavaScript files and all
state lives in the user's browser.

---

## ✨ What's inside

| Feature | Where |
|---|---|
| Subject cards + overall progress | Home |
| Exam blueprint (topic weighting) | Each subject page |
| Study guides (rendered Markdown + code + tables) | Topic pages |
| "Mark as reviewed" progress tracking | Topic + subject pages |
| Flashcards (flip, shuffle, keyboard) | 🃏 buttons |
| Quizzes (instant feedback + explanations + score) | 📝 buttons |
| Full-text search across everything | Top bar / `#/search` |
| Dark / light theme | 🌙 button (top right) |
| Print-friendly guides | 🖨️ on each guide |
| **AI study assistant** | `chat.html` |

**Keyboard:** `/` focuses search · `←`/`→` move flashcards · `Space` flips a card.

---

## 🤖 The AI Study Assistant (`chat.html`)

A real chatbot that runs **entirely in your browser** using **your own API key**.

1. Open **AI Assistant** → click **⚙️ API settings**.
2. Pick a provider — **Anthropic (Claude)**, **OpenAI (GPT)**, **Google (Gemini)** or **DeepSeek** — choose a model, paste your key.
3. Chat. The assistant already knows every subject/topic in your StudyHub.

It can explain concepts, quiz you, make flashcards, write worked exam answers, and
**generate new study guides** as ready-to-paste content blocks.

> 🔒 **Privacy:** your API key and chat history are stored only in your browser
> (localStorage). Requests go directly from your browser to the provider you choose —
> never through any StudyHub server (there isn't one).

Where to get a key: `console.anthropic.com` (Anthropic) · `platform.openai.com/api-keys` (OpenAI) ·
`aistudio.google.com/apikey` (Gemini) · `platform.deepseek.com/api_keys` (DeepSeek).

---

## ➕ How to add or update study material

Content is intentionally simple so it's easy to keep using this for future exams.

### Option A — ask your AI assistant (in the site)
Type *"Turn these notes into a StudyHub topic: …"* — it returns a ready-to-paste block.

### Option B — ask Claude / Cowork
Just say *"add a new topic on X to StudyHub"* or *"add a new subject"* and it will edit
the content files for you.

### Option C — edit a file yourself
Each subject is one file in `content/`. To **add a topic**, drop a new object into that
subject's `topics: [...]` array. To **add a whole new subject**, copy `content/_TEMPLATE.js`,
fill it in, and add one `<script>` line to both `index.html` and `chat.html`.

A topic looks like this (Markdown body — use `~~~` fences for code):

```js
{
  id: "my-topic",                 // unique within the subject, url-safe
  title: "My Topic",
  summary: "One-line description shown in lists.",
  body: `## A heading
Some **Markdown**. Callouts: :::exam ... ::: (types: exam, tip, key, note)

~~~java
// code goes in ~~~ fences
~~~`,
  flashcards: [ { q: "Question?", a: "Answer." } ],
  quiz: [
    { q: "MCQ?", options: ["A","B","C"], answer: 1, explain: "Why B is right." }
  ]
}
```

That's the whole data model: `id, title, summary, body, flashcards[], quiz[]`.

---

## 🗂️ Project structure

```
StudyHub/
├── index.html          # main app (subjects, guides, flashcards, quizzes, search)
├── chat.html           # AI study assistant (bring-your-own-key)
├── css/styles.css      # all styling + theming (light/dark)
├── js/
│   ├── markdown.js     # tiny dependency-free Markdown renderer
│   ├── content.js      # content registry + progress store + search
│   ├── app.js          # router + all views
│   └── chat.js         # AI assistant logic (Anthropic + OpenAI)
└── content/
    ├── _TEMPLATE.js    # copy this to add a new subject
    ├── oop.js          # Object-Oriented Programming
    ├── cloud.js        # Intro to Cloud Infrastructure
    ├── compbio.js      # Computational Biology
    ├── multimedia.js   # Multimedia Systems
    └── softeng.js      # Software Engineering
```

No frameworks, no CDN dependencies — it works offline.

Happy studying, and good luck on finals! 🎓
