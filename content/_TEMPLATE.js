/* ============================================================
   SUBJECT TEMPLATE — copy this file to add a new subject.
   1. Save as content/<yourid>.js
   2. Fill in the fields below.
   3. Add <script src="content/<yourid>.js"></script> to BOTH
      index.html and chat.html (next to the other content files).
   Markdown body tips:
     - Headings: ## and ###   (they appear in the on-page contents)
     - Code: wrap in ~~~  ~~~  (use ~~~ not backticks)
     - Callouts: :::exam Title ... :::   types: exam | tip | key | note
     - Tables: | a | b |  with a |---|---| separator row
   ============================================================ */
StudyHub.add({
  id: "newsubject",                 // unique, url-safe (used in links)
  title: "New Subject",
  code: "COURSE-CODE",              // optional, shown under the title
  icon: "📘",                       // any emoji
  color: "#6366f1",                 // accent colour (hex)
  tagline: "One-line summary shown on the home card.",
  intro: "A short paragraph shown at the top of the subject page.",
  examInfo: "Exam date / note",     // optional, shown on the home card
  blueprint: [                      // optional exam weighting bars
    { area: "Topic area one", weight: "50%" },
    { area: "Topic area two", weight: "50%" }
  ],
  topics: [
    {
      id: "topic-one",
      title: "Topic One",
      summary: "One-line description shown in the topic list.",
      body:
`## Overview

Write the study guide here in **Markdown**.

:::exam Exam focus
What to prioritise for the exam.
:::

### A subsection

- bullet point
- another point

~~~python
print("code blocks use ~~~ fences")
~~~

| Term | Meaning |
|---|---|
| Foo | A thing |
`,
      flashcards: [
        { q: "A question?", a: "The answer." }
      ],
      quiz: [
        {
          q: "A multiple-choice question?",
          options: ["Option A", "Option B", "Option C"],
          answer: 1,            // zero-based index of the correct option
          explain: "Why the correct option is correct."
        }
      ]
    }
    // add more topic objects here...
  ]
});
