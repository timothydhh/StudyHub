/* Subject: Multimedia Systems */
StudyHub.add({
  id: "multimedia",
  title: "Multimedia Systems",
  code: "COMP6823001",
  icon: "🎬",
  color: "#a855f7",
  tagline: "Making, designing, delivering multimedia projects — plus web, mobile and AI in multimedia.",
  intro: "Covers the multimedia production lifecycle (planning → designing → producing → delivering), content & talent, web/mobile delivery, cloud & metaverse, and where AI meets multimedia.",
  examInfo: "Concept + short essays",
  blueprint: [
    { area: "Making multimedia (stages, skills, tools)", weight: "20%" },
    { area: "Content, talent & ownership", weight: "15%" },
    { area: "Project: plan, cost, design, produce", weight: "25%" },
    { area: "Delivering (test, channels, cloud)", weight: "20%" },
    { area: "Web, mobile & AI in multimedia", weight: "20%" }
  ],
  topics: [
    {
      id: "making",
      title: "Making Multimedia",
      summary: "The four project stages, the intangibles, multimedia skills/teams, hardware, software & authoring tools.",
      body:
`:::exam Exam focus
The **four stages** and the **three intangibles** are classic short-answer questions. Know the **authoring-tool categories** and what to consider when choosing one.
:::

## The four stages of a multimedia project

1. **Planning & Costing** — start from an idea/need; plan the writing, art, music, video skills required; estimate time; prepare a budget; build a short **prototype**.
2. **Designing & Producing** — carry out the planned tasks to a finished product, with **feedback cycles** with the client.
3. **Testing** — verify the program meets objectives, works correctly, and meets client needs.
4. **Delivering** — package and deliver to the end user.

## The three intangibles (needed for *good* multimedia)

- **Creativity** — a sense of the project's scope and content.
- **Organization** — an outline/plan detailing skills, time, budget, tools, resources.
- **Communication skill** — clear communication within the team and with the client.

## Skills, hardware, software

Multimedia needs a **diverse skill mix** (computers, text, graphics, sound, video), with team roles borrowed from film, broadcasting and software. Two main **platforms** (Windows / Macintosh). Software categories: text/word processing, **OCR**, painting/drawing, 3-D modelling/animation, image editing, sound editing, animation/video/movie tools, game engines.

## Authoring tools

Authoring tools design **interactivity + UI**, present the project on screen, and **assemble** diverse media into one product. Three structural categories:

- **Card/Page-based** (e.g. LiveCode) — media on pages/cards.
- **Icon/Object-based** — elements + events organised as objects in a flow.
- **Time-based** (e.g. Adobe Flash/Director) — elements on a **timeline**.

When choosing an authoring tool, consider: **editing**, **organizing** (storyboard/flowchart), **programming** (visual / scripting / language), **interactivity** (simple/conditional branching), **performance tuning**, **playback**, **delivery**, **cross-platform**, and **internet playability** features.`,
      flashcards: [
        { q: "The four stages of a multimedia project?", a: "Planning & Costing → Designing & Producing → Testing → Delivering." },
        { q: "The three intangibles needed for good multimedia?", a: "Creativity, Organization, and Communication skill." },
        { q: "Three categories of authoring tools?", a: "Card/Page-based (LiveCode), Icon/Object-based, and Time-based (Adobe Flash/Director)." },
        { q: "Name four things to consider when choosing an authoring tool.", a: "Editing, organizing (storyboard/flowchart), programming, interactivity (plus performance, playback, delivery, cross-platform)." }
      ],
      quiz: [
        { q: "Which is the FIRST stage of a multimedia project?", options: ["Testing", "Delivering", "Planning & Costing", "Producing"], answer: 2, explain: "Projects begin with planning and costing — idea, budget, prototype." },
        { q: "Adobe Flash/Director are examples of which authoring-tool type?", options: ["Card-based", "Icon-based", "Time-based", "Database-based"], answer: 2, explain: "They organise elements along a timeline — time-based authoring." },
        { q: "Which is NOT one of the three intangibles?", options: ["Creativity", "Organization", "Communication", "Compression"], answer: 3, explain: "The intangibles are creativity, organization and communication." }
      ]
    },
    {
      id: "content-talent",
      title: "Content & Talent",
      summary: "Acquiring content, copyright/ownership (public domain, fair use, licensing), and acquiring talent.",
      body:
`:::exam Exam focus
Know how content is **acquired**, the **ownership/copyright** concepts (public domain, derivative works, licensing, releases), and how **talent** is acquired.
:::

## Acquiring content

Content can be **created** (in-house), **purchased** (stock libraries), or **public-domain/free**. Ten kinds of content for a project include text, photos, illustrations, audio, music, video, animation, 3-D models, icons, and data.

## Ownership of content

- **Copyright** protects original works automatically; using others' work needs **permission/licensing**.
- **Public domain** content is free to use (expired or waived copyright).
- **Derivative works** build on existing copyrighted material — need rights.
- **Licensing models**: royalty-free, rights-managed, Creative Commons.
- Get **releases** (model/property releases) when using people's likeness or private property.
- The studio typically holds copyright on the **code/scripts** built for a project, with terms set in the client contract.

## Acquiring talent

Talent = the people in front of/behind the production (actors, narrators, musicians, artists). Considerations: **contracts**, **union vs non-union**, **usage rights** (where/how long the work may be used), and **releases** so their contribution can be distributed.`,
      flashcards: [
        { q: "Three ways to acquire content for a multimedia project?", a: "Create it in-house, purchase it (stock), or use public-domain/free content." },
        { q: "What is public-domain content?", a: "Works whose copyright has expired or been waived — free to use without permission." },
        { q: "Why get model/property releases?", a: "To legally use a person's likeness or private property in distributed content." },
        { q: "Who typically owns the code/scripts built for a project?", a: "The studio/developer, with specific terms set in the client contract." }
      ],
      quiz: [
        { q: "Content with expired or waived copyright is called:", options: ["Derivative", "Public domain", "Proprietary", "Royalty-managed"], answer: 1, explain: "Public-domain works can be used freely." },
        { q: "A 'release' in talent acquisition primarily secures:", options: ["A discount", "Rights to use a person's likeness/contribution", "Faster rendering", "Cloud storage"], answer: 1, explain: "Releases grant the right to distribute someone's likeness or work." }
      ]
    },
    {
      id: "project",
      title: "Project: Plan, Cost, Design, Produce",
      summary: "Storyboards & wireframes, navigation structures, depth vs surface structure, UI design do's & don'ts, producing.",
      body:
`:::exam Exam focus
The **four navigation structures**, **depth vs surface structure**, and **UI design do's/don'ts** are reliable questions. Know storyboarding/wireframing and the production basics.
:::

## Designing — information design

- **Storyboards** map out screens/scenes in sequence.
- **Wireframing** is a fast prototype of layout/structure (tools: Balsamiq, Axure, UXPin...). Use detailed wireframes for rapid prototyping, or loose schematics to save design effort up front.

## The four navigation structures

- **Linear** — sequential, one path forward/back.
- **Hierarchical** — tree of menus/sub-menus.
- **Non-linear** — free movement between any screens.
- **Composite** — a mix (often hierarchical + non-linear).

**Depth structure** = the complete navigation map (all possible links). **Surface structure** = the path a user *actually* takes while navigating.

## Hot spots, links, buttons

Any region/object can be a **hot spot**. A hot spot that jumps elsewhere is a **link/hyperlink/anchor**; a hot spot styled as a control is a **button**; small meaningful graphic buttons are **icons**.

## UI design — do's & don'ts

**Good:** neat contrasts (big/small, light/dark), clean screens with **white space**, eye-grabbers (drop caps, a single bright object), tasteful shadows/gradients. Handle expertise levels with a **modal interface** (novice vs expert).

**Avoid:** colour clashes, busy screens, high-contrast photos as backgrounds, repeated trite animations/sounds, frilly borders, requiring more than two clicks to quit, too many words/numbers, too much presented too quickly.

## Producing

Check development hardware/software; work closely with clients (define **approval cycles** and **change orders** after sign-off); plan **data storage/transport** (FTP/web); enforce **file-naming conventions** and **version control**; respect **copyrights** on the authoring platform/code.`,
      flashcards: [
        { q: "The four fundamental navigation structures?", a: "Linear, Hierarchical, Non-linear, and Composite." },
        { q: "Depth structure vs surface structure?", a: "Depth = the complete navigation map (all links). Surface = the actual path a user takes while navigating." },
        { q: "Hot spot, link, button, icon — distinguish.", a: "Hot spot = any clickable region; link/hyperlink/anchor jumps elsewhere; button looks like a control; icon is a small meaningful graphic button." },
        { q: "What is a modal interface used for?", a: "Handling different user expertise levels (novice vs expert) simply." },
        { q: "Two UI design things to avoid?", a: "Busy/cluttered screens and colour clashes (also: requiring >2 clicks to quit, too many words/numbers, trite repeated animations)." }
      ],
      quiz: [
        { q: "Which navigation structure lets users move freely between any screens?", options: ["Linear", "Hierarchical", "Non-linear", "Sequential"], answer: 2, explain: "Non-linear navigation allows free movement among screens." },
        { q: "The actual path a user takes through a project is the:", options: ["Depth structure", "Surface structure", "Storyboard", "Wireframe"], answer: 1, explain: "Surface structure is the realised path; depth is the full map." },
        { q: "A small meaningful graphic designed to act as a button is a(n):", options: ["Anchor", "Icon", "Hot spot map", "Modal"], answer: 1, explain: "Icons are small graphic buttons." }
      ]
    },
    {
      id: "delivering",
      title: "Delivering Multimedia",
      summary: "Testing (alpha/beta), delivery channels (CD/DVD/web/app store), multimedia in the cloud and the metaverse.",
      body:
`:::exam Exam focus
**Alpha vs beta** testing, the delivery channels, and **multimedia in cloud computing** (and the metaverse) are common questions.
:::

## Testing before delivery

Testing confirms **system requirements** (the minimum platform). Two key release levels:

- **Alpha release** — internal only; passed among a select group of mock users (the project team).
- **Beta release** — sent to a wider but still selected audience; may still contain errors/bugs.

## Delivery channels

- **Traditional:** an **installer** program; physical media (CD-ROM, DVD, flash, memory card).
- **World Wide Web:** design/build/test in "web space"; hosting choices affect security, LAN integration, server tuning, and the ability to add streaming/commerce. If hosted by an ISP, design within the host's limits.
- **App stores:** apps live in a vendor's "walled garden" (Apple, Microsoft, Google, Amazon); jailbreaking/rooting bypasses this.

## Multimedia in cloud computing

The cloud's large compute/storage/bandwidth suits multimedia (VoIP, video conferencing, video streaming, **cloud gaming**). Advantages: remote storage/access, service models (**SaaS/PaaS/IaaS**), **24/7 availability**, scalability, better security, and easy maintenance.

## Multimedia & the metaverse

The **metaverse** is a unified, interoperable space combining many virtual worlds, accessed by many concurrent users — built on **AI, blockchain, VR/MR, and IoT**. Examples: virtual theme parks, in-metaverse concerts, sports betting. Major investors include Disney, Meta, Fortnite.`,
      flashcards: [
        { q: "Alpha vs beta release?", a: "Alpha = internal only, tested by the project team. Beta = wider but still selected external audience; may still have bugs." },
        { q: "What does testing confirm before delivery?", a: "The system requirements — the minimum platform needed to run the product." },
        { q: "Name multimedia delivery channels.", a: "Traditional installer/physical media (CD/DVD/flash), the Web, and app stores (walled gardens)." },
        { q: "Why is the cloud well-suited to multimedia?", a: "Large compute/storage/bandwidth for streaming, conferencing and cloud gaming; plus SaaS/PaaS/IaaS, 24/7 availability, scalability and easy maintenance." },
        { q: "Define the metaverse and its enabling tech.", a: "A unified, interoperable space combining many virtual worlds for many concurrent users, built on AI, blockchain, VR/MR and IoT." }
      ],
      quiz: [
        { q: "An internal-only test release for the project team is a(n):", options: ["Beta release", "Alpha release", "Gold master", "Hotfix"], answer: 1, explain: "Alpha is internal; beta goes to a wider selected audience." },
        { q: "Apps distributed only inside a vendor's controlled ecosystem are in a:", options: ["Public domain", "Walled garden", "Data lake", "Sandbox cache"], answer: 1, explain: "App stores are walled gardens; jailbreaking/rooting bypasses them." },
        { q: "Cloud gaming benefits from the cloud's:", options: ["Small footprint", "Large compute/storage/bandwidth + scalability", "Lack of internet", "Single-user model"], answer: 1, explain: "Heavy multimedia services exploit the cloud's elastic resources." }
      ]
    },
    {
      id: "web-mobile",
      title: "Multimedia on Web & Mobile",
      summary: "Web image/audio/video/animation formats and tags; mobile hardware, OS, and app development methods.",
      body:
`:::exam Exam focus
Know which **formats** suit the web (and why), the **HTML5 media tags**, and mobile app development tools/methods (native vs hybrid, RWD).
:::

## Multimedia on the web

- **Images:** GIF, PNG, JPEG, SVG. **Line art** is better as GIF/PNG/SVG than JPEG; prefer common web formats. (JPEG suits photographs; PNG/GIF/SVG suit line art/logos.)
- **Video:** many formats (MPEG, MOV, AVI, WMV, FLV...). On the web, **small file size often beats resolution**; use common formats.
- **Sound:** embed with the HTML5 **<audio>** tag (attributes: **autoplay**, **controls**, **preload**).
- **Animation:** HTML has no native animation; use **JavaScript + AJAX**, the **HTML5 Canvas**, animated GIFs, or (historically) Flash.
- **Video tag:** HTML5 provides **<video>**; plug-ins/players include QuickTime, Shockwave, LiveCode.

## Mobile multimedia

- **Hardware** is small and supports **multi-touch** gestures (pinch, swipe, tap).
- **Connection** starts with a **handshake** (standardised protocols to identify/authenticate device and radio).
- **OS:** iOS vs Android.
- **Development tools:** Objective-C (iOS), Java (Android), or **HTML5/CSS/JavaScript** for **hybrid** apps.
- **Method: Responsive Web Design (RWD)** adapts layout to screen size.`,
      flashcards: [
        { q: "Best web formats for line art vs photographs?", a: "Line art → GIF, PNG, or SVG. Photographs → JPEG. Prefer common web formats." },
        { q: "Which HTML5 tags embed sound and video, and name audio attributes.", a: "<audio> and <video>. Audio attributes: autoplay, controls, preload." },
        { q: "How is web animation achieved without native HTML support?", a: "JavaScript + AJAX, the HTML5 Canvas, animated GIFs, or (historically) Adobe Flash." },
        { q: "Native vs hybrid mobile app development?", a: "Native: Objective-C (iOS) / Java (Android). Hybrid: HTML5 + CSS + JavaScript across platforms." },
        { q: "What is Responsive Web Design (RWD)?", a: "A method where layout adapts to the device's screen size." }
      ],
      quiz: [
        { q: "For a logo (line art) on the web, the best choice is:", options: ["JPEG", "PNG/SVG", "BMP", "RAW"], answer: 1, explain: "Line art compresses better and stays crisp as PNG/SVG; JPEG suits photos." },
        { q: "Hybrid mobile apps are typically built with:", options: ["Objective-C only", "Java only", "HTML5/CSS/JavaScript", "Assembly"], answer: 2, explain: "Hybrid apps use web technologies to run across platforms." },
        { q: "On the web, for video you often prioritise:", options: ["Maximum resolution", "Small file size over resolution", "Lossless only", "Uncompressed"], answer: 1, explain: "Smaller size improves load/stream performance on the web." }
      ]
    },
    {
      id: "ai-multimedia",
      title: "Multimedia Meets AI",
      summary: "AI applications across multimedia: retrieval, captioning, generation, recognition, games and streaming.",
      body:
`:::exam Exam focus
Be able to **list and briefly explain** AI applications in multimedia with an example each.
:::

## AI applications in multimedia

- **Semantic indexing & retrieval** — search media by meaning/content.
- **Automatic scene detection** — split video at scene changes (e.g. Premiere Pro).
- **Automatic subtitling** — speech recognition turns speech into captions.
- **Object detection/recognition** — index images/video by the objects they contain.
- **Image/video captioning** — generate a text description of an image/video.
- **Generation from natural language (text→image/video)** — architectures like GANs, VAEs, GODIVA, T2V.
- **Genre classification** — classify audio/video by genre using scene/audio features.
- **Gesture recognition** — drive AR/VR interaction.
- **AI-based recovery/restoration** — enhance/inpaint degraded media (e.g. NVIDIA Image Inpainting).
- **AI in games** — intelligent NPCs, pathfinding, decision-making, content generation, anti-cheat, player modelling.
- **Music recommendation & generation** — suggest or compose music.
- **AI-based streaming optimization** — optimise live streaming quality/bitrate.

:::tip How to answer
Pick 3-4, define each in one line, and attach a concrete example/tool. Breadth + an example each scores well.
:::`,
      flashcards: [
        { q: "What is automatic scene detection used for?", a: "Splitting video at scene changes for editing or jump-to-scene navigation (e.g. Adobe Premiere Pro)." },
        { q: "How does automatic subtitling work?", a: "Speech recognition converts spoken audio into text captions automatically." },
        { q: "What is image/video captioning?", a: "Generating a natural-language text description of the visual content." },
        { q: "Name three uses of AI in games.", a: "Intelligent NPC behaviour, pathfinding, decision-making (also content generation, anti-cheat, player modelling)." },
        { q: "What does text-to-video generation rely on?", a: "Generative models like GANs, VAEs, and dedicated architectures (GODIVA, T2V)." }
      ],
      quiz: [
        { q: "Turning a speaker's audio into on-screen text uses:", options: ["Object detection", "Speech recognition (auto-subtitling)", "Scene detection", "Inpainting"], answer: 1, explain: "Automatic subtitling is built on speech recognition." },
        { q: "Generating a text description from an image is called:", options: ["Captioning", "Compression", "Rendering", "Indexing"], answer: 0, explain: "Image captioning produces a text description of the visual content." },
        { q: "AI inpainting/restoration is an example of:", options: ["Streaming optimisation", "AI-based media recovery/enhancement", "Genre classification", "Pathfinding"], answer: 1, explain: "Inpainting restores or enhances degraded media." }
      ]
    }
  ]
});
