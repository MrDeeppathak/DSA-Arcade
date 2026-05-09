
/* ════════════════════════════════════════════════════
   DATA — BEGINNER MODULE (FRONTEND), FULLY DETAILED
════════════════════════════════════════════════════ */
const FRONTEND_BEGINNER = {
  id: "beginner", label: "Beginner", color: "#00d4aa", emoji: "🌱",
  tagline: "The foundation everything is built on",
  technologies: [
    {
      id: "html", icon: "📄", name: "HTML5", type: "Markup Language",
      desc: "The skeleton of every webpage. Semantic elements, document structure, forms, and accessibility.",
      aqPhase: {
        story: "You've just joined DesignCo as a junior dev. Your first task: audit the company's website homepage. Your senior points out the HTML is a mess — divs everywhere, no structure. 'Fix it before the client review in 30 minutes.'",
        questions: [
          {
            q: "Which HTML element is the MOST semantically correct for a top-level page navigation bar?",
            sub: "Pick the option that tells browsers and screen readers exactly what this section does.",
            preview: {
              leftTitle: "Current Homepage Markup",
              leftHTML: `<div class="aq-code" style="margin:0">&lt;header&gt;<br>&nbsp;&nbsp;&lt;div class="top-bar"&gt;Brand&lt;/div&gt;<br>&nbsp;&nbsp;&lt;div class="nav-links"&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;a href="#"&gt;Home&lt;/a&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;a href="#"&gt;Courses&lt;/a&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;a href="#"&gt;Contact&lt;/a&gt;<br>&nbsp;&nbsp;&lt;/div&gt;<br>&lt;/header&gt;</div>`,
              rightTitle: "What To Analyze",
              rightHTML: `<div style="font-size:12px;line-height:1.7;color:var(--muted)">The links are visible, but the navigation wrapper still has no semantic meaning. Students should identify the element that tells browsers and screen readers this block is the main navigation.</div>`
            },
            options: ["<div class='nav'>", "<nav>", "<section id='navigation'>", "<header class='menu'>"],
            correct: 1,
            ok: { title: "Correct — semantic HTML matters!", text: "The <nav> element was introduced in HTML5 specifically for navigation links. It signals to browsers, screen readers, and search engines what this section is — not just visually, but structurally.", xp: 50 },
            err: { title: "Not quite — let's fix the thinking.", text: "<div> and <section> with class names look the same visually but mean nothing to assistive tech. HTML5 semantic elements like <nav>, <main>, <article>, <aside> carry inherent meaning. Screenreaders announce 'navigation landmark' for <nav>, helping users jump directly to it." }
          },
          {
            q: "A form input is missing its label. What's the CORRECT way to associate a label with an input?",
            sub: "Accessibility requirement — this is how screen readers know what each field is for.",
            code: `<label ___="email-field">Email</label>\n<input id="email-field" type="email">`,
            options: ['for', 'target', 'name', 'link'],
            correct: 0,
            ok: { title: "Correct — the for attribute links them.", text: "The for attribute on a <label> must match the id of the corresponding input. This creates an accessible association — clicking the label focuses the input, and screen readers announce the label text when the input is focused.", xp: 50 },
            err: { title: "Close, but the attribute name is wrong.", text: "The for attribute on a label links it to an input's id. This is one of the most important accessibility patterns in HTML. Without it, form fields are unlabelled for screen reader users — a serious accessibility failure." }
          },
          {
            q: "What is the correct HTML5 element to display a self-contained piece of content that could be distributed independently (like a blog post or news article)?",
            sub: "Think about semantic meaning, not visual appearance.",
            preview: {
              leftTitle: "Current Blog Feed Markup",
              leftHTML: `<div class="aq-code" style="margin:0">&lt;main&gt;<br>&nbsp;&nbsp;&lt;section class="blog-feed"&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;h2&gt;Latest Posts&lt;/h2&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;div class="post-card"&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;h3&gt;How We Redesigned the Homepage&lt;/h3&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;p&gt;A full case study with outcomes.&lt;/p&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;<br>&nbsp;&nbsp;&lt;/section&gt;<br>&lt;/main&gt;</div>`,
              rightTitle: "What To Fix",
              rightHTML: `<div style="font-size:12px;line-height:1.7;color:var(--muted)">This post card could stand alone in a feed, newsletter, or RSS reader. Students should choose the semantic element used for content that is independently meaningful and distributable.</div>`
            },
            options: ["<section>", "<div>", "<article>", "<main>"],
            correct: 2,
            ok: { title: "Exactly right — <article> is self-contained.", text: "<article> is for content that makes sense on its own — a blog post, a comment, a product card. <section> is for thematic grouping within a page. The distinction matters for SEO and RSS feeds that extract article content.", xp: 50 },
            err: { title: "Let's think about the definition.", text: "<article> represents a self-contained composition that is independently distributable — a blog post, a forum post, a product card. <section> groups related content but isn't independently meaningful. <main> wraps the main content of a page (only one per page)." }
          }
        ]
      },
      cardPhase: [
        {
          eyebrow: "HTML5 Foundations",
          title: "Semantic HTML: Why Structure Matters",
          sub: "Writing HTML that means something",
          visual: `<span class="comment"><!-- ❌ Non-semantic (div soup) --></span>
<span class="kw">&lt;div</span> <span class="prop">class</span>=<span class="str">"header"</span><span class="kw">&gt;</span>
  <span class="kw">&lt;div</span> <span class="prop">class</span>=<span class="str">"nav"</span><span class="kw">&gt;</span>...<span class="kw">&lt;/div&gt;</span>
<span class="kw">&lt;/div&gt;</span>

<span class="comment"><!-- ✅ Semantic HTML5 --></span>
<span class="kw">&lt;header&gt;</span>
  <span class="kw">&lt;nav&gt;</span>...<span class="kw">&lt;/nav&gt;</span>
<span class="kw">&lt;/header&gt;</span>
<span class="kw">&lt;main&gt;</span>
  <span class="kw">&lt;article&gt;</span>...<span class="kw">&lt;/article&gt;</span>
<span class="kw">&lt;/main&gt;</span>
<span class="kw">&lt;footer&gt;</span>...<span class="kw">&lt;/footer&gt;</span>`,
          explain: "Semantic HTML means using elements that describe the meaning of your content, not just how it looks. Before HTML5, developers used <div> for everything. Now we have purpose-built elements that communicate structure to browsers, search engines, and assistive technology.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>&lt;header&gt;</strong> — site or section header. One per page or per article." },
            { dot: "#7c5cfc", text: "<strong>&lt;nav&gt;</strong> — a block of navigation links. Screen readers announce it as a landmark." },
            { dot: "#f5a623", text: "<strong>&lt;main&gt;</strong> — the primary content area. Only one per page. Skip links target this." },
            { dot: "#4ade80", text: "<strong>&lt;article&gt;</strong> — self-contained content. Could be syndicated or extracted independently." },
            { dot: "#ff5f6d", text: "<strong>&lt;footer&gt;</strong> — footer for a page or section. Can contain copyright, links, contact info." }
          ],
          remember: { icon: "💡", text: "If you replaced every <strong>div</strong> with a more specific element, your code instantly becomes more readable, more accessible, and better for SEO. Divs are for when nothing else fits." }
        },
        {
          eyebrow: "HTML5 Foundations",
          title: "Forms & Accessibility",
          sub: "Building forms that actually work for everyone",
          visual: `<span class="kw">&lt;form</span> <span class="prop">action</span>=<span class="str">"/submit"</span> <span class="prop">method</span>=<span class="str">"post"</span><span class="kw">&gt;</span>

  <span class="kw">&lt;label</span> <span class="prop">for</span>=<span class="str">"email"</span><span class="kw">&gt;</span>Email Address<span class="kw">&lt;/label&gt;</span>
  <span class="kw">&lt;input</span>
    <span class="prop">id</span>=<span class="str">"email"</span>
    <span class="prop">type</span>=<span class="str">"email"</span>
    <span class="prop">name</span>=<span class="str">"email"</span>
    <span class="prop">required</span>
    <span class="prop">placeholder</span>=<span class="str">"you@example.com"</span>
  <span class="kw">&gt;</span>

  <span class="kw">&lt;button</span> <span class="prop">type</span>=<span class="str">"submit"</span><span class="kw">&gt;</span>Subscribe<span class="kw">&lt;/button&gt;</span>

<span class="kw">&lt;/form&gt;</span>`,
          explain: "Every form input needs a visible label linked via the for/id pair. The type attribute tells browsers what keyboard to show (email, tel, number) and what validation to apply automatically. The required attribute triggers browser-native validation before submission.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>for + id</strong> link label to input. Clicking the label focuses the input — doubles the tap target on mobile." },
            { dot: "#7c5cfc", text: "<strong>type=\"email\"</strong> — auto-validates format, shows @ keyboard on mobile, and semantically signals intent." },
            { dot: "#f5a623", text: "<strong>required</strong> — browser prevents form submission and shows a native error tooltip." },
            { dot: "#4ade80", text: "<strong>placeholder</strong> — hint text inside the field. Not a replacement for a label — it disappears when typing starts." }
          ],
          remember: { icon: "⚠️", text: "Placeholder text is NOT a label. If you remove the label, screen reader users won't know what the field is for once they start typing. Always keep visible labels." }
        },
        {
          eyebrow: "HTML5 Foundations",
          title: "Document Structure & the DOM",
          sub: "How the browser reads your HTML",
          visual: `<span class="kw">&lt;!DOCTYPE html&gt;</span>
<span class="kw">&lt;html</span> <span class="prop">lang</span>=<span class="str">"en"</span><span class="kw">&gt;</span>
  <span class="kw">&lt;head&gt;</span>
    <span class="kw">&lt;meta</span> <span class="prop">charset</span>=<span class="str">"UTF-8"</span><span class="kw">&gt;</span>
    <span class="kw">&lt;meta</span> <span class="prop">name</span>=<span class="str">"viewport"</span>
          <span class="prop">content</span>=<span class="str">"width=device-width"</span><span class="kw">&gt;</span>
    <span class="kw">&lt;title&gt;</span>Page Title<span class="kw">&lt;/title&gt;</span>
  <span class="kw">&lt;/head&gt;</span>
  <span class="kw">&lt;body&gt;</span>
    <span class="kw">&lt;main&gt;</span>
      <span class="comment">&lt;!-- Your content here --&gt;</span>
    <span class="kw">&lt;/main&gt;</span>
  <span class="kw">&lt;/body&gt;</span>
<span class="kw">&lt;/html&gt;</span>`,
          explain: "Every HTML document follows this structure. The DOCTYPE tells the browser which version of HTML you're using. The head contains metadata — invisible to users but critical for browsers and search engines. The body contains everything users see.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>lang=\"en\"</strong> — tells screen readers the document language so they pronounce text correctly." },
            { dot: "#7c5cfc", text: "<strong>charset=\"UTF-8\"</strong> — ensures special characters (emoji, accented letters) display correctly." },
            { dot: "#f5a623", text: "<strong>viewport meta</strong> — the single most important tag for mobile. Without it, mobile browsers zoom out." },
            { dot: "#4ade80", text: "<strong>DOM</strong> — Document Object Model. The browser turns your HTML into a tree of nodes that JavaScript can manipulate." }
          ],
          remember: { icon: "📱", text: "Forgetting the viewport meta tag is the #1 reason sites look broken on mobile. Always include it. Without it, browsers render at 980px wide and scale down." }
        }
      ],
      simPhase: {
        brief: "The DesignCo homepage has a broken hero section. The structure uses divs everywhere and the form has no labels. Your job: fix the semantic structure and repair the form's accessibility. The target output is shown on the right.",
        hint: "Replace the generic <div> tags with semantic HTML5 elements. Link labels to inputs using the for/id pair.",
        type: "fix-it",
        lines: [
          { ln: 1, prefix: "<", field: true, placeholder: "header", suffix: ">", correct: "header" },
          { ln: 2, prefix: "  <nav>Logo + Links</nav>", fixed: true },
          { ln: 3, prefix: "</", field: true, placeholder: "header", suffix: ">", correct: "header" },
          { ln: 4, prefix: "<", field: true, placeholder: "main", suffix: ">", correct: "main" },
          { ln: 5, prefix: '  <label for="', field: true, placeholder: "name", suffix: '">Full Name</label>', correct: "name" },
          { ln: 6, prefix: '  <input id="name" type="text">', fixed: true },
          { ln: 7, prefix: "</", field: true, placeholder: "main", suffix: ">", correct: "main" },
        ],
        targetHTML: `<div style="font-family:system-ui;font-size:13px;color:#1a1a2e">
  <div style="background:#0f172a;padding:10px 16px;border-radius:8px 8px 0 0;display:flex;justify-content:space-between;align-items:center">
    <strong style="color:#e2e8f0;font-size:14px">DesignCo</strong>
    <nav style="display:flex;gap:12px">
      <a href="#" style="color:#94a3b8;font-size:12px;text-decoration:none">Home</a>
      <a href="#" style="color:#94a3b8;font-size:12px;text-decoration:none">About</a>
      <a href="#" style="color:#94a3b8;font-size:12px;text-decoration:none">Contact</a>
    </nav>
  </div>
  <main style="padding:16px;background:#f8fafc;border-radius:0 0 8px 8px">
    <h1 style="font-size:18px;margin-bottom:12px;color:#0f172a">Get in touch</h1>
    <label for="name" style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#374151">Full Name</label>
    <input id="name" type="text" style="width:100%;border:1.5px solid #cbd5e1;border-radius:6px;padding:7px 10px;font-size:12px;margin-bottom:10px">
    <button style="background:#4f46e5;color:#fff;border:none;border-radius:6px;padding:8px 16px;font-size:12px;cursor:pointer">Submit</button>
  </main>
</div>`,
        passCriteria: ["header", "main", "name"]
      }
    },

    {
      id: "css", icon: "🎨", name: "CSS3", type: "Stylesheet Language",
      desc: "The visual layer. Selectors, the box model, specificity, colours, and responsive design foundations.",
      aqPhase: {
        story: "It's your second week. The lead designer drops a Figma file on your desk: 'The product cards look completely wrong in Chrome. The spacing is off, images are overflowing, and the text is touching the edge.' You open DevTools and see the box model is completely misunderstood.",
        questions: [
          {
            q: "A div has width: 200px, padding: 20px, border: 5px. What is its total rendered width on screen by default?",
            sub: "This is the box model — one of the most commonly misunderstood CSS fundamentals.",
            options: ["200px", "230px", "250px", "245px"],
            correct: 2,
            ok: { title: "Correct — the default box model adds padding and border.", text: "By default (box-sizing: content-box), the declared width is the content width ONLY. Total = 200 + 20 + 20 (left/right padding) + 5 + 5 (left/right border) = 250px. This surprises most developers. The fix: add box-sizing: border-box to make width include padding and border.", xp: 50 },
            err: { title: "Not quite — the default box model is confusing.", text: "By default, width: 200px sets the content area only. Total rendered width = content + padding (both sides) + border (both sides) = 200 + 40 + 10 = 250px. Always add box-sizing: border-box to make layouts predictable." }
          },
          {
            q: "Which CSS selector has the HIGHEST specificity?",
            sub: "Specificity determines which style wins when multiple rules target the same element.",
            options: [".card .title", "h2.title", "#main-title", "div > h2"],
            correct: 2,
            ok: { title: "IDs win — specificity: 100.", text: "Specificity is calculated as (IDs, Classes, Elements). #main-title = (1,0,0) = 100 points. .card .title = (0,2,0) = 20 points. h2.title = (0,1,1) = 11. div > h2 = (0,0,2) = 2. Higher always wins, regardless of source order.", xp: 50 },
            err: { title: "Think in terms of IDs, classes, elements.", text: "Specificity = (IDs, Classes, Elements). #id = 100, .class = 10, element = 1. #main-title wins with 100 points. IDs should be used sparingly in CSS precisely because they're so hard to override without using !important." }
          },
          {
            q: "A product image is distorting (stretching) inside a fixed-height container div. Which CSS property on the img tag fixes this?",
            sub: "Real-world debugging scenario — you'll encounter this weekly as a frontend dev.",
            options: ["width: auto", "object-fit: cover", "display: block", "max-width: 100%"],
            correct: 1,
            ok: { title: "object-fit: cover is the correct fix.", text: "object-fit controls how an image (or video) fits inside its container. cover scales the image to fill the space while preserving aspect ratio, cropping if needed. contain fits the whole image inside the box. fill (default) stretches it — the bug you were seeing.", xp: 50 },
            err: { title: "object-fit is the right tool here.", text: "object-fit: cover makes the image fill its container while preserving aspect ratio — it crops rather than distorts. This is the standard fix for image distortion in fixed-size containers. Pair it with width: 100%; height: 100% on the img." }
          }
        ]
      },
      cardPhase: [
        {
          eyebrow: "CSS3 Foundations",
          title: "The Box Model",
          sub: "Every element is a box. Know this or spend hours debugging.",
          visual: `<span class="comment">/* ✅ The fix every project needs */</span>
<span class="kw">*</span>, <span class="kw">*::before</span>, <span class="kw">*::after</span> {
  <span class="prop">box-sizing</span>: <span class="val">border-box</span>;
}

<span class="comment">/* Now width includes padding + border */</span>
<span class="kw">.card</span> {
  <span class="prop">width</span>: <span class="num">300px</span>;      <span class="comment">/* actual rendered = 300px */</span>
  <span class="prop">padding</span>: <span class="num">20px</span>;
  <span class="prop">border</span>: <span class="num">2px</span> solid <span class="val">#ddd</span>;
  <span class="prop">margin</span>: <span class="num">16px</span>;      <span class="comment">/* space OUTSIDE the element */</span>
}`,
          explain: "Every HTML element is a rectangular box made of four layers: content, padding, border, margin — from inside to outside. By default, width only sets the content layer. Adding box-sizing: border-box makes width include padding and border, which is almost always what you want.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>Content</strong> — where text and child elements live. Width/height apply here by default." },
            { dot: "#7c5cfc", text: "<strong>Padding</strong> — space inside the border. Background colour fills it." },
            { dot: "#f5a623", text: "<strong>Border</strong> — the visible edge. Width, style, colour." },
            { dot: "#ff5f6d", text: "<strong>Margin</strong> — space outside the border. Transparent. Can collapse vertically." }
          ],
          remember: { icon: "🔑", text: "Always add <strong>box-sizing: border-box</strong> as your first CSS rule. It prevents hundreds of layout calculation bugs. Every CSS reset and framework includes it." }
        },
        {
          eyebrow: "CSS3 Foundations",
          title: "Selectors & Specificity",
          sub: "When two rules conflict, specificity decides the winner.",
          visual: `<span class="comment">/* Specificity: (IDs, Classes, Elements) */</span>

<span class="kw">p</span>                <span class="comment">/* (0, 0, 1) = 1  */</span>
<span class="kw">.intro</span>           <span class="comment">/* (0, 1, 0) = 10 */</span>
<span class="kw">#hero</span>            <span class="comment">/* (1, 0, 0) = 100 */</span>
<span class="kw">.card</span> <span class="kw">.title</span>    <span class="comment">/* (0, 2, 0) = 20 */</span>
<span class="kw">div</span> <span class="kw">p</span>            <span class="comment">/* (0, 0, 2) = 2  */</span>

<span class="comment">/* Higher number always wins */</span>
<span class="kw">.title</span> { <span class="prop">color</span>: <span class="val">red</span>; }   <span class="comment">/* 10 */</span>
<span class="kw">#hero .title</span> { <span class="prop">color</span>: <span class="val">blue</span>; } <span class="comment">/* 110 — wins */</span>`,
          explain: "Specificity is a weight system that determines which CSS rule wins when multiple rules target the same element. IDs are 100 points, classes are 10 points, elements are 1 point. Source order only matters when specificity is exactly equal.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>Element selectors</strong> (p, div, h1) — 1 point each. Easy to override." },
            { dot: "#7c5cfc", text: "<strong>Class selectors</strong> (.card, .btn) — 10 points. The workhorse of CSS." },
            { dot: "#f5a623", text: "<strong>ID selectors</strong> (#header) — 100 points. Avoid in stylesheets — hard to override." },
            { dot: "#ff5f6d", text: "<strong>!important</strong> — overrides all specificity. A last resort. Never use it unless debugging." }
          ],
          remember: { icon: "🎯", text: "Write CSS using classes almost exclusively. Keep specificity flat and predictable. IDs in CSS create specificity wars you'll spend hours losing." }
        },
        {
          eyebrow: "CSS3 Foundations",
          title: "Properties That Fix 90% of Bugs",
          sub: "The properties you'll use every single day.",
          visual: `<span class="kw">.image-card</span> {
  <span class="comment">/* Fix image distortion */</span>
  <span class="prop">object-fit</span>: <span class="val">cover</span>;

  <span class="comment">/* Prevent overflow from breaking layout */</span>
  <span class="prop">overflow</span>: <span class="val">hidden</span>;

  <span class="comment">/* Predictable sizing */</span>
  <span class="prop">box-sizing</span>: <span class="val">border-box</span>;
  <span class="prop">max-width</span>: <span class="num">100%</span>;

  <span class="comment">/* Remove browser defaults */</span>
  <span class="prop">margin</span>: <span class="num">0</span>;
  <span class="prop">padding</span>: <span class="num">0</span>;
}`,
          explain: "These five properties appear in almost every project. They prevent the most common CSS bugs: image distortion, overflow breaking parent layouts, elements wider than their containers, and browser default margins/paddings fighting your design.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>object-fit: cover</strong> — fills image container without distortion. Essential for any fixed-size image box." },
            { dot: "#7c5cfc", text: "<strong>overflow: hidden</strong> — contains children inside the parent. Also creates a block formatting context." },
            { dot: "#f5a623", text: "<strong>max-width: 100%</strong> — prevents images and elements from overflowing their parent on small screens." },
            { dot: "#4ade80", text: "<strong>margin: 0 / padding: 0</strong> — remove browser UA styles. Always include in your CSS reset." }
          ],
          remember: { icon: "🛠️", text: "When you open DevTools and can't figure out why something looks wrong, check these first: box model sizes, overflow, and which specificity is winning." }
        }
      ],
      simPhase: {
        brief: "The product card on the DesignCo site has three CSS bugs: the image is stretching, the card width is wider than expected, and an ID selector is overriding the correct class styles. Fix all three by typing the correct values.",
        hint: "Use object-fit for the image, box-sizing for the width issue, and replace the ID selector with a class.",
        type: "fix-it",
        lines: [
          { ln: 1, prefix: ".product-card {", fixed: true },
          { ln: 2, prefix: "  box-sizing: ", field: true, placeholder: "...", suffix: ";", correct: "border-box" },
          { ln: 3, prefix: "  width: 280px;", fixed: true },
          { ln: 4, prefix: "  padding: 16px;", fixed: true },
          { ln: 5, prefix: "}", fixed: true },
          { ln: 6, prefix: ".product-card img {", fixed: true },
          { ln: 7, prefix: "  object-fit: ", field: true, placeholder: "...", suffix: ";", correct: "cover" },
          { ln: 8, prefix: "  width: 100%; height: 200px;", fixed: true },
          { ln: 9, prefix: "}", fixed: true },
        ],
        targetHTML: `<div style="font-family:system-ui">
  <div style="background:#1e293b;border-radius:10px;overflow:hidden;width:100%;max-width:260px;margin:0 auto">
    <div style="height:130px;background:linear-gradient(135deg,#7c5cfc,#00d4aa);display:flex;align-items:center;justify-content:center;font-size:40px">🖼️</div>
    <div style="padding:14px">
      <div style="font-size:13px;font-weight:700;color:#e2e8f0;margin-bottom:4px">Product Name</div>
      <div style="font-size:11px;color:#94a3b8;margin-bottom:10px">Beautiful, fixed layout.</div>
      <div style="font-size:14px;font-weight:800;color:#00d4aa">₹2,499</div>
    </div>
  </div>
  <div style="text-align:center;margin-top:10px;font-size:11px;color:#64748b">Image fills correctly, width is 280px total</div>
</div>`,
        passCriteria: ["border-box", "cover"]
      }
    },

    {
      id: "git", icon: "🌿", name: "Git", type: "Version Control",
      desc: "Track changes, collaborate without chaos, and roll back mistakes. Non-negotiable for every developer.",
      aqPhase: {
        story: "It's week three. You and a colleague are both working on the same feature branch. Your senior just told you: 'Never commit directly to main. Always branch, commit clearly, then open a PR.' You've been committing directly to main all week.",
        questions: [
          {
            q: "What is the correct Git command to create a new branch called 'feature/login' AND immediately switch to it?",
            sub: "This is the most common daily Git command in a team environment.",
            options: ["git branch feature/login", "git checkout feature/login", "git checkout -b feature/login", "git switch --create feature/login"],
            correct: 2,
            ok: { title: "Correct — -b creates and switches in one step.", text: "git checkout -b feature/login creates the branch and switches to it simultaneously. Without -b, checkout just switches to an existing branch. The newer git switch -c feature/login does the same thing in modern Git. Both are acceptable.", xp: 50 },
            err: { title: "git checkout -b creates AND switches.", text: "git branch only creates the branch but leaves you on your current branch. git checkout without -b switches to an existing branch. You need git checkout -b feature/login (or git switch -c feature/login) to create and switch in one command." }
          },
          {
            q: "You made changes to 3 files but only want to commit 2 of them. What is the correct workflow?",
            sub: "This tests understanding of the staging area — Git's most misunderstood concept.",
            options: [
              "git commit -a -m 'message' (commits all changes)",
              "git add file1.html file2.css → git commit -m 'message'",
              "git push --selective",
              "git commit file1.html file2.css -m 'message'"
            ],
            correct: 1,
            ok: { title: "Correct — the staging area is the key.", text: "Git has three states: working directory (modified), staging area (staged), repository (committed). git add selectively moves files into the staging area. Only staged files are included in the next commit. This lets you create clean, focused commits.", xp: 50 },
            err: { title: "The staging area is the answer.", text: "git add stages specific files. Only staged changes are included in git commit. git commit -a skips staging and commits ALL modified tracked files — not what we want here. Learn to use git add --patch (-p) to stage even partial changes within a file." }
          },
          {
            q: "A junior dev just force-pushed to the shared main branch and lost 3 days of team work. Which Git command should have prevented this?",
            sub: "This is a real incident. The answer is branch protection + the right merge strategy.",
            options: ["git stash", "git revert HEAD~3", "git reflog", "git push --force-with-lease"],
            correct: 2,
            ok: { title: "git reflog — the recovery tool.", text: "git reflog tracks every movement of HEAD in your local repo — even force pushes. You can use it to find the commit hash before the force push and git reset --hard back to it. --force-with-lease prevents force pushing if someone else has pushed since you last fetched.", xp: 50 },
            err: { title: "git reflog is the recovery mechanism.", text: "git reflog is Git's safety net — it records every HEAD movement locally. Even after a force push, you can find the old commit hash in reflog and restore it. In a team, branch protection rules on GitHub/GitLab should prevent force pushes to main entirely." }
          }
        ]
      },
      cardPhase: [
        {
          eyebrow: "Git Fundamentals",
          title: "The Git Workflow",
          sub: "Every change follows this cycle — every single time.",
          visual: `<span class="comment"># 1. Check what's changed</span>
git status
git diff

<span class="comment"># 2. Stage only what you want</span>
git add index.html style.css
git add -p          <span class="comment"># stage partial changes</span>

<span class="comment"># 3. Commit with a clear message</span>
git commit -m <span class="str">"feat: add responsive navbar"</span>

<span class="comment"># 4. Push to remote</span>
git push origin feature/navbar

<span class="comment"># 5. Open a Pull Request → get review → merge</span>`,
          explain: "Every change you make as a developer follows this exact cycle. The three areas — working directory, staging area, repository — are Git's core model. Understanding this model makes every Git command make sense.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>git status</strong> — shows what's modified, staged, and untracked. Run this before every commit." },
            { dot: "#7c5cfc", text: "<strong>git add</strong> — moves changes to the staging area. Use -p to stage partial hunks within a file." },
            { dot: "#f5a623", text: "<strong>git commit -m</strong> — saves staged changes permanently. Write messages in present tense (what this commit does, not what you did)." },
            { dot: "#4ade80", text: "<strong>git push origin branch</strong> — sends commits to the remote repo. Always push to a branch, never directly to main in a team." }
          ],
          remember: { icon: "📝", text: "Good commit messages: 'feat: add login form validation'. Bad: 'fixed stuff'. Use the conventional commits format: type(scope): description. Your future self will thank you." }
        },
        {
          eyebrow: "Git Fundamentals",
          title: "Branching & Merging",
          sub: "Work in isolation. Merge with confidence.",
          visual: `<span class="comment"># Create and switch to a feature branch</span>
git checkout -b feature/login-page

<span class="comment"># Make commits on your branch</span>
git add . && git commit -m <span class="str">"feat: add login form"</span>
git add . && git commit -m <span class="str">"fix: validate email field"</span>

<span class="comment"># Keep your branch updated with main</span>
git fetch origin
git rebase origin/main

<span class="comment"># Merge to main via Pull Request</span>
<span class="comment"># (on GitHub/GitLab — never merge locally in teams)</span>`,
          explain: "Branches let multiple developers work on different features simultaneously without interfering. A branch is just a pointer to a commit. Creating one is instant and costs almost nothing in Git.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>git checkout -b name</strong> — create and switch to branch in one command." },
            { dot: "#7c5cfc", text: "<strong>Feature branches</strong> — one branch per feature or bug fix. Small, focused, short-lived." },
            { dot: "#f5a623", text: "<strong>git rebase origin/main</strong> — keeps your branch up to date. Prevents massive merge conflicts." },
            { dot: "#4ade80", text: "<strong>Pull Requests</strong> — the standard way to merge in teams. Gets code review before it touches main." }
          ],
          remember: { icon: "🌿", text: "Name branches descriptively: feature/user-auth, fix/navbar-overflow, chore/update-deps. The name should tell teammates what you're working on without them reading the code." }
        },
        {
          eyebrow: "Git Fundamentals",
          title: "Undoing Mistakes",
          sub: "Git makes mistakes recoverable — if you know how.",
          visual: `<span class="comment"># Undo last commit (keep changes staged)</span>
git reset --soft HEAD~1

<span class="comment"># Undo changes to a specific file</span>
git checkout -- index.html

<span class="comment"># See ALL HEAD movements (recovery tool)</span>
git reflog

<span class="comment"># Create a new commit that reverses a commit</span>
<span class="comment"># (safe for shared branches)</span>
git revert abc1234

<span class="comment"># Temporarily save unfinished work</span>
git stash
git stash pop        <span class="comment"># restore it later</span>`,
          explain: "Git almost never permanently deletes anything. Understanding the reset/revert/reflog toolkit means you can recover from almost any mistake — including accidental force pushes and deleted branches.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>git reset --soft HEAD~1</strong> — undo last commit, keep changes staged. Perfect for fixing a bad commit message." },
            { dot: "#7c5cfc", text: "<strong>git revert</strong> — creates a new commit that undoes changes. Safe on shared branches — doesn't rewrite history." },
            { dot: "#f5a623", text: "<strong>git reflog</strong> — logs every HEAD movement locally. Your final recovery tool when all else fails." },
            { dot: "#4ade80", text: "<strong>git stash</strong> — temporarily shelve changes. Useful when you need to switch branches mid-task." }
          ],
          remember: { icon: "🚨", text: "Never use git push --force on a shared branch. Use --force-with-lease instead — it checks that no one else has pushed first. Better yet, branch protection rules on GitHub prevent force pushes entirely." }
        }
      ],
      simPhase: {
        brief: "Your colleague says 'just push to main' and you need to stop them. Walk through the correct Git workflow: create a feature branch, stage specific files, and write a proper commit message. Type the correct commands.",
        hint: "Use git checkout -b to create a branch, git add to stage files, and git commit -m with a conventional commit message.",
        type: "fill-commands",
        lines: [
          { ln: 1, prefix: "$ git checkout ", field: true, placeholder: "-b feature/login-page", suffix: "", correct: "-b feature/login-page" },
          { ln: 2, prefix: "$ git add ", field: true, placeholder: "login.html login.css", suffix: "", correct: "login.html" },
          { ln: 3, prefix: '$ git commit -m "', field: true, placeholder: "feat: add login page", suffix: '"', correct: "feat:" },
          { ln: 4, prefix: "$ git push origin ", field: true, placeholder: "feature/login-page", suffix: "", correct: "feature/login-page" },
        ],
        targetHTML: `<div style="font-family:'Courier New',monospace;background:#0f172a;border-radius:10px;padding:16px;font-size:12px">
  <div style="color:#64748b;margin-bottom:8px"># Expected terminal output:</div>
  <div style="color:#4ade80">Switched to a new branch 'feature/login-page'</div>
  <div style="color:#94a3b8;margin-top:6px">$ git status</div>
  <div style="color:#4ade80">On branch feature/login-page</div>
  <div style="color:#94a3b8;margin-top:6px">$ git log --oneline</div>
  <div style="color:#a78bfa">a1b2c3d (HEAD) feat: add login page</div>
  <div style="color:#64748b">4e5f6g7 (origin/main) initial commit</div>
  <div style="color:#94a3b8;margin-top:6px">$ git push origin feature/login-page</div>
  <div style="color:#4ade80">Branch pushed successfully ✓</div>
</div>`,
        passCriteria: ["-b feature/login-page", "login.html", "feat:", "feature/login-page"]
      }
    },

    {
      id: "vscode", icon: "🔧", name: "VS Code", type: "Code Editor",
      desc: "Your primary tool. Learn its power features: multi-cursor, integrated terminal, extensions, and debugger.",
      aqPhase: {
        story: "You open a legacy project for the first time. 47 files, no formatting, inconsistent indentation, mixed tabs and spaces. Your senior says 'before you touch the code, set up your editor properly.' You have 10 minutes.",
        questions: [
          {
            q: "Which VS Code feature lets you edit the same word in multiple places simultaneously?",
            sub: "This is one of the biggest productivity multipliers in VS Code.",
            options: ["Find and Replace (Ctrl+H)", "Multi-cursor (Alt+Click or Ctrl+D)", "Live Share", "Zen Mode"],
            correct: 1,
            ok: { title: "Multi-cursor — a massive productivity boost.", text: "Ctrl+D selects the next occurrence of the current word and adds a cursor. Alt+Click adds a cursor anywhere. Ctrl+Shift+L selects all occurrences. Once you have multiple cursors, every keystroke applies to all of them simultaneously.", xp: 50 },
            err: { title: "Multi-cursor is the answer.", text: "Alt+Click adds a cursor wherever you click. Ctrl+D selects the next occurrence of your current selection and adds a cursor. This lets you rename a variable in 5 places at once without Find & Replace. It's one of the features that makes VS Code so productive." }
          },
          {
            q: "Which extension is MOST important for maintaining consistent code style across a team?",
            sub: "One extension prevents more team arguments than anything else.",
            options: ["Bracket Pair Colorizer", "Prettier — Code formatter", "Polacode", "GitLens"],
            correct: 1,
            ok: { title: "Prettier — the standard code formatter.", text: "Prettier enforces consistent formatting across the entire codebase automatically on save. It handles indentation, quote style, semicolons, line length, and more. With it configured and shared in .prettierrc, no one on the team debates formatting ever again.", xp: 50 },
            err: { title: "Prettier is the answer.", text: "Prettier is an opinionated code formatter that runs on save and enforces consistent style — indentation, quotes, semicolons, line length. Once the team shares a .prettierrc config file, all code looks identical regardless of who wrote it. This eliminates style debates entirely." }
          },
          {
            q: "What is the keyboard shortcut to open VS Code's Command Palette — the fastest way to access any feature?",
            sub: "This shortcut is to VS Code what Ctrl+F is to browsers.",
            options: ["Ctrl+P", "Ctrl+Shift+P", "Ctrl+Shift+E", "Ctrl+`"],
            correct: 1,
            ok: { title: "Ctrl+Shift+P — the Command Palette.", text: "The Command Palette lets you run any VS Code command by typing it. Format document, toggle word wrap, change theme, install extensions — everything is accessible here. Ctrl+P opens file search. Ctrl+` opens the integrated terminal.", xp: 50 },
            err: { title: "Ctrl+Shift+P opens the Command Palette.", text: "The Command Palette is the most powerful feature in VS Code. Type any command — 'Format Document', 'Git: Commit', 'Toggle Terminal' — and execute it instantly. Ctrl+P is file search. Ctrl+` (backtick) opens/closes the integrated terminal." }
          }
        ]
      },
      cardPhase: [
        {
          eyebrow: "VS Code Mastery",
          title: "Essential Shortcuts",
          sub: "The 10 shortcuts that will double your speed.",
          visual: `<span class="comment"># Navigation</span>
Ctrl+P          <span class="comment"># Open any file instantly</span>
Ctrl+Shift+P    <span class="comment"># Command Palette (run anything)</span>
Ctrl+\`          <span class="comment"># Toggle terminal</span>
Ctrl+B          <span class="comment"># Toggle sidebar</span>

<span class="comment"># Editing</span>
Ctrl+D          <span class="comment"># Select next occurrence</span>
Alt+Click       <span class="comment"># Add cursor</span>
Alt+↑/↓        <span class="comment"># Move line up/down</span>
Ctrl+/          <span class="comment"># Toggle comment</span>

<span class="comment"># Code</span>
Ctrl+Space      <span class="comment"># Trigger IntelliSense</span>
F2              <span class="comment"># Rename symbol (all usages)</span>
F12             <span class="comment"># Go to definition</span>`,
          explain: "VS Code is only as fast as your keyboard skills. These shortcuts eliminate the need to reach for the mouse. F2 renames a variable everywhere it's used — smarter and safer than Find & Replace which doesn't understand code context.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>Ctrl+P</strong> — fuzzy file finder. Type partial filename. Fastest way to navigate large projects." },
            { dot: "#7c5cfc", text: "<strong>Ctrl+D</strong> — multi-cursor on repeated text. Hold Ctrl+Shift+L to select ALL occurrences instantly." },
            { dot: "#f5a623", text: "<strong>F2</strong> — rename symbol across all files. Uses language server to find every usage." },
            { dot: "#4ade80", text: "<strong>Alt+↑/↓</strong> — move lines without cut/paste. One of the most-used shortcuts in daily coding." }
          ],
          remember: { icon: "⚡", text: "Every minute you spend learning shortcuts saves you hours over a career. Spend one week forcing yourself to use the keyboard instead of the mouse. It feels slow at first, then becomes faster than you thought possible." }
        },
        {
          eyebrow: "VS Code Mastery",
          title: "Essential Extensions",
          sub: "These 6 extensions every frontend dev needs installed.",
          visual: `<span class="comment"># Install from command line:</span>
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
code --install-extension eamodio.gitlens
code --install-extension ritwickdey.LiveServer
code --install-extension bradlc.vscode-tailwindcss
code --install-extension christian-kohler.path-intellisense

<span class="comment"># Or Ctrl+Shift+X → search → install</span>`,
          explain: "Extensions transform VS Code from a text editor into a full development environment. These six handle formatting, linting, Git visualization, live preview, framework support, and path completion.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>Prettier</strong> — auto-format on save. Eliminates all style debates. Configure via .prettierrc." },
            { dot: "#7c5cfc", text: "<strong>ESLint</strong> — catch JavaScript errors and code smells before running the code." },
            { dot: "#f5a623", text: "<strong>GitLens</strong> — see who wrote every line, when, and why. Inline blame, history, and diff views." },
            { dot: "#4ade80", text: "<strong>Live Server</strong> — instant browser preview with auto-refresh. Essential for HTML/CSS work." }
          ],
          remember: { icon: "⚙️", text: "Share extension recommendations via .vscode/extensions.json in your project. When teammates open the project, VS Code suggests all recommended extensions automatically." }
        },
        {
          eyebrow: "VS Code Mastery",
          title: "The Integrated Debugger",
          sub: "Stop using console.log. Use the debugger.",
          visual: `<span class="comment">// .vscode/launch.json — debug config</span>
{
  <span class="str">"version"</span>: <span class="str">"0.2.0"</span>,
  <span class="str">"configurations"</span>: [{
    <span class="str">"type"</span>: <span class="str">"chrome"</span>,
    <span class="str">"request"</span>: <span class="str">"launch"</span>,
    <span class="str">"name"</span>: <span class="str">"Debug in Chrome"</span>,
    <span class="str">"url"</span>: <span class="str">"http://localhost:3000"</span>
  }]
}

<span class="comment">// Set breakpoint: click gutter (left of line number)</span>
<span class="comment">// F5 to start debugging</span>
<span class="comment">// F10 to step over, F11 to step into</span>`,
          explain: "console.log is beginner debugging. The debugger is professional debugging. You can pause execution at any line, inspect every variable in scope, step through code line by line, and watch values change in real-time — without modifying your code.",
          keyPoints: [
            { dot: "#00d4aa", text: "<strong>Breakpoints</strong> — click the gutter left of a line number. Red dot appears. Execution pauses there." },
            { dot: "#7c5cfc", text: "<strong>F5</strong> — start debugging. F10 step over (run next line). F11 step into (enter function call)." },
            { dot: "#f5a623", text: "<strong>Watch panel</strong> — add any expression to monitor its value as code executes." },
            { dot: "#4ade80", text: "<strong>Call stack panel</strong> — see exactly how you got to the current line. Essential for async debugging." }
          ],
          remember: { icon: "🐛", text: "A senior developer who sees you add 20 console.logs to debug will suggest the debugger immediately. Learning it now separates you from developers who never progress past beginner debugging." }
        }
      ],
      simPhase: {
        brief: "Set up VS Code for the DesignCo project. Configure the settings.json to auto-format on save, set up Prettier as the default formatter, and configure the editor for the project. Type the correct JSON values.",
        hint: "formatOnSave should be true, defaultFormatter should point to Prettier's extension ID, and tabSize should be 2.",
        type: "fill-config",
        lines: [
          { ln: 1, prefix: "{", fixed: true },
          { ln: 2, prefix: '  "editor.formatOnSave": ', field: true, placeholder: "true", suffix: ",", correct: "true" },
          { ln: 3, prefix: '  "editor.defaultFormatter": "', field: true, placeholder: "esbenp.prettier-vscode", suffix: '",', correct: "esbenp.prettier-vscode" },
          { ln: 4, prefix: '  "editor.tabSize": ', field: true, placeholder: "2", suffix: ",", correct: "2" },
          { ln: 5, prefix: '  "editor.wordWrap": "', field: true, placeholder: "on", suffix: '"', correct: "on" },
          { ln: 6, prefix: "}", fixed: true },
        ],
        targetHTML: `<div style="font-family:system-ui;font-size:12px">
  <div style="background:#1e293b;border-radius:10px;padding:14px">
    <div style="color:#64748b;font-size:10px;margin-bottom:8px;font-family:monospace">VS Code Status Bar (bottom)</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <span style="background:#0ea5e9;color:#fff;padding:3px 8px;border-radius:4px;font-size:10px">✓ Prettier active</span>
      <span style="background:#10b981;color:#fff;padding:3px 8px;border-radius:4px;font-size:10px">✓ Format on Save: ON</span>
      <span style="background:#8b5cf6;color:#fff;padding:3px 8px;border-radius:4px;font-size:10px">✓ Tab size: 2</span>
    </div>
    <div style="margin-top:10px;color:#94a3b8;font-size:11px;line-height:1.6">All team members will now auto-format on save using the same Prettier config. No more style debates in code review.</div>
  </div>
</div>`,
        passCriteria: ["true", "esbenp.prettier-vscode", "2", "on"]
      }
    }
  ],

  concepts: ["Box Model", "Selectors & Specificity", "Inline vs Block", "Semantic HTML", "Git Workflow", "Commit Messages", "Branching Strategy", "VS Code Shortcuts", "Prettier & ESLint", "DevTools Basics"],

  tasks: [
    { id: "t-beg-1", text: "Build a personal portfolio page in pure HTML5 with semantic structure (no CSS frameworks)", xp: 80 },
    { id: "t-beg-2", text: "Recreate a provided UI mockup using HTML + CSS (box model mastery required)", xp: 100 },
    { id: "t-beg-3", text: "Fix 5 real HTML/CSS/Git bugs in the Debugger Challenge module", xp: 60 },
    { id: "t-beg-4", text: "Set up a VS Code workspace with Prettier, ESLint, and Live Server — screenshot proof required", xp: 40 },
  ]
};

const ROADMAPS = {
  frontend: {
    id: "frontend",
    icon: "💻",
    name: "Frontend Developer",
    shortName: "Frontend",
    tagline: "Build polished web interfaces people actually enjoy using.",
    desc: "HTML, CSS, Git, JavaScript, frameworks, accessibility, performance, and product-quality UI thinking.",
    levelsText: "4 levels · 14 technologies",
    pathStages: ["Junior Frontend Dev", "Mid-level Frontend Dev", "Senior Frontend Dev", "Tech Lead"],
    module: FRONTEND_BEGINNER,
    live: true
  },
  backend: {
    id: "backend",
    icon: "🗄️",
    name: "Backend Developer",
    shortName: "Backend",
    tagline: "Design APIs, business logic, databases, and scalable services.",
    desc: "Learn APIs, server architecture, authentication, databases, queues, caching, and production reliability.",
    levelsText: "4 levels · 12 technologies",
    pathStages: ["Junior Backend Dev", "API Engineer", "Senior Backend Dev", "System Architect"],
    module: {
      id: "beginner", label: "Beginner", color: "#38bdf8", emoji: "🧩",
      tagline: "Start with APIs, data, and application logic",
      technologies: [
        { id: "node", icon: "🟢", name: "Node.js", type: "Runtime", desc: "Build HTTP services and backend scripts." },
        { id: "express", icon: "🚏", name: "Express", type: "Framework", desc: "Create REST APIs and middleware pipelines." },
        { id: "sql", icon: "🧮", name: "SQL", type: "Database Language", desc: "Query and model relational data cleanly." },
        { id: "auth", icon: "🔐", name: "Authentication", type: "Security", desc: "Protect routes and manage user identity." }
      ],
      concepts: ["HTTP Methods", "Request Lifecycle", "CRUD Design", "Schema Modeling", "Validation", "JWT Basics", "Error Handling", "Pagination"],
      tasks: [
        { id: "be-1", text: "Build a CRUD API for tasks with validation and proper status codes", xp: 80 },
        { id: "be-2", text: "Model users and roles in a relational database schema", xp: 60 },
        { id: "be-3", text: "Add login, protected routes, and token refresh flow", xp: 100 }
      ]
    }
  },
  ai: {
    id: "ai",
    icon: "🤖",
    name: "AI Engineer",
    shortName: "AI",
    tagline: "Turn models into useful, reliable products and workflows.",
    desc: "Move from prompts to production systems with evaluation, retrieval, agents, deployment, and guardrails.",
    levelsText: "4 levels · 11 technologies",
    pathStages: ["Prompt Builder", "LLM App Engineer", "AI Systems Engineer", "AI Platform Lead"],
    module: {
      id: "beginner", label: "Beginner", color: "#7c5cfc", emoji: "🧠",
      tagline: "Foundations for practical AI product work",
      technologies: [
        { id: "prompting", icon: "💬", name: "Prompt Engineering", type: "Core Skill", desc: "Shape model behavior with clearer instructions and examples." },
        { id: "python", icon: "🐍", name: "Python", type: "Programming Language", desc: "Use scripts and libraries to build AI workflows." },
        { id: "rag", icon: "📚", name: "RAG Basics", type: "Knowledge Retrieval", desc: "Ground model responses with trusted context." },
        { id: "evals", icon: "📏", name: "Evaluations", type: "Quality", desc: "Measure output quality instead of guessing." }
      ],
      concepts: ["Tokens", "Context Windows", "Few-shot Prompting", "Embeddings", "Hallucination Risk", "Grounding", "Latency", "Safety"],
      tasks: [
        { id: "ai-1", text: "Design a prompt template and compare outputs across examples", xp: 70 },
        { id: "ai-2", text: "Create a small RAG prototype using structured source notes", xp: 100 },
        { id: "ai-3", text: "Build an evaluation checklist for response quality and safety", xp: 60 }
      ]
    }
  },
  devops: {
    id: "devops",
    icon: "⚙️",
    name: "DevOps Engineer",
    shortName: "DevOps",
    tagline: "Automate delivery, infrastructure, and operational confidence.",
    desc: "Own CI/CD, containers, cloud setup, observability, and release workflows that keep teams moving.",
    levelsText: "4 levels · 10 technologies",
    pathStages: ["Build Engineer", "Platform Engineer", "Senior DevOps Engineer", "SRE Lead"],
    module: {
      id: "beginner", label: "Beginner", color: "#f5a623", emoji: "🚀",
      tagline: "Learn delivery pipelines and infrastructure basics",
      technologies: [
        { id: "linux", icon: "🐧", name: "Linux", type: "Operating System", desc: "Work confidently in server environments." },
        { id: "docker", icon: "🐳", name: "Docker", type: "Containers", desc: "Package apps consistently for delivery." },
        { id: "ci", icon: "🔁", name: "CI/CD", type: "Automation", desc: "Automate testing, builds, and deployments." },
        { id: "cloud", icon: "☁️", name: "Cloud Basics", type: "Infrastructure", desc: "Understand compute, storage, and networking services." }
      ],
      concepts: ["Shell Commands", "Images vs Containers", "Pipelines", "Environment Variables", "Secrets", "Monitoring", "Rollbacks", "Infrastructure as Code"],
      tasks: [
        { id: "do-1", text: "Containerize a sample app and run it locally", xp: 80 },
        { id: "do-2", text: "Create a CI pipeline that runs tests on every push", xp: 100 },
        { id: "do-3", text: "Document a simple deployment and rollback checklist", xp: 50 }
      ]
    }
  },
  analyst: {
    id: "analyst",
    icon: "📊",
    name: "Business Analyst",
    shortName: "Business Analyst",
    tagline: "Translate goals, processes, and user pain into better decisions.",
    desc: "Map business processes, define requirements, analyze metrics, and communicate clearly across teams.",
    levelsText: "4 levels · 9 technologies",
    pathStages: ["Junior Analyst", "Product Analyst", "Senior Business Analyst", "Strategy Lead"],
    module: {
      id: "beginner", label: "Beginner", color: "#4ade80", emoji: "📘",
      tagline: "Build strong analysis and stakeholder fundamentals",
      technologies: [
        { id: "req", icon: "📝", name: "Requirements", type: "Core Skill", desc: "Capture and structure business needs clearly." },
        { id: "excel", icon: "📗", name: "Excel / Sheets", type: "Analysis Tool", desc: "Organize, filter, and analyze business data." },
        { id: "sql-ba", icon: "🧾", name: "SQL for Analysis", type: "Querying", desc: "Answer business questions directly from data." },
        { id: "viz", icon: "📈", name: "Dashboarding", type: "Communication", desc: "Turn numbers into decisions people can act on." }
      ],
      concepts: ["Stakeholders", "User Stories", "Acceptance Criteria", "Process Mapping", "KPIs", "Root Cause Analysis", "Prioritization", "Documentation"],
      tasks: [
        { id: "ba-1", text: "Write a requirement document for a simple internal tool", xp: 70 },
        { id: "ba-2", text: "Analyze a dataset and present 3 business insights", xp: 90 },
        { id: "ba-3", text: "Convert a stakeholder problem into user stories and acceptance criteria", xp: 80 }
      ]
    }
  }
};

const CONCEPT_DETAILS = {
  "Box Model": {
    summary: "The box model explains how every element takes up space on a page through content, padding, border, and margin.",
    explanation: "Whenever something looks too wide, too cramped, or misaligned, the box model is usually involved. The content area holds the text or image. Padding adds inner space, border wraps the element, and margin creates outer separation from nearby elements. Understanding which layer is creating space is the difference between guessing and fixing layout issues quickly.",
    points: [
      "Content is the actual text, image, or child content inside the element.",
      "Padding creates space inside the element, between the content and border.",
      "Border wraps the content and padding and contributes to visible size.",
      "Margin creates space outside the element and separates it from neighbors."
    ],
    example: "/* width grows with padding + border in content-box */\n.card {\n  width: 240px;\n  padding: 16px;\n  border: 2px solid #00d4aa;\n  margin: 12px;\n}"
  },
  "Selectors & Specificity": {
    summary: "Selectors decide what gets styled, and specificity decides which conflicting rule wins.",
    explanation: "A style conflict is not random. Browsers compare selector strength. Inline styles beat IDs, IDs beat classes, and classes beat element selectors. When developers do not understand specificity, they start piling on extra classes or !important, which makes styles brittle and hard to maintain.",
    points: [
      "Element selectors are the weakest common selector type.",
      "Classes, attributes, and pseudo-classes are stronger than element selectors.",
      "IDs are stronger than classes and should be used carefully for styling.",
      "Order matters when two selectors have the same specificity."
    ],
    example: "p { color: gray; }\n.card p { color: navy; }\n#hero p { color: coral; }\n/* the paragraph inside #hero becomes coral */"
  },
  "Inline vs Block": {
    summary: "Block elements take full available width by default, while inline elements only use as much width as their content needs.",
    explanation: "This distinction shapes layout behavior. Block elements stack vertically and respect width and height more naturally. Inline elements flow within text and are better for short pieces like links or emphasis. Many early CSS layout bugs come from treating an inline element like a block or vice versa.",
    points: [
      "Block elements usually start on a new line and stretch across the container.",
      "Inline elements sit inside text flow and do not naturally start on a new line.",
      "Width and height behave differently depending on display type.",
      "display can be changed when layout behavior needs to change."
    ],
    example: "span { background: #16243c; }\ndiv { background: #213250; }\n/* span stays in the text line, div starts a new row */"
  },
  "Semantic HTML": {
    summary: "Semantic HTML uses elements that describe meaning and structure, not just appearance.",
    explanation: "Semantic elements help browsers, search engines, and assistive technology understand the page. A screen reader can identify landmarks like navigation and main content when the markup is meaningful. This makes pages easier to navigate, easier to maintain, and stronger for SEO.",
    points: [
      "Use <nav> for major navigation links.",
      "Use <main> for the primary content area of the page.",
      "Use <article> for self-contained content that stands on its own.",
      "Use <section> for grouped thematic content with a heading."
    ],
    example: "<header>\n  <nav>...</nav>\n</header>\n<main>\n  <article>Blog post</article>\n</main>"
  },
  "Git Workflow": {
    summary: "A Git workflow is the repeatable path your team uses to create, review, and merge code safely.",
    explanation: "Good workflow keeps work isolated and traceable. Developers create a branch, make focused commits, open a pull request, respond to review, and then merge. This reduces accidental breakage, keeps history readable, and makes collaboration much smoother.",
    points: [
      "Create a branch before starting a new piece of work.",
      "Keep commits focused so each change has a clear purpose.",
      "Push regularly so work is backed up and visible to collaborators.",
      "Use pull requests to review and merge changes safely."
    ],
    example: "git checkout -b feature/navbar\n# make changes\ngit add .\ngit commit -m \"Add responsive navbar\"\ngit push origin feature/navbar"
  },
  "Commit Messages": {
    summary: "A good commit message explains what changed and gives future readers useful context.",
    explanation: "Commits become your project history. Vague messages like 'fix stuff' force everyone to reread code to understand the change. Strong commit messages make debugging, code review, and rollback much easier because they tell the story of the project clearly.",
    points: [
      "Start with a concise action-focused subject line.",
      "Describe the change, not the typing process used to get there.",
      "Keep unrelated changes in separate commits.",
      "Use the body when the why matters as much as the what."
    ],
    example: "Good: \"Fix login form validation for empty email\"\nWeak: \"changes\""
  },
  "Branching Strategy": {
    summary: "A branching strategy defines how teams organize parallel work without stepping on each other.",
    explanation: "Without a branching strategy, teams create merge chaos. With one, everyone knows where feature work happens, where releases come from, and how hotfixes are handled. Even a simple approach like main plus short-lived feature branches creates order and reduces integration problems.",
    points: [
      "Protect the main branch so only reviewed code lands there.",
      "Use short-lived feature branches for new work.",
      "Rebase or merge regularly to reduce long-lived drift.",
      "Document how releases and hotfixes should happen."
    ],
    example: "main -> stable production code\nfeature/* -> active work\nrelease/* -> optional staging or release prep"
  },
  "VS Code Shortcuts": {
    summary: "Keyboard shortcuts in VS Code reduce friction and keep your focus on solving problems.",
    explanation: "The editor becomes much more powerful when navigation, file search, formatting, and commands happen without reaching for menus. This is not just about speed. It reduces context switching and helps developers stay mentally inside the code.",
    points: [
      "Use quick open to jump to files fast.",
      "Use the command palette to access almost any action instantly.",
      "Use format document to keep code style clean.",
      "Use terminal and editor shortcuts to avoid breaking flow."
    ],
    example: "Ctrl+P -> open file quickly\nCtrl+Shift+P -> command palette\nShift+Alt+F -> format document"
  },
  "Prettier & ESLint": {
    summary: "Prettier handles code formatting while ESLint catches code-quality and consistency issues.",
    explanation: "These tools solve different but complementary problems. Prettier makes code look consistent automatically. ESLint flags patterns that are risky, inconsistent, or against team rules. Together they reduce noisy reviews and keep developers focused on logic instead of style arguments.",
    points: [
      "Prettier formats code automatically using shared rules.",
      "ESLint checks for mistakes and maintainability issues.",
      "Using both together creates cleaner pull requests.",
      "Editor integration makes feedback immediate while coding."
    ],
    example: "\"editor.formatOnSave\": true\n\"editor.defaultFormatter\": \"esbenp.prettier-vscode\""
  },
  "DevTools Basics": {
    summary: "Browser DevTools help you inspect, debug, and understand what the browser is actually rendering.",
    explanation: "DevTools give direct visibility into HTML, CSS, network activity, console errors, and layout behavior. Instead of guessing why something broke, you can inspect the live page, see computed styles, test fixes, and confirm whether a problem is in markup, styling, or behavior.",
    points: [
      "Inspect elements to see live DOM structure and styles.",
      "Use the computed panel to understand final applied values.",
      "Watch the console for errors and warnings.",
      "Use the network tab to understand loading behavior and failures."
    ],
    example: "Inspect -> hover layout boxes -> view margin / border / padding\nConsole -> see JavaScript errors\nNetwork -> verify assets and API calls"
  }
};

/* ════════════════════════════════════════════════════
   STATE
════════════════════════════════════════════════════ */
let STATE = {
  xp: 320,
  currentRole: null,
  selectedConcept: null,
  loggedInUser: null,
  completedTechs: [],      // e.g. ['html', 'css']
  completedTasks: [],
  completedConcepts: [],
  currentTech: null,
  currentPhase: null,      // 'aq' | 'card' | 'sim' | 'complete'
  aq: { qIndex: 0, answered: false, score: 0, gaps: [] },
  card: { index: 0 },
  sim: { fields: {}, checked: false, passed: false }
};

function getCurrentRoadmap() {
  return STATE.currentRole ? ROADMAPS[STATE.currentRole] : null;
}

function getCurrentModule() {
  const roadmap = getCurrentRoadmap();
  return roadmap ? roadmap.module : null;
}

function renderLanding() {
  document.getElementById('landingRoot').innerHTML = `
    <section class="landing-hero">
      <div class="landing-panel">
        <div class="landing-kicker">Choose Your Career Roadmap</div>
        <div class="landing-title">Learn Compete and become the person you wish.</div>
        <div class="landing-copy">Pick a path and jump into a role-focused roadmap. Frontend keeps the full interactive module, and the other tracks now have their own beginner roadmap overview so learners can navigate the platform again.</div>
        <div class="landing-highlights">
          <div class="landing-chip">Structured beginner modules</div>
          <div class="landing-chip">Role-specific technologies</div>
          <div class="landing-chip">Tasks, concepts, and progression</div>
        </div>
        <div class="landing-actions">
          <button class="career-btn" onclick="openLogin()">Login to Continue</button>
          <button class="landing-login-btn" onclick="openLogin()">Open Login Page</button>
        </div>
      </div>
      <div class="landing-side-stat">
        <div class="landing-stat">
          <div class="landing-stat-v" style="color:var(--teal)">5</div>
          <div class="landing-stat-l">Career roadmaps available from the home screen.</div>
        </div>
        <div class="landing-stat">
          <div class="landing-stat-v" style="color:var(--gold)">1</div>
          <div class="landing-stat-l">Fully interactive roadmap flow live right now: Frontend Developer.</div>
        </div>
      </div>
    </section>
    <section class="career-grid">
      ${Object.values(ROADMAPS).map(role => `
        <article class="career-card">
          <div class="career-top">
            <div class="career-icon">${role.icon}</div>
            <div class="career-status ${role.live ? 'live' : ''}">${role.live ? 'Interactive' : 'Roadmap'}</div>
          </div>
          <div class="career-name">${role.name}</div>
          <div class="career-sub">${role.tagline}</div>
          <div class="career-meta">
            <span>${role.levelsText}</span>
            <span>${role.module.technologies.length} starter topics</span>
          </div>
          <div class="career-desc">${role.desc}</div>
          <button class="career-btn" onclick="openRoadmap('${role.id}')">Open ${role.shortName} Roadmap</button>
        </article>
      `).join('')}
    </section>`;
}

function renderLogin() {
  document.getElementById('loginRoot').innerHTML = `
    <div class="login-shell">
      <section class="login-panel">
        <button class="roadmap-home" onclick="backToLanding()">← Back to Landing</button>
        <div class="login-kicker">MissionDP Access</div>
        <div class="login-title">Login and continue your learning journey.</div>
        <div class="login-copy">Use this page from the home screen to sign in before entering a roadmap. This keeps the landing page complete with both discovery and access in one place.</div>
        <div class="login-list">
          <div class="login-list-item">Track progress across roadmap modules</div>
          <div class="login-list-item">Return to concepts, tasks, and AQ simulations</div>
          <div class="login-list-item">Continue from the home page without losing navigation</div>
        </div>
      </section>
      <section class="login-panel">
        <div class="login-kicker">Sign In</div>
        <form class="login-form" onsubmit="submitLogin(event)">
          <div class="login-error" id="loginError">Please enter both email and password.</div>
          <label class="login-label">
            Email
            <input class="login-input" id="loginEmail" type="email" placeholder="student@missiondp.com">
          </label>
          <label class="login-label">
            Password
            <input class="login-input" id="loginPassword" type="password" placeholder="Enter your password">
          </label>
          <button class="login-submit" type="submit">Login</button>
          <div class="login-note">Demo flow: enter any email and password to continue. After login you will return to the home page.</div>
        </form>
      </section>
    </div>`;
}

function showScreen(id) {
  ['screenLanding','screenLogin','screenRoadmap','screenTechFlow'].forEach(screenId => {
    document.getElementById(screenId).classList.toggle('active', screenId === id);
  });
}

function updateTopbar() {
  const roadmap = getCurrentRoadmap();
  const topbarCenter = document.getElementById('topbarCenter');

  if (document.getElementById('screenLogin').classList.contains('active')) {
    topbarCenter.innerHTML = `
      <span>MissionDP</span>
      <span class="breadcrumb-sep">›</span>
      <span class="breadcrumb-active">Login</span>`;
    return;
  }

  if (!roadmap) {
    topbarCenter.innerHTML = `
      <span>${STATE.loggedInUser || 'Career Roadmaps'}</span>
      <span class="breadcrumb-sep">›</span>
      <span class="breadcrumb-active">Landing Page</span>`;
    return;
  }

  if (STATE.currentTech) {
    topbarCenter.innerHTML = `
      <span>${roadmap.shortName}</span>
      <span class="breadcrumb-sep">›</span>
      <span>Beginner</span>
      <span class="breadcrumb-sep">›</span>
      <span class="breadcrumb-active">${STATE.currentTech.name}</span>`;
    return;
  }

  topbarCenter.innerHTML = `
    <span>${roadmap.name}</span>
    <span class="breadcrumb-sep">›</span>
    <span class="breadcrumb-active">Beginner</span>`;
}

function openRoadmap(roleId) {
  STATE.currentRole = roleId;
  STATE.currentTech = null;
  STATE.currentPhase = null;
  document.getElementById('progressStrip').style.display = 'none';
  showScreen('screenRoadmap');
  updateTopbar();
  renderRoadmap();
}

function openLogin() {
  STATE.currentRole = null;
  STATE.currentTech = null;
  STATE.currentPhase = null;
  document.getElementById('progressStrip').style.display = 'none';
  showScreen('screenLogin');
  renderLogin();
  updateTopbar();
}

function backToLanding() {
  STATE.currentRole = null;
  STATE.currentTech = null;
  STATE.currentPhase = null;
  document.getElementById('progressStrip').style.display = 'none';
  showScreen('screenLanding');
  updateTopbar();
  renderLanding();
}

function submitLogin(event) {
  event.preventDefault();
  const email = document.getElementById('loginEmail')?.value.trim();
  const password = document.getElementById('loginPassword')?.value.trim();
  const error = document.getElementById('loginError');

  if (!email || !password) {
    error.classList.add('show');
    return;
  }

  error.classList.remove('show');
  STATE.loggedInUser = email;
  backToLanding();
  toast('Login Successful', `Welcome back, ${email}`);
}

/* ════════════════════════════════════════════════════
   ROADMAP RENDER
════════════════════════════════════════════════════ */
function renderRoadmap() {
  if (!getCurrentRoadmap()) return;
  renderSidebar();
  renderMain();
}

function renderSidebar() {
  const roadmap = getCurrentRoadmap();
  const module = getCurrentModule();
  const done = STATE.completedTechs.length;
  const total = module.technologies.length;
  const pct = Math.round((done / total) * 100);
  const nextTech = module.technologies.find(t => !STATE.completedTechs.includes(t.id));

  document.getElementById('sidebar').innerHTML = `
    <button class="roadmap-home" onclick="backToLanding()">← Back to Landing</button>
    <div class="sb-role">
      <div class="sb-role-icon">💻</div>
      <div>
        <div class="sb-role-name">${roadmap.name}</div>
        <div class="sb-role-sub">${roadmap.levelsText}</div>
      </div>
    </div>

    <div class="sb-section-label">Overall Progress</div>
    <div class="sb-overall">
      <div class="sb-overall-row"><span>Beginner Level</span><span>${pct}%</span></div>
      <div class="prog-bar"><div class="prog-fill" style="width:${pct}%;background:var(--teal)"></div></div>
    </div>

    <div class="sb-section-label">Career Path</div>
    ${roadmap.pathStages.map((s,i) => `
      <div class="level-nav-item ${i === 0 ? 'lni-active' : 'lni-locked'}">
        <div class="lni-dot" style="background:${i===0?'var(--teal)':'var(--dim)'}"></div>
        <div class="lni-name" style="font-size:12px">${s}</div>
        ${i===0?'<div class="lni-status" style="color:var(--teal)">▶ Now</div>':''}
      </div>`).join('')}

    <div class="sb-section-label" style="margin-top:16px">Levels</div>
    ${[{id:'beginner',label:'Beginner 🌱',color:'var(--teal)',pct,done:pct===100},
       {id:'intermediate',label:'Intermediate ⚡',color:'var(--purple)',pct:0,locked:true},
       {id:'advanced',label:'Advanced 🔥',color:'var(--gold)',pct:0,locked:true},
       {id:'expert',label:'Expert 🏆',color:'var(--coral)',pct:0,locked:true}
      ].map(lv => `
      <div class="level-nav-item ${lv.id==='beginner'?'lni-active':''} ${lv.locked?'lni-locked':''}">
        <div class="lni-dot" style="background:${lv.locked?'var(--dim)':lv.color}"></div>
        <div class="lni-name">${lv.label}</div>
        <div class="lni-status" style="color:${lv.locked?'var(--dim)':lv.color}">${lv.locked?'🔒':lv.done?'✓':lv.pct+'%'}</div>
      </div>`).join('')}

    ${nextTech ? `
    <div class="next-rec">
      <div class="nr-label">▶ Next Recommended</div>
      <div class="nr-name">${nextTech.icon} ${nextTech.name}</div>
      <div class="nr-hint">${nextTech.desc.substring(0,70)}…</div>
    </div>` : `
    <div class="next-rec" style="border-color:rgba(245,166,35,.25);background:rgba(245,166,35,.06)">
      <div class="nr-label" style="color:var(--gold)">🏆 Beginner Complete!</div>
      <div class="nr-name">Intermediate unlocked</div>
      <div class="nr-hint">Flexbox, CSS Grid, and JavaScript await.</div>
    </div>`}
  `;
}

function renderMain() {
  const roadmap = getCurrentRoadmap();
  const level = getCurrentModule();
  const doneTasks = level.tasks.filter(t => STATE.completedTasks.includes(t.id)).length;
  const doneConcepts = level.concepts.filter(c => STATE.completedConcepts.includes(c)).length;
  const levelPct = Math.round((STATE.completedTechs.length / level.technologies.length) * 100);
  const allTasksDone = level.tasks.every(t => STATE.completedTasks.includes(t.id));
  const levelDone = allTasksDone && STATE.completedTechs.length === level.technologies.length;
  const hasInteractiveTechFlow = roadmap.id === 'frontend';

  document.getElementById('rmMain').innerHTML = `
    <button class="roadmap-home" onclick="backToLanding()">← Back to Landing</button>
    <div class="rm-hero">
      <h2>${level.emoji} Beginner Module — ${roadmap.name}</h2>
      <p>${roadmap.live ? `Master the four foundations of ${roadmap.shortName.toLowerCase()} development with the full interactive flow.` : `${roadmap.desc} This beginner roadmap gives learners a clear starting structure while the deeper interactive modules are prepared.`}</p>
      <div class="rm-stats">
        <div class="rm-stat"><div class="rm-stat-v" style="color:var(--teal)">${levelPct}%</div><div class="rm-stat-l">Complete</div></div>
        <div class="rm-stat"><div class="rm-stat-v" style="color:var(--purple2)">${STATE.completedTechs.length}/${level.technologies.length}</div><div class="rm-stat-l">Technologies</div></div>
        <div class="rm-stat"><div class="rm-stat-v" style="color:var(--gold)">${doneTasks}/${level.tasks.length}</div><div class="rm-stat-l">Tasks Done</div></div>
        <div class="rm-stat"><div class="rm-stat-v" style="color:var(--green)">${doneConcepts}/${level.concepts.length}</div><div class="rm-stat-l">Concepts</div></div>
      </div>
    </div>

    <div class="level-section">
      <div class="level-hdr expanded" onclick="toggleLevelBody()">
        <div class="lhdr-num" style="background:rgba(0,212,170,.15);color:var(--teal);border:1px solid rgba(0,212,170,.3)">1</div>
        <div class="lhdr-badge" style="background:rgba(0,212,170,.12);color:var(--teal)">🌱 Beginner</div>
        <div class="lhdr-info">
          <div class="lhdr-title">The foundation everything is built on</div>
          <div class="lhdr-sub">${level.technologies.length} technologies · ${level.concepts.length} concepts · ${level.tasks.length} tasks</div>
        </div>
        <div class="lhdr-right">
          <div class="lhdr-prog">
            <div class="lhdr-progbar"><div class="lhdr-progfill" style="width:${levelPct}%;background:var(--teal)"></div></div>
            <div class="lhdr-pct">${levelPct}%</div>
          </div>
          ${levelDone ? '<span class="done-badge">✓ Done</span>' : ''}
          <span class="lhdr-chevron" id="mainChevron">▾</span>
        </div>
      </div>
      <div class="level-body open" id="mainLevelBody">
        <div class="level-body-inner">

          <!-- TECHNOLOGIES -->
          <div class="cat-sec">
            <div class="cat-label">${hasInteractiveTechFlow ? 'Technologies & Tools — click any to begin the full learning flow' : 'Technologies & Tools — explore the roadmap topics for this path'}</div>
            <div class="tech-grid">
              ${level.technologies.map((tech, i) => {
                const done = STATE.completedTechs.includes(tech.id);
                const isNext = !done && STATE.completedTechs.length === i;
                const locked = !done && !isNext && false; // all unlocked in beginner
                const techPct = done ? 100 : 0;
                return `
                <div class="tech-card ${done ? 'tc-done' : isNext ? 'tc-next' : ''}"
                  onclick="${hasInteractiveTechFlow ? `startTechFlow('${tech.id}')` : `previewRoadmapTopic('${tech.name}')`}">
                  ${isNext ? '<div class="tc-next-tag">NEXT ▶</div>' : ''}
                  <div class="tc-status" style="background:${done?'rgba(74,222,128,.2)':'rgba(255,255,255,.05)'}">
                    ${done ? '✓' : isNext ? '▶' : ''}
                  </div>
                  <div class="tc-icon">${tech.icon}</div>
                  <div class="tc-name">${tech.name}</div>
                  <div class="tc-type">${tech.type}</div>
                  <div class="tc-prog-mini"><div class="tc-prog-fill" style="width:${techPct}%"></div></div>
                </div>`;
              }).join('')}
            </div>
          </div>

          <!-- CONCEPTS -->
          <div class="cat-sec">
            <div class="cat-label">Concepts to master — click any concept to open the full learning card</div>
            <div class="concept-row">
              ${level.concepts.map(c => {
                const done = STATE.completedConcepts.includes(c);
                return `<div class="cpill ${done?'done':''}" onclick="openConceptCard('${c}')">
                  <div class="cp-dot"></div>${c}
                </div>`;
              }).join('')}
            </div>
            ${STATE.selectedConcept && level.concepts.includes(STATE.selectedConcept) ? renderConceptCard(STATE.selectedConcept) : ''}
          </div>

          <!-- TASKS -->
          <div class="cat-sec">
            <div class="cat-label">Real-world tasks — complete these to unlock Intermediate</div>
            <div class="task-list">
              ${level.tasks.map(t => {
                const done = STATE.completedTasks.includes(t.id);
                return `<div class="task-row ${done?'done':''}" onclick="toggleTask('${t.id}')">
                  <div class="task-check">${done?'✓':''}</div>
                  <div class="task-text">${t.text}</div>
                  <div class="task-xp">+${t.xp} XP</div>
                </div>`;
              }).join('')}
            </div>
          </div>

          <!-- CTA -->
          <button class="level-cta ${levelDone?'lcta-done':allTasksDone&&STATE.completedTechs.length===level.technologies.length?'lcta-ready':'lcta-locked'}"
            onclick="${levelDone||allTasksDone?'completeBeginner()':''}">
            ${levelDone ? '✓ Beginner Complete — Intermediate Unlocked!' :
              allTasksDone && STATE.completedTechs.length===level.technologies.length ?
              '🎯 Mark Complete & Unlock Intermediate' :
              `🔒 Complete all technologies and tasks to unlock Intermediate (${STATE.completedTechs.length}/${level.technologies.length} done)`}
          </button>

        </div>
      </div>
    </div>`;
}

function toggleLevelBody() {
  const body = document.getElementById('mainLevelBody');
  const chev = document.getElementById('mainChevron');
  body.classList.toggle('open');
  chev.style.transform = body.classList.contains('open') ? 'rotate(180deg)' : '';
}

/* ════════════════════════════════════════════════════
   TECH FLOW
════════════════════════════════════════════════════ */
function getConceptDetails(conceptName) {
  return CONCEPT_DETAILS[conceptName] || {
    summary: `${conceptName} is a core topic in this roadmap.`,
    explanation: `This concept supports the skills in the selected learning path. Use it to understand the purpose, the moving parts, and how it shows up in real work.`,
    points: [
      `Understand what ${conceptName} means in practical terms.`,
      `Recognize where ${conceptName} appears in day-to-day work.`,
      `Use ${conceptName} to make better implementation decisions.`,
      `Review examples until you can explain the concept clearly yourself.`
    ],
    example: `${conceptName}\n- definition\n- practical usage\n- common mistakes\n- best practices`
  };
}

function renderConceptCard(conceptName) {
  const details = getConceptDetails(conceptName);
  const done = STATE.completedConcepts.includes(conceptName);

  return `
    <div class="concept-card">
      <div class="concept-card-head">
        <div>
          <div class="concept-card-kicker">Concept Deep Dive</div>
          <div class="concept-card-title">${conceptName}</div>
          <div class="concept-card-sub">${details.summary}</div>
        </div>
      </div>
      <div class="concept-card-body">
        <div class="concept-card-section">
          <div class="concept-card-label">Explanation</div>
          <div class="concept-card-text">${details.explanation}</div>
          <div class="concept-example">${details.example}</div>
        </div>
        <div class="concept-card-section">
          <div class="concept-card-label">What You Should Understand</div>
          <div class="concept-points">
            ${details.points.map(point => `
              <div class="concept-point">
                <div class="concept-point-dot"></div>
                <div>${point}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      <div class="concept-card-actions">
        <button class="concept-btn concept-btn-primary" onclick="toggleConcept('${conceptName}')">
          ${done ? 'Marked as Understood' : 'Mark as Understood'}
        </button>
        <button class="concept-btn concept-btn-secondary" onclick="closeConceptCard()">Close</button>
      </div>
    </div>`;
}

function openConceptCard(conceptName) {
  STATE.selectedConcept = conceptName;
  renderMain();
}

function closeConceptCard() {
  STATE.selectedConcept = null;
  renderMain();
}

function startTechFlow(techId) {
  const module = getCurrentModule();
  const tech = module.technologies.find(t => t.id === techId);
  STATE.currentTech = tech;
  STATE.currentPhase = 'aq';
  STATE.aq = { qIndex: 0, answered: false, score: 0, gaps: [] };
  STATE.sim = { fields: {}, checked: false, passed: false };

  showScreen('screenTechFlow');
  document.getElementById('progressStrip').style.display = 'flex';
  document.getElementById('psTechName').textContent = `${tech.icon} ${tech.name}`;
  updateTopbar();
  updateProgressStrip('aq');
  renderAQ();
}

function backToRoadmap() {
  showScreen('screenRoadmap');
  document.getElementById('progressStrip').style.display = 'none';
  STATE.currentTech = null;
  updateTopbar();
  renderRoadmap();
}

function updateProgressStrip(phase) {
  ['aq','sim'].forEach(p => {
    const el = document.getElementById('ps-'+p);
    if (!el) return;
    el.className = 'ps-step';
    if (p === phase) el.classList.add('active');
    else if (['aq','sim'].indexOf(p) < ['aq','sim'].indexOf(phase)) el.classList.add('done');
  });
}

function goToPhase(phase) {
  STATE.currentPhase = phase;
  updateProgressStrip(phase);
  if (phase === 'aq') renderAQ();
  else if (phase === 'sim') renderSim();
  else if (phase === 'complete') renderTechComplete();
}

/* ════════════════════════════════════════════════════
   AQ PHASE
════════════════════════════════════════════════════ */
function renderAQ() {
  const tech = STATE.currentTech;
  const aq = tech.aqPhase;
  const { qIndex, answered, score } = STATE.aq;
  const q = aq.questions[qIndex];

  if (qIndex >= aq.questions.length) { renderAQResults(); return; }

  document.getElementById('techFlowInner').innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:24px;">
      <div style="font-size:38px">${tech.icon}</div>
      <div>
        <div style="font-family:var(--fh);font-size:22px;font-weight:800">${tech.name}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:2px">${tech.desc}</div>
        <div style="display:inline-flex;align-items:center;gap:5px;background:rgba(124,92,252,.1);border:1px solid rgba(124,92,252,.2);color:var(--purple2);padding:3px 10px;border-radius:6px;font-size:10px;font-weight:600;margin-top:5px">
          Phase 1 of 2 · Assessment Questions
        </div>
      </div>
    </div>

    <div class="aq-phase">
      <div class="aq-story">
        <div class="aq-story-label">📖 Context</div>
        <div class="aq-story-text">${aq.story}</div>
      </div>

      <div class="aq-counter">
        <div class="aq-counter-text">Question ${qIndex+1} of ${aq.questions.length}</div>
        <div class="aq-score">Score: ${score}/${qIndex} ${qIndex>0?'correct':''}</div>
      </div>

      <div class="aq-q-card">
        <div class="aq-q-text">${q.q}</div>
        <div class="aq-q-sub">${q.sub}</div>
        ${q.preview ? `
          <div class="aq-preview">
            <div class="aq-preview-card">
              <div class="aq-preview-head">${q.preview.leftTitle}</div>
              <div class="aq-preview-body">${q.preview.leftHTML}</div>
            </div>
            <div class="aq-preview-card">
              <div class="aq-preview-head">${q.preview.rightTitle}</div>
              <div class="aq-preview-body">${q.preview.rightHTML}</div>
            </div>
          </div>` : ''}
        ${q.code ? `<div class="aq-code">${q.code.replace(/\n/g,'<br>')}</div>` : ''}
        <div class="aq-options" id="aqOptions">
          ${q.options.map((opt,i)=>`
            <button class="aq-opt" id="aqOpt${i}" onclick="selectAQOpt(${i})">
              <div class="aq-key">${['A','B','C','D'][i]}</div>
              <div class="aq-opt-text">${escHtml(opt)}</div>
            </button>`).join('')}
        </div>
        <div class="aq-feedback" id="aqFeedback"></div>
        <div class="aq-submit-row">
          <button class="btn-ghost" id="aqSkipBtn" onclick="skipAQ()">Skip</button>
          <button class="btn-primary" id="aqSubmitBtn" onclick="submitAQ()" disabled>Check Answer →</button>
        </div>
      </div>
    </div>`;
}

let selectedAQOpt = null;
function selectAQOpt(i) {
  if (STATE.aq.answered) return;
  selectedAQOpt = i;
  document.querySelectorAll('.aq-opt').forEach((b,j) => {
    b.classList.toggle('selected', i===j);
  });
  document.getElementById('aqSubmitBtn').disabled = false;
}

function submitAQ() {
  if (selectedAQOpt === null) return;
  STATE.aq.answered = true;
  const q = STATE.currentTech.aqPhase.questions[STATE.aq.qIndex];
  const correct = selectedAQOpt === q.correct;
  const fb = document.getElementById('aqFeedback');

  document.querySelectorAll('.aq-opt').forEach((b,j) => {
    b.classList.remove('selected');
    if (j === q.correct) b.classList.add('correct');
    else if (j === selectedAQOpt && !correct) b.classList.add('wrong');
  });

  fb.className = `aq-feedback show ${correct?'fb-ok':'fb-err'}`;
  const data = correct ? q.ok : q.err;
  fb.innerHTML = `
    <h4>${correct?'✅':'❌'} ${data.title}</h4>
    <p>${data.text}</p>
    ${correct ? `<div class="aq-xp-gain">+${data.xp} XP</div>` : ''}
    <div style="margin-top:14px">
      <button class="btn-primary" onclick="nextAQ(${correct})">
        ${STATE.aq.qIndex+1 < STATE.currentTech.aqPhase.questions.length ? 'Next Question →' : 'See Results →'}
      </button>
    </div>`;

  if (correct) {
    STATE.aq.score++;
    STATE.xp += data.xp;
    updateXP();
  } else {
    STATE.aq.gaps.push(q.q.substring(0,50)+'…');
  }
  document.getElementById('aqSubmitBtn').style.display = 'none';
  document.getElementById('aqSkipBtn').style.display = 'none';
  selectedAQOpt = null;
}

function skipAQ() {
  nextAQ(false);
}

function nextAQ(wasCorrect) {
  STATE.aq.qIndex++;
  STATE.aq.answered = false;
  selectedAQOpt = null;
  renderAQ();
}

function renderAQResults() {
  const { score, gaps } = STATE.aq;
  const total = STATE.currentTech.aqPhase.questions.length;
  const pct = Math.round((score/total)*100);
  const icon = pct === 100 ? '🌟' : pct >= 66 ? '✅' : '📚';
  const msg = pct === 100
    ? "Perfect score! You already know this well. Cards will reinforce and deepen."
    : pct >= 66
    ? "Good foundation. The cards will fill specific gaps — pay attention to the highlighted sections."
    : "Several gaps identified. The cards are designed to address exactly these. Take your time with each one.";

  document.getElementById('techFlowInner').innerHTML = `
    <div class="aq-results">
      <div class="aq-results-icon">${icon}</div>
      <h3>AQ Complete — ${pct}%</h3>
      <p>${msg}</p>
      <div class="aq-score-row">
        <div class="aq-score-box"><div class="aq-score-val" style="color:var(--green)">${score}/${total}</div><div class="aq-score-lbl">Correct</div></div>
        <div class="aq-score-box"><div class="aq-score-val" style="color:var(--gold)">${STATE.xp} XP</div><div class="aq-score-lbl">Total XP</div></div>
        <div class="aq-score-box"><div class="aq-score-val" style="color:var(--purple2)">${total-score}</div><div class="aq-score-lbl">Gaps Found</div></div>
      </div>
      ${gaps.length ? `
      <div class="aq-gap-list">
        <div class="aq-gap-label">Concepts the cards will address:</div>
        ${gaps.map(g=>`<div class="aq-gap-item"><div class="aq-gap-dot"></div>${g}</div>`).join('')}
      </div>` : ''}
      <button class="btn-primary" style="width:100%;padding:13px" onclick="goToPhase('sim')">
        Continue to Simulation →
      </button>
    </div>`;
}

/* ════════════════════════════════════════════════════
   CARD PHASE
════════════════════════════════════════════════════ */

/* ════════════════════════════════════════════════════
   SIMULATION PHASE
════════════════════════════════════════════════════ */
function renderSim() {
  updateProgressStrip('sim');
  const sim = STATE.currentTech.simPhase;

  const linesHTML = sim.lines.map(line => {
    if (line.fixed) {
      return `<div class="editor-line">
        <div class="editor-ln">${line.ln}</div>
        <div class="editor-code" style="color:${line.prefix.includes('//') || line.prefix.includes('#')?'#546e7a':'#c9d1e0'}">${escHtml(line.prefix)}</div>
      </div>`;
    }
    return `<div class="editor-input-line">
      <div class="ei-ln">${line.ln}</div>
      <div class="ei-prefix" style="color:#c9d1e0">${escHtml(line.prefix)}</div>
      <input class="ei-field" id="simField${line.ln}" placeholder="${escHtml(line.placeholder)}"
        data-correct="${escHtml(line.correct)}"
        oninput="simFieldChange()"
        style="width:${Math.max(80, line.placeholder.length*8)}px">
      <div class="ei-suffix" style="color:#c9d1e0">${escHtml(line.suffix||'')}</div>
    </div>`;
  }).join('');

  document.getElementById('techFlowInner').innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
      <div style="font-size:38px">${STATE.currentTech.icon}</div>
      <div>
        <div style="font-family:var(--fh);font-size:22px;font-weight:800">${STATE.currentTech.name}</div>
        <div style="display:inline-flex;align-items:center;gap:5px;background:rgba(245,166,35,.1);border:1px solid rgba(245,166,35,.2);color:var(--gold);padding:3px 10px;border-radius:6px;font-size:10px;font-weight:600;margin-top:5px">
          Phase 2 of 2 · Hands-On Simulation
        </div>
      </div>
    </div>

    <div class="sim-phase">
      <div class="sim-brief">
        <div class="sim-brief-label">🎯 Task Brief</div>
        <div class="sim-brief-text">${sim.brief}</div>
      </div>

      <div class="sim-panes">
        <div class="sim-pane">
          <div class="sim-pane-header">
            <div class="sim-pane-title">editor / fix this code</div>
            <span class="sim-pane-badge spb-broken">⚠ Needs fixing</span>
          </div>
          <div class="sim-editor">${linesHTML}</div>
        </div>
        <div class="sim-pane">
          <div class="sim-pane-header">
            <div class="sim-pane-title">target output</div>
            <span class="sim-pane-badge spb-target">✓ Goal</span>
          </div>
          <div class="sim-target-preview">${sim.targetHTML}</div>
        </div>
      </div>

      <div class="sim-hint-strip">
        <div class="sim-hint-icon">💡</div>
        <div>${sim.hint}</div>
      </div>

      <div class="sim-actions">
        <button class="btn-ghost" onclick="goToPhase('aq')">← Back to AQ</button>
        <button class="sim-check-btn" onclick="checkSim()">Check My Answer ✓</button>
      </div>

      <div class="sim-result" id="simResult"></div>
    </div>`;
}

function simFieldChange() {
  // live visual feedback
  const sim = STATE.currentTech.simPhase;
  sim.lines.filter(l => l.field).forEach(line => {
    const input = document.getElementById(`simField${line.ln}`);
    if (!input) return;
    const val = input.value.trim();
    const match = val.toLowerCase() === line.correct.toLowerCase() || (line.correct.includes(val) && val.length > 2);
    input.style.color = match ? '#4ade80' : val.length > 0 ? '#f5a623' : '#f5a623';
    input.style.borderBottomColor = match ? '#4ade80' : 'var(--purple)';
  });
}

function checkSim() {
  const sim = STATE.currentTech.simPhase;
  let passed = 0;
  const results = [];

  sim.passCriteria.forEach(criterion => {
    const fieldInputs = sim.lines.filter(l => l.field).map(line => {
      const input = document.getElementById(`simField${line.ln}`);
      return input ? input.value.trim().toLowerCase() : '';
    });
    const found = fieldInputs.some(v => v.includes(criterion.toLowerCase()));
    if (found) passed++;
    results.push({ criterion, found });
  });

  const allPassed = passed === sim.passCriteria.length;
  const pct = Math.round((passed / sim.passCriteria.length) * 100);

  const el = document.getElementById('simResult');
  el.className = `sim-result show ${allPassed ? 'sr-pass' : 'sr-fail'}`;

  if (allPassed) {
    el.innerHTML = `
      <div class="sr-h">✅ Simulation Passed — ${pct}%</div>
      <div class="sr-p">All required values are correct. Your understanding matches the expected output.</div>
      <div class="aq-xp-gain" style="margin-top:10px">+120 XP</div>
      <div style="margin-top:14px">
        <button class="btn-primary" style="width:100%;padding:13px" onclick="completeTech()">
          Complete ${STATE.currentTech.name} — Get Badge 🏅
        </button>
      </div>`;
    STATE.xp += 120;
    updateXP();
  } else {
    el.innerHTML = `
      <div class="sr-h">❌ Not quite — ${pct}% correct (${passed}/${sim.passCriteria.length} checks passed)</div>
      <div class="sr-p">Review the hint and check your values. The target output on the right shows what you're aiming for.</div>
      <div style="margin-top:10px;display:flex;flex-direction:column;gap:5px">
        ${results.map(r => `
          <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:${r.found?'var(--green)':'var(--coral)'}">
            ${r.found?'✓':'✗'} ${r.found?'Correct':'Missing'}: <code style="background:var(--bg);padding:1px 6px;border-radius:4px;font-size:11px">${r.criterion}</code>
          </div>`).join('')}
      </div>`;
  }
}

/* ════════════════════════════════════════════════════
   TECH COMPLETE
════════════════════════════════════════════════════ */
function completeTech() {
  const tech = STATE.currentTech;
  if (!STATE.completedTechs.includes(tech.id)) {
    STATE.completedTechs.push(tech.id);
    STATE.xp += 80;
    updateXP();
  }
  goToPhase('complete');
}

function renderTechComplete() {
  const tech = STATE.currentTech;
  const module = getCurrentModule();
  const techIdx = module.technologies.findIndex(t => t.id === tech.id);
  const nextTech = module.technologies[techIdx + 1];
  const badges = { html: '📄', css: '🎨', git: '🌿', vscode: '🔧' };
  const badgeNames = { html: 'HTML Architect', css: 'Style Surgeon', git: 'Version Veteran', vscode: 'Dev Setup Pro' };

  document.getElementById('techFlowInner').innerHTML = `
    <div class="phase-complete">
      <div class="pc-trophy">🏅</div>
      <h2 class="pc-h">${tech.name} Complete!</h2>
      <p class="pc-sub">You've completed all 3 phases — AQ diagnostic, Content Cards, and Hands-on Simulation. Badge earned.</p>

      <div class="pc-stats">
        <div class="pc-stat"><div class="pc-stat-v" style="color:var(--teal)">3/3</div><div class="pc-stat-l">Phases Done</div></div>
        <div class="pc-stat"><div class="pc-stat-v" style="color:var(--gold)">${STATE.xp} XP</div><div class="pc-stat-l">Total XP</div></div>
        <div class="pc-stat"><div class="pc-stat-v" style="color:var(--purple2)">${STATE.completedTechs.length}/${module.technologies.length}</div><div class="pc-stat-l">Technologies</div></div>
      </div>

      <div class="badge-earned">
        <div class="be-icon">${badges[tech.id] || '⭐'}</div>
        <div class="be-info">
          <div class="be-name">${badgeNames[tech.id] || tech.name+' Badge'}</div>
          <div class="be-sub">Earned by completing all 3 phases of ${tech.name}</div>
        </div>
      </div>

      ${nextTech ? `
      <div class="pc-next-preview">
        <div class="pc-next-icon">${nextTech.icon}</div>
        <div class="pc-next-info">
          <div class="pc-next-label">▶ Up next</div>
          <div class="pc-next-name">${nextTech.name}</div>
          <div class="pc-next-desc">${nextTech.desc}</div>
        </div>
      </div>` : `
      <div class="pc-next-preview" style="border-color:rgba(245,166,35,.25);background:rgba(245,166,35,.05)">
        <div class="pc-next-icon">🏆</div>
        <div>
          <div class="pc-next-label" style="color:var(--gold)">All technologies done!</div>
          <div class="pc-next-name">Beginner Module Complete</div>
          <div class="pc-next-desc">Complete the 4 real-world tasks to unlock Intermediate.</div>
        </div>
      </div>`}

      <div class="pc-cta">
        ${nextTech ?
          `<button class="btn-teal" onclick="startTechFlow('${nextTech.id}')">Start ${nextTech.name} →</button>` :
          `<button class="btn-teal" onclick="backToRoadmap()">Back to Roadmap →</button>`}
        <button class="btn-outline" onclick="backToRoadmap()">View Roadmap</button>
      </div>
    </div>`;
}

/* ════════════════════════════════════════════════════
   UTILS
════════════════════════════════════════════════════ */
function toggleConcept(c) {
  if (STATE.completedConcepts.includes(c)) {
    STATE.completedConcepts = STATE.completedConcepts.filter(x => x !== c);
  } else {
    STATE.completedConcepts.push(c);
  }
  renderMain();
}

function toggleTask(id) {
  if (STATE.completedTasks.includes(id)) {
    STATE.completedTasks = STATE.completedTasks.filter(x => x !== id);
  } else {
    STATE.completedTasks.push(id);
    STATE.xp += 40;
    updateXP();
  }
  renderMain();
}

function completeBeginner() {
  toast('🏆 Intermediate Unlocked!', 'Flexbox, CSS Grid, and JavaScript await.');
}

function toast(title, sub) {
  document.getElementById('utTitle').textContent = title;
  document.getElementById('utSub').textContent = sub;
  const f = document.getElementById('unlockFlash');
  f.classList.add('show');
  setTimeout(() => f.classList.remove('show'), 2800);
}

function updateXP() {
  document.getElementById('xpPill').textContent = `⚡ ${STATE.xp} XP`;
}

function escHtml(s) {
  return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* INIT */
renderLanding();
updateTopbar();
