export const WORLDS = [
  {
    id: "html",
    name: "HTML Kingdom",
    emoji: "🏰",
    color: "#e34c26",
    bg: "from-orange-900 to-red-950",
    description: "Master the building blocks of the web",
    levels: [
      {
        id: "html-1",
        name: "HTML Basics",
        xp: 100,
        lessons: [
          {
            type: "lesson",
            title: "What is HTML?",
            content: `HTML stands for **HyperText Markup Language**. It's the skeleton of every webpage you've ever visited.

HTML uses **tags** to structure content. Tags are written in angle brackets like this: \`<tagname>\`

Most tags come in pairs:
- **Opening tag**: \`<p>\`
- **Closing tag**: \`</p>\`
- **Content goes between them**: \`<p>Hello World!</p>\`

The browser reads your HTML and renders it as a visual page.`,
            visual: `<div style="font-family:monospace;background:#1e1e1e;padding:16px;border-radius:8px;color:#d4d4d4">
  <span style="color:#808080">&lt;!-- Basic HTML structure --&gt;</span><br/>
  <span style="color:#569cd6">&lt;html&gt;</span><br/>
  &nbsp;&nbsp;<span style="color:#569cd6">&lt;head&gt;</span><span style="color:#808080">...</span><span style="color:#569cd6">&lt;/head&gt;</span><br/>
  &nbsp;&nbsp;<span style="color:#569cd6">&lt;body&gt;</span><br/>
  &nbsp;&nbsp;&nbsp;&nbsp;<span style="color:#569cd6">&lt;h1&gt;</span><span style="color:#ce9178">My Page</span><span style="color:#569cd6">&lt;/h1&gt;</span><br/>
  &nbsp;&nbsp;&nbsp;&nbsp;<span style="color:#569cd6">&lt;p&gt;</span><span style="color:#ce9178">Hello World!</span><span style="color:#569cd6">&lt;/p&gt;</span><br/>
  &nbsp;&nbsp;<span style="color:#569cd6">&lt;/body&gt;</span><br/>
  <span style="color:#569cd6">&lt;/html&gt;</span>
</div>`,
          },
          {
            type: "quiz",
            question: "What does HTML stand for?",
            options: ["HyperText Markup Language", "High Tech Modern Layout", "HyperText Making Links", "Hyper Transfer Markup Language"],
            answer: 0,
            explanation: "HTML = HyperText Markup Language. 'HyperText' means text with links, 'Markup' means annotating content with tags.",
          },
          {
            type: "fill",
            question: "Complete the opening paragraph tag:",
            prefix: "<",
            suffix: ">Hello World</p>",
            answer: "p",
            hint: "Paragraph tag is just one letter!",
          },
          {
            type: "lesson",
            title: "Headings — The 6 Levels",
            content: `HTML has **6 heading levels**, from \`<h1>\` (biggest, most important) to \`<h6>\` (smallest).

- \`<h1>\` → Main page title (use only **once** per page)
- \`<h2>\` → Section headings
- \`<h3>\` → Sub-sections
- \`<h4>\`, \`<h5>\`, \`<h6>\` → Deeper nesting

Headings help **SEO** (search engines) and **accessibility** (screen readers) understand your page structure.`,
            visual: `<div style="background:#1a1a2e;padding:16px;border-radius:8px">
  <h1 style="color:#e94560;margin:4px 0;font-size:28px">H1 - Main Title</h1>
  <h2 style="color:#f5a623;margin:4px 0;font-size:22px">H2 - Section</h2>
  <h3 style="color:#7ed321;margin:4px 0;font-size:18px">H3 - Sub-section</h3>
  <h4 style="color:#4ecdc4;margin:4px 0;font-size:15px">H4 - Sub-sub</h4>
  <h5 style="color:#a29bfe;margin:4px 0;font-size:13px">H5 - Smaller</h5>
  <h6 style="color:#fd79a8;margin:4px 0;font-size:11px">H6 - Smallest</h6>
</div>`,
          },
          {
            type: "quiz",
            question: "Which heading tag is the MOST important / largest?",
            options: ["<h6>", "<h3>", "<h1>", "<h0>"],
            answer: 2,
            explanation: "<h1> is the most important heading. There's no <h0> — headings go from 1 to 6.",
          },
          {
            type: "lesson",
            title: "Text Formatting",
            content: `Make text stand out with these inline tags:

| Tag | Effect | Use When |
|-----|--------|----------|
| \`<b>\` | **Bold** | Visually emphasize |
| \`<i>\` | *Italic* | Technical terms, titles |
| \`<strong>\` | **Bold** | Semantically important |
| \`<em>\` | *Italic* | Stress emphasis |
| \`<sup>\` | x² superscript | Math, dates |
| \`<sub>\` | CO₂ subscript | Chemistry, footnotes |

Example: \`<p>Water is <b>H<sub>2</sub>O</b></p>\``,
            visual: `<div style="background:#1e1e1e;padding:16px;border-radius:8px;color:#d4d4d4">
  <p style="margin:6px 0">Normal text with <b style="color:#ffd700">bold</b> and <i style="color:#98fb98">italic</i></p>
  <p style="margin:6px 0">E=MC<sup style="color:#ff7f7f">2</sup> and H<sub style="color:#87ceeb">2</sub>O</p>
  <p style="margin:6px 0"><strong style="color:#ffd700">Strong</strong> vs <em style="color:#98fb98">Emphasized</em></p>
</div>`,
          },
          {
            type: "quiz",
            question: "To write H₂O (water) correctly in HTML, which tag makes the '2' a subscript?",
            options: ["<sub>", "<sup>", "<small>", "<low>"],
            answer: 0,
            explanation: "<sub> creates subscript (goes below baseline). <sup> creates superscript (goes above).",
          },
          {
            type: "code_match",
            question: "Match the HTML output to the correct code:",
            pairs: [
              { code: "<b>Hello</b>", output: "Bold text" },
              { code: "<i>Hello</i>", output: "Italic text" },
              { code: "<sup>2</sup>", output: "Superscript" },
              { code: "<sub>2</sub>", output: "Subscript" },
            ],
          },
          {
            type: "lesson",
            title: "Links & Images",
            content: `**Links** use the \`<a>\` (anchor) tag with an \`href\` attribute:
\`\`\`
<a href="https://google.com">Visit Google</a>
\`\`\`

**Images** use the self-closing \`<img>\` tag:
\`\`\`
<img src="photo.jpg" alt="A cool photo" />
\`\`\`

Key attributes:
- \`href\` — the URL the link goes to
- \`src\` — the image file path
- \`alt\` — alternative text (accessibility!)
- \`target="_blank"\` — opens link in new tab`,
            visual: `<div style="background:#1e1e1e;padding:16px;border-radius:8px;color:#d4d4d4;font-family:monospace">
  <div style="color:#569cd6">&lt;a <span style="color:#9cdcfe">href</span>=<span style="color:#ce9178">"https://google.com"</span>&gt;</div>
  <div style="padding-left:20px;color:#ce9178">Visit Google</div>
  <div style="color:#569cd6">&lt;/a&gt;</div>
  <br/>
  <div style="color:#569cd6">&lt;img <span style="color:#9cdcfe">src</span>=<span style="color:#ce9178">"cat.jpg"</span> <span style="color:#9cdcfe">alt</span>=<span style="color:#ce9178">"cute cat"</span> /&gt;</div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which attribute in the <a> tag specifies where the link goes?",
            options: ["src", "href", "link", "url"],
            answer: 1,
            explanation: "href = Hypertext Reference. It's the URL the link points to. 'src' is used for images, not links.",
          },
        ],
      },
      {
        id: "html-2",
        name: "HTML Tables",
        xp: 150,
        lessons: [
          {
            type: "lesson",
            title: "Table Structure",
            content: `Tables display data in **rows and columns**. The key tags:

- \`<table>\` — wraps the whole table
- \`<tr>\` — **Table Row**
- \`<td>\` — **Table Data** (a cell)
- \`<th>\` — **Table Header** (bold, centered by default)

Tables are built **row by row**. Each \`<tr>\` contains multiple \`<td>\` cells.`,
            visual: `<div style="overflow-x:auto">
  <table style="border-collapse:collapse;width:100%;font-size:14px">
    <tr style="background:#2d3436">
      <th style="border:1px solid #636e72;padding:8px;color:#74b9ff">Name</th>
      <th style="border:1px solid #636e72;padding:8px;color:#74b9ff">Score</th>
      <th style="border:1px solid #636e72;padding:8px;color:#74b9ff">Grade</th>
    </tr>
    <tr style="background:#1e1e2e">
      <td style="border:1px solid #636e72;padding:8px;color:#dfe6e9">Alice</td>
      <td style="border:1px solid #636e72;padding:8px;color:#dfe6e9">95</td>
      <td style="border:1px solid #636e72;padding:8px;color:#55efc4">A+</td>
    </tr>
    <tr style="background:#2d3436">
      <td style="border:1px solid #636e72;padding:8px;color:#dfe6e9">Bob</td>
      <td style="border:1px solid #636e72;padding:8px;color:#dfe6e9">78</td>
      <td style="border:1px solid #636e72;padding:8px;color:#fdcb6e">B</td>
    </tr>
  </table>
</div>`,
          },
          {
            type: "quiz",
            question: "Which tag represents a single cell in a table row?",
            options: ["<tr>", "<table>", "<td>", "<cell>"],
            answer: 2,
            explanation: "<td> stands for Table Data — it creates one cell. <tr> creates a row that contains multiple <td> cells.",
          },
          {
            type: "fill",
            question: "Complete this table header tag:",
            prefix: "<",
            suffix: ">Column Name</th>",
            answer: "th",
            hint: "Table Header = th",
          },
          {
            type: "lesson",
            title: "Spanning Rows & Columns",
            content: `Sometimes a cell needs to span **multiple columns or rows**:

- \`colspan="2"\` → cell spans 2 **columns**
- \`rowspan="3"\` → cell spans 3 **rows**

Example:
\`\`\`html
<th colspan="2">Weekend</th>
<!-- This header covers Saturday AND Sunday -->
\`\`\`

Use \`scope="col"\` on \`<th>\` to specify if it's a column header, and \`scope="row"\` for row headers.`,
            visual: `<table style="border-collapse:collapse;font-size:13px;width:100%">
  <tr style="background:#2d3436">
    <th style="border:1px solid #636e72;padding:8px;color:#ccc"></th>
    <th colspan="2" style="border:1px solid #636e72;padding:8px;color:#74b9ff;text-align:center">Weekend (colspan=2)</th>
  </tr>
  <tr style="background:#1e1e2e">
    <th style="border:1px solid #636e72;padding:8px;color:#74b9ff">Time</th>
    <td style="border:1px solid #636e72;padding:8px;color:#dfe6e9">Saturday</td>
    <td style="border:1px solid #636e72;padding:8px;color:#dfe6e9">Sunday</td>
  </tr>
  <tr style="background:#2d3436">
    <td style="border:1px solid #636e72;padding:8px;color:#dfe6e9">9am</td>
    <td style="border:1px solid #636e72;padding:8px;color:#55efc4">Free</td>
    <td style="border:1px solid #636e72;padding:8px;color:#fd79a8">Busy</td>
  </tr>
</table>`,
          },
          {
            type: "quiz",
            question: "Which attribute makes a cell span across 3 columns?",
            options: ["rowspan='3'", "colspan='3'", "span='3'", "width='3'"],
            answer: 1,
            explanation: "colspan merges columns (horizontal). rowspan merges rows (vertical). Think: col = column = horizontal.",
          },
        ],
      },
      {
        id: "html-3",
        name: "HTML Forms",
        xp: 200,
        lessons: [
          {
            type: "lesson",
            title: "Forms — Collecting User Input",
            content: `Forms let users **input data** — search boxes, login pages, sign-up forms.

Basic structure:
\`\`\`html
<form action="/submit" method="post">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" />
  <button type="submit">Submit</button>
</form>
\`\`\`

Key attributes on \`<form>\`:
- \`action\` — where to send the data (URL)
- \`method\` — **GET** (visible in URL) or **POST** (hidden)`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px">
  <form style="display:flex;flex-direction:column;gap:10px" onsubmit="return false">
    <label style="color:#a29bfe;font-size:13px">Name:</label>
    <input style="background:#2d3436;border:1px solid #636e72;color:#dfe6e9;padding:8px;border-radius:4px" placeholder="Enter your name"/>
    <label style="color:#a29bfe;font-size:13px">Email:</label>
    <input style="background:#2d3436;border:1px solid #636e72;color:#dfe6e9;padding:8px;border-radius:4px" placeholder="Enter your email"/>
    <button style="background:#6c5ce7;color:white;padding:8px;border:none;border-radius:4px;cursor:pointer">Submit ✓</button>
  </form>
</div>`,
          },
          {
            type: "quiz",
            question: "Which form method hides data from the URL?",
            options: ["GET", "POST", "SEND", "SUBMIT"],
            answer: 1,
            explanation: "POST sends data in the request body (hidden). GET appends data to the URL (?name=value). Use POST for passwords and sensitive data!",
          },
          {
            type: "lesson",
            title: "Input Types",
            content: `The \`<input>\` tag has many types:

| type | Purpose |
|------|---------|
| \`text\` | Single-line text |
| \`password\` | Hidden characters |
| \`email\` | Email validation built-in |
| \`radio\` | Choose ONE option |
| \`checkbox\` | Choose MULTIPLE |
| \`submit\` | Submit button |
| \`number\` | Numbers only |
| \`date\` | Date picker |
| \`file\` | File upload |

HTML5 added \`email\`, \`date\`, \`number\`, \`range\`, \`color\` and more!`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;flex-direction:column;gap:8px">
  <input type="text" placeholder="type='text'" style="background:#2d3436;border:1px solid #636e72;color:#dfe6e9;padding:6px;border-radius:4px"/>
  <input type="email" placeholder="type='email'" style="background:#2d3436;border:1px solid #636e72;color:#dfe6e9;padding:6px;border-radius:4px"/>
  <input type="password" placeholder="type='password'" style="background:#2d3436;border:1px solid #636e72;color:#dfe6e9;padding:6px;border-radius:4px"/>
  <div style="color:#a29bfe;font-size:12px;display:flex;gap:12px;align-items:center">
    <label><input type="radio" name="r"/> Radio A</label>
    <label><input type="radio" name="r"/> Radio B</label>
  </div>
  <div style="color:#a29bfe;font-size:12px;display:flex;gap:12px;align-items:center">
    <label><input type="checkbox"/> Check 1</label>
    <label><input type="checkbox"/> Check 2</label>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which input type lets a user pick ONLY ONE from several choices?",
            options: ["checkbox", "text", "radio", "select"],
            answer: 2,
            explanation: "Radio buttons (type='radio') with the same 'name' attribute form a group where only ONE can be selected. Checkboxes allow multiple selections.",
          },
          {
            type: "fill",
            question: "What input type hides the characters (for passwords)?",
            prefix: '<input type="',
            suffix: '" />',
            answer: "password",
            hint: "It's literally what you're typing in — a password field!",
          },
          {
            type: "lesson",
            title: "Textarea & Select",
            content: `**Textarea** — multi-line text input:
\`\`\`html
<textarea rows="4" cols="30" name="message">
  Default text here...
</textarea>
\`\`\`

**Select (dropdown)**:
\`\`\`html
<select name="country">
  <option value="pk">Pakistan</option>
  <option value="us">USA</option>
  <option value="uk">UK</option>
</select>
\`\`\`

Add \`multiple\` attribute to \`<select>\` to allow multiple selections.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;flex-direction:column;gap:10px">
  <textarea style="background:#2d3436;border:1px solid #636e72;color:#dfe6e9;padding:8px;border-radius:4px;height:70px;resize:none" placeholder="Multi-line textarea..."></textarea>
  <select style="background:#2d3436;border:1px solid #636e72;color:#dfe6e9;padding:8px;border-radius:4px">
    <option>-- Select Country --</option>
    <option>Pakistan 🇵🇰</option>
    <option>USA 🇺🇸</option>
    <option>UK 🇬🇧</option>
  </select>
</div>`,
          },
          {
            type: "quiz",
            question: "Which tag creates a dropdown selection list?",
            options: ["<dropdown>", "<list>", "<select>", "<options>"],
            answer: 2,
            explanation: "<select> creates a dropdown. Individual choices are wrapped in <option> tags inside it.",
          },
        ],
      },
    ],
  },
  {
    id: "css",
    name: "CSS Realm",
    emoji: "🎨",
    color: "#264de4",
    bg: "from-blue-900 to-indigo-950",
    description: "Style the web with colors, layouts & animations",
    levels: [
      {
        id: "css-1",
        name: "CSS Fundamentals",
        xp: 150,
        lessons: [
          {
            type: "lesson",
            title: "What is CSS?",
            content: `CSS (Cascading Style Sheets) **styles** your HTML. Without CSS, pages are plain black text on white.

CSS is connected to the **DOM** (Document Object Model) — it can style any HTML element.

Three ways to add CSS:
1. **Inline**: \`<p style="color:red">\`
2. **Embedded**: \`<style>\` tag in \`<head>\`
3. **External**: \`<link rel="stylesheet" href="style.css">\` ← Best practice!

External stylesheets let you style a whole site from one file.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:13px">
  <div style="color:#808080">/* CSS Rule Anatomy */</div>
  <div><span style="color:#e94560">h1</span> {</div>
  <div style="padding-left:20px"><span style="color:#9cdcfe">color</span>: <span style="color:#ce9178">red</span>;</div>
  <div style="padding-left:20px"><span style="color:#9cdcfe">font-size</span>: <span style="color:#b5cea8">24px</span>;</div>
  <div style="padding-left:20px"><span style="color:#9cdcfe">background</span>: <span style="color:#ce9178">#1a1a2e</span>;</div>
  <div>}</div>
  <br/>
  <div style="color:#808080">/* selector { property: value; } */</div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which CSS placement method is considered best practice for a multi-page website?",
            options: ["Inline styles on each element", "A <style> tag in each page", "An external .css file linked with <link>", "JavaScript styling"],
            answer: 2,
            explanation: "External stylesheets (.css files) let you control the style of an entire website from one place. Change one file → update all pages!",
          },
          {
            type: "lesson",
            title: "Selectors",
            content: `CSS **selectors** target which HTML elements to style:

| Selector | Targets | Example |
|----------|---------|---------|
| Tag | All of that tag | \`p { }\` |
| Class | Elements with class | \`.highlight { }\` |
| ID | One specific element | \`#header { }\` |
| Descendant | Nested elements | \`div p { }\` |
| Universal | Everything | \`* { }\` |

Classes start with \`.\`, IDs start with \`#\`.
Use classes for multiple elements, IDs for unique ones.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-size:13px">
  <div style="display:grid;gap:8px">
    <div style="background:#2d3436;padding:8px;border-radius:4px;border-left:3px solid #e94560">
      <span style="color:#e94560;font-family:monospace">p { }</span> → <span style="color:#dfe6e9">targets all &lt;p&gt; tags</span>
    </div>
    <div style="background:#2d3436;padding:8px;border-radius:4px;border-left:3px solid #74b9ff">
      <span style="color:#74b9ff;font-family:monospace">.btn { }</span> → <span style="color:#dfe6e9">targets class="btn"</span>
    </div>
    <div style="background:#2d3436;padding:8px;border-radius:4px;border-left:3px solid #55efc4">
      <span style="color:#55efc4;font-family:monospace">#hero { }</span> → <span style="color:#dfe6e9">targets id="hero"</span>
    </div>
    <div style="background:#2d3436;padding:8px;border-radius:4px;border-left:3px solid #fdcb6e">
      <span style="color:#fdcb6e;font-family:monospace">div p { }</span> → <span style="color:#dfe6e9">&lt;p&gt; inside &lt;div&gt;</span>
    </div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "How do you write a CSS selector for an element with class='highlight'?",
            options: ["#highlight { }", ".highlight { }", "highlight { }", "*highlight { }"],
            answer: 1,
            explanation: "Classes use a dot prefix: .className. IDs use a hash: #idName. This is one of the most important CSS rules to memorize!",
          },
          {
            type: "fill",
            question: "To target an element with id='header', the CSS selector starts with:",
            prefix: "",
            suffix: "header { color: blue; }",
            answer: "#",
            hint: "IDs use a special symbol — it's on your keyboard above the number 3",
          },
          {
            type: "lesson",
            title: "Colors, Fonts & Box Model",
            content: `**Colors** in CSS:
- Named: \`color: red;\`
- Hex: \`color: #e94560;\`
- RGB: \`color: rgb(255, 0, 0);\`
- RGBA: \`color: rgba(255, 0, 0, 0.5);\` (with opacity)

**Fonts**:
\`\`\`css
font-family: 'Arial', sans-serif;
font-size: 16px;
font-weight: bold;
\`\`\`

**The Box Model** — every element is a box:
- \`margin\` — space OUTSIDE
- \`border\` — the edge
- \`padding\` — space INSIDE
- \`content\` — the actual content`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
  <div style="background:#e94560;padding:4px;font-size:11px;color:white;text-align:center">
    margin
    <div style="background:#fdcb6e;padding:4px;margin:4px">
      border
      <div style="background:#55efc4;padding:4px;margin:4px">
        padding
        <div style="background:#2d3436;color:#dfe6e9;padding:8px;margin:4px;font-weight:bold">
          content
        </div>
      </div>
    </div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "In the CSS Box Model, which property controls space INSIDE an element (between border and content)?",
            options: ["margin", "border", "padding", "spacing"],
            answer: 2,
            explanation: "padding = space inside (between content and border). margin = space outside (between elements). Think: padding is like cushioning inside a box.",
          },
          {
            type: "lesson",
            title: "Descendant Selector",
            content: `The **descendant selector** targets elements nested inside another:

\`\`\`css
/* Targets ALL <a> inside <nav> */
nav a {
  color: white;
  text-decoration: none;
}

/* Targets <p> inside <div class="content"> */
.content p {
  line-height: 1.6;
}
\`\`\`

You can chain multiple levels: \`header nav ul li a { }\`

This is powerful for styling without adding extra classes to every element.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-size:13px;font-family:monospace">
  <div style="color:#a29bfe">nav a {</div>
  <div style="padding-left:16px;color:#9cdcfe">  color: <span style="color:#ce9178">white</span>;</div>
  <div style="color:#a29bfe">}</div>
  <br/>
  <div style="background:#2d3436;padding:10px;border-radius:4px;margin-top:4px">
    <div style="color:#74b9ff">&lt;nav&gt;</div>
    <div style="padding-left:16px">
      <span style="color:#55efc4">&lt;a&gt;</span><span style="color:white">Home</span><span style="color:#55efc4">&lt;/a&gt;</span>
      <span style="color:#aaa"> ← styled</span>
    </div>
    <div style="color:#74b9ff">&lt;/nav&gt;</div>
    <div style="color:#fd79a8">&lt;a&gt;</span><span style="color:#aaa">Outside nav</span><span style="color:#fd79a8">&lt;/a&gt;</span> <span style="color:#aaa">← not styled</span></div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "What does the CSS selector 'div p' target?",
            options: ["All <div> and all <p> elements", "<p> elements that are inside a <div>", "A <div> element with id='p'", "<div> elements inside a <p>"],
            answer: 1,
            explanation: "Descendant selector: 'div p' targets any <p> nested inside a <div> (at any depth). It reads right-to-left: 'p that is a descendant of div'.",
          },
        ],
      },
    ],
  },
  {
    id: "javascript",
    name: "JS Dungeon",
    emoji: "⚡",
    color: "#f7df1e",
    bg: "from-yellow-900 to-amber-950",
    description: "Add interactivity and logic to your pages",
    levels: [
      {
        id: "js-1",
        name: "JS Introduction",
        xp: 150,
        lessons: [
          {
            type: "lesson",
            title: "What is JavaScript?",
            content: `JavaScript makes web pages **interactive and dynamic**. It runs in the browser and has direct access to all page elements (the DOM).

Examples of what JS does:
- 🖱️ Pop-ups when you hover
- 🎨 Change colors on click
- ✅ Form validation
- 📡 Fetch data without reloading (AJAX)

To add JS to HTML:
\`\`\`html
<script>
  document.write("Hello World");
</script>
\`\`\`
Or in the \`<head>\` for scripts that run before page loads.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:13px">
  <div style="color:#569cd6">&lt;script&gt;</div>
  <div style="padding-left:16px">
    <span style="color:#808080">// This runs in the browser!</span><br/>
    <span style="color:#dcdcaa">alert</span>(<span style="color:#ce9178">"Hello!"</span>);<br/>
    <span style="color:#9cdcfe">document</span>.<span style="color:#dcdcaa">write</span>(<span style="color:#ce9178">"Dynamic content"</span>);
  </div>
  <div style="color:#569cd6">&lt;/script&gt;</div>
</div>`,
          },
          {
            type: "quiz",
            question: "JavaScript runs on which side?",
            options: ["Server-side only", "Client-side (in the browser)", "Database", "Both equally"],
            answer: 1,
            explanation: "JavaScript is a client-side scripting language — it runs inside the web browser, not on the server. This is why it can interact with page elements directly!",
          },
          {
            type: "lesson",
            title: "Variables & Data Types",
            content: `Variables store data. In JavaScript, use \`var\`, \`let\`, or \`const\`:

\`\`\`javascript
let name = "Ahmed";        // String
let age = 20;              // Number
let isStudent = true;      // Boolean
const PI = 3.14159;        // Constant (can't change)
var oldStyle = "legacy";   // Older way
\`\`\`

**Data Types:**
- \`string\` — text in quotes
- \`number\` — integers or decimals
- \`boolean\` — true or false
- \`null\` — intentionally empty
- \`undefined\` — not yet assigned`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:13px">
  <div><span style="color:#569cd6">let</span> <span style="color:#9cdcfe">name</span> = <span style="color:#ce9178">"Ahmed"</span>; <span style="color:#608b4e">// string</span></div>
  <div><span style="color:#569cd6">let</span> <span style="color:#9cdcfe">score</span> = <span style="color:#b5cea8">100</span>; <span style="color:#608b4e">// number</span></div>
  <div><span style="color:#569cd6">let</span> <span style="color:#9cdcfe">passed</span> = <span style="color:#569cd6">true</span>; <span style="color:#608b4e">// boolean</span></div>
  <div><span style="color:#569cd6">const</span> <span style="color:#9cdcfe">PI</span> = <span style="color:#b5cea8">3.14</span>; <span style="color:#608b4e">// constant</span></div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which keyword declares a variable that CANNOT be reassigned?",
            options: ["var", "let", "const", "static"],
            answer: 2,
            explanation: "const declares a constant — once assigned, its value cannot be changed. Use const for values that should never change (like PI, config values).",
          },
          {
            type: "lesson",
            title: "Relational Operators",
            content: `Relational (comparison) operators compare values and return \`true\` or \`false\`:

| Operator | Meaning | Example |
|----------|---------|---------|
| \`==\` | Equal (loose) | \`5 == "5"\` → true |
| \`===\` | Equal (strict) | \`5 === "5"\` → false |
| \`!=\` | Not equal | \`5 != 3\` → true |
| \`>\` | Greater than | \`10 > 5\` → true |
| \`<\` | Less than | \`3 < 8\` → true |
| \`>=\` | Greater or equal | \`5 >= 5\` → true |

⚠️ **Always prefer \`===\`** — it checks type AND value!`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:13px">
  <div><span style="color:#b5cea8">5</span> <span style="color:#d7ba7d">==</span> <span style="color:#ce9178">"5"</span>  → <span style="color:#55efc4">true</span>  <span style="color:#608b4e">// loose</span></div>
  <div><span style="color:#b5cea8">5</span> <span style="color:#d7ba7d">===</span> <span style="color:#ce9178">"5"</span> → <span style="color:#e94560">false</span> <span style="color:#608b4e">// strict!</span></div>
  <div><span style="color:#b5cea8">10</span> <span style="color:#d7ba7d">&gt;</span> <span style="color:#b5cea8">5</span>   → <span style="color:#55efc4">true</span></div>
  <div><span style="color:#b5cea8">3</span> <span style="color:#d7ba7d">&lt;</span> <span style="color:#b5cea8">8</span>   → <span style="color:#55efc4">true</span></div>
  <div><span style="color:#b5cea8">5</span> <span style="color:#d7ba7d">&gt;=</span> <span style="color:#b5cea8">5</span>  → <span style="color:#55efc4">true</span></div>
</div>`,
          },
          {
            type: "quiz",
            question: "What does === (triple equals) check that == (double equals) does NOT?",
            options: ["Only the value", "Both value AND type", "Only the type", "Null and undefined"],
            answer: 1,
            explanation: "=== is strict equality — checks both value AND data type. 5 === '5' is false (number vs string). Always prefer === to avoid bugs!",
          },
          {
            type: "lesson",
            title: "Conditionals — if/else",
            content: `Conditionals let your code make **decisions**:

\`\`\`javascript
let score = 85;

if (score >= 90) {
  console.log("A grade!");
} else if (score >= 75) {
  console.log("B grade!");
} else {
  console.log("Keep trying!");
}
// Output: "B grade!"
\`\`\`

**Logical operators** combine conditions:
- \`&&\` — AND (both must be true)
- \`||\` — OR (at least one true)
- \`!\` — NOT (flips true/false)`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:12px">
  <div><span style="color:#569cd6">if</span> (score <span style="color:#d7ba7d">&gt;=</span> <span style="color:#b5cea8">90</span>) {</div>
  <div style="padding-left:16px;color:#608b4e">// A grade path ✓</div>
  <div>} <span style="color:#569cd6">else if</span> (score <span style="color:#d7ba7d">&gt;=</span> <span style="color:#b5cea8">75</span>) {</div>
  <div style="padding-left:16px;color:#55efc4">// B grade path ✓ (score=85)</div>
  <div>} <span style="color:#569cd6">else</span> {</div>
  <div style="padding-left:16px;color:#608b4e">// Fail path</div>
  <div>}</div>
</div>`,
          },
          {
            type: "quiz",
            question: "What does the && operator do in JavaScript?",
            options: ["Returns true if EITHER condition is true", "Returns true only if BOTH conditions are true", "Flips a boolean value", "Concatenates strings"],
            answer: 1,
            explanation: "&& is the AND operator. Both sides must be true for the result to be true. Example: (age > 18 && hasID) — must be both over 18 AND have ID.",
          },
          {
            type: "lesson",
            title: "Functions & Arrays",
            content: `**Functions** are reusable blocks of code:
\`\`\`javascript
function greet(name) {
  return "Hello, " + name + "!";
}
greet("Ahmed"); // "Hello, Ahmed!"

// Arrow function (modern)
const add = (a, b) => a + b;
\`\`\`

**Arrays** store multiple values:
\`\`\`javascript
let fruits = ["apple", "mango", "banana"];
fruits[0];       // "apple"
fruits.length;   // 3
fruits.push("orange"); // add to end
\`\`\``,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:12px">
  <div><span style="color:#569cd6">function</span> <span style="color:#dcdcaa">greet</span>(name) {</div>
  <div style="padding-left:16px"><span style="color:#569cd6">return</span> <span style="color:#ce9178">"Hello, "</span> + name;</div>
  <div>}</div>
  <br/>
  <div><span style="color:#569cd6">let</span> fruits = [</div>
  <div style="padding-left:16px"><span style="color:#ce9178">"apple"</span>, <span style="color:#ce9178">"mango"</span>, <span style="color:#ce9178">"banana"</span></div>
  <div>];</div>
  <div style="color:#608b4e">// fruits[0] → "apple"</div>
</div>`,
          },
          {
            type: "quiz",
            question: "How do you access the FIRST element of array: let arr = ['a', 'b', 'c']?",
            options: ["arr[1]", "arr.first()", "arr[0]", "arr.start"],
            answer: 2,
            explanation: "Arrays are zero-indexed — the first element is at index 0. arr[0] = 'a', arr[1] = 'b', arr[2] = 'c'.",
          },
        ],
      },
    ],
  },
  {
    id: "php",
    name: "PHP Fortress",
    emoji: "🐘",
    color: "#8892be",
    bg: "from-purple-900 to-violet-950",
    description: "Build dynamic server-side web applications",
    levels: [
      {
        id: "php-1",
        name: "PHP Intro",
        xp: 200,
        lessons: [
          {
            type: "lesson",
            title: "What is PHP?",
            content: `PHP is a **server-side** scripting language — it runs on the web server and generates HTML that is sent to the browser.

PHP is embedded in HTML using special tags:
\`\`\`php
<?php
  echo "Hello World";
?>
\`\`\`

When a user requests a PHP page:
1. Server processes the PHP code
2. PHP generates HTML output
3. Browser receives only the HTML (PHP code is hidden)

PHP files use the \`.php\` extension. You can mix HTML and PHP freely.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:12px">
  <div style="color:#569cd6">&lt;html&gt;</div>
  <div style="color:#569cd6">&lt;body&gt;</div>
  <div style="background:#2d1b4e;margin:4px 0;padding:8px;border-radius:4px;border-left:3px solid #a29bfe">
    <div style="color:#ce9178">&lt;?php</div>
    <div style="padding-left:16px"><span style="color:#dcdcaa">echo</span> <span style="color:#ce9178">"Hello from server!"</span>;</div>
    <div style="color:#ce9178">?&gt;</div>
  </div>
  <div style="color:#569cd6">&lt;/body&gt;</div>
  <div style="color:#569cd6">&lt;/html&gt;</div>
</div>`,
          },
          {
            type: "quiz",
            question: "Where does PHP code execute?",
            options: ["In the browser (client)", "On the web server", "In the database", "In the operating system"],
            answer: 1,
            explanation: "PHP is server-side — it runs on the web server before the response is sent to the browser. The user NEVER sees your PHP code!",
          },
          {
            type: "lesson",
            title: "PHP Variables & Echo",
            content: `PHP variables start with \`$\`:

\`\`\`php
<?php
$name = "Ahmed";
$age = 20;
$gpa = 3.8;
$isStudent = true;

echo "Name: " . $name;    // String concatenation with .
echo "<br>Age: $age";     // Variables in double quotes expand
print("GPA: $gpa");       // print() works like echo
?>
\`\`\`

Key differences from JS:
- Variables must start with \`$\`
- Strings concatenate with \`.\` not \`+\`
- Semicolons are **required**!`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:12px">
  <div><span style="color:#9cdcfe">$name</span> = <span style="color:#ce9178">"Ahmed"</span>;</div>
  <div><span style="color:#9cdcfe">$age</span> = <span style="color:#b5cea8">20</span>;</div>
  <br/>
  <div><span style="color:#dcdcaa">echo</span> <span style="color:#ce9178">"Name: "</span> . <span style="color:#9cdcfe">$name</span>;</div>
  <div style="color:#608b4e">// Output: Name: Ahmed</div>
  <br/>
  <div><span style="color:#dcdcaa">echo</span> <span style="color:#ce9178">"Age: <span style="color:#9cdcfe">$age</span>"</span>;</div>
  <div style="color:#608b4e">// Output: Age: 20</div>
</div>`,
          },
          {
            type: "quiz",
            question: "How do you concatenate (join) two strings in PHP?",
            options: ["Using + operator", "Using . (dot) operator", "Using & operator", "Using concat() function"],
            answer: 1,
            explanation: "PHP uses . (dot) for string concatenation: 'Hello' . ' World' = 'Hello World'. JavaScript uses + for this. Don't mix them up!",
          },
          {
            type: "lesson",
            title: "PHP Functions",
            content: `Functions in PHP are defined with the \`function\` keyword:

\`\`\`php
<?php
function greetUser($name) {
  return "Hello, " . $name . "!";
}

echo greetUser("Ahmed"); // Hello, Ahmed!

// Function with default parameter
function power($base, $exp = 2) {
  return $base ** $exp;
}

echo power(3);    // 9 (3^2)
echo power(2, 3); // 8 (2^3)
?>
\`\`\`

PHP has hundreds of **built-in functions** like \`strlen()\`, \`strtoupper()\`, \`array_push()\`.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:12px">
  <div><span style="color:#569cd6">function</span> <span style="color:#dcdcaa">greetUser</span>(<span style="color:#9cdcfe">$name</span>) {</div>
  <div style="padding-left:16px"><span style="color:#569cd6">return</span> <span style="color:#ce9178">"Hello, "</span> . <span style="color:#9cdcfe">$name</span>;</div>
  <div>}</div>
  <br/>
  <div><span style="color:#dcdcaa">echo</span> <span style="color:#dcdcaa">greetUser</span>(<span style="color:#ce9178">"Ahmed"</span>);</div>
  <div style="color:#55efc4">// Hello, Ahmed</div>
</div>`,
          },
          {
            type: "quiz",
            question: "In PHP, how do variable names always start?",
            options: ["With a letter", "With $ symbol", "With @ symbol", "With _ underscore"],
            answer: 1,
            explanation: "ALL PHP variables must start with $ (dollar sign). $name, $age, $userEmail — this is how PHP knows it's a variable vs a regular word.",
          },
        ],
      },
    ],
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing Hub",
    emoji: "📢",
    color: "#ff6b35",
    bg: "from-orange-800 to-rose-950",
    description: "Master SEO, social media, ads, email & analytics",
    levels: [
      {
        id: "dm-1",
        name: "Digital Marketing Fundamentals",
        xp: 150,
        lessons: [
          {
            type: "lesson",
            title: "What is Digital Marketing?",
            content: `**Digital Marketing** is the promotion of products or services using digital channels — the internet, social media, search engines, email, and mobile apps.

Key branches:
- **SEO** — Search Engine Optimization
- **SEM / PPC** — Paid Search Ads
- **SMM** — Social Media Marketing
- **Email Marketing** — Direct campaigns
- **Content Marketing** — Blogs, videos, infographics
- **Affiliate Marketing** — Commission-based promotion

Digital marketing is **measurable**, **targeted**, and **cost-effective** compared to traditional marketing.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px">
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #ff6b35">
    <div style="color:#ff6b35;font-weight:700">SEO</div>
    <div style="color:#aaa">Organic search traffic</div>
  </div>
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #74b9ff">
    <div style="color:#74b9ff;font-weight:700">PPC / SEM</div>
    <div style="color:#aaa">Paid search & display</div>
  </div>
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #55efc4">
    <div style="color:#55efc4;font-weight:700">Social Media</div>
    <div style="color:#aaa">Brand engagement</div>
  </div>
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #fdcb6e">
    <div style="color:#fdcb6e;font-weight:700">Email</div>
    <div style="color:#aaa">Highest ROI channel</div>
  </div>
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #a29bfe">
    <div style="color:#a29bfe;font-weight:700">Content</div>
    <div style="color:#aaa">Blogs, videos, info</div>
  </div>
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #fd79a8">
    <div style="color:#fd79a8;font-weight:700">Analytics</div>
    <div style="color:#aaa">Data-driven decisions</div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which digital marketing channel is typically known for having the HIGHEST return on investment (ROI)?",
            options: ["Social Media Marketing", "Email Marketing", "Banner Advertising", "Influencer Marketing"],
            answer: 1,
            explanation: "Email marketing consistently delivers the highest ROI — studies show an average return of $36–$42 for every $1 spent. It reaches people who already opted in to hear from you.",
          },
          {
            type: "quiz",
            question: "What does 'SEM' stand for in digital marketing?",
            options: ["Social Engagement Metrics", "Search Engine Marketing", "Site Engagement Management", "Sponsored Email Marketing"],
            answer: 1,
            explanation: "SEM = Search Engine Marketing. It refers to paid strategies (like Google Ads) to appear in search results. SEO is the unpaid/organic counterpart.",
          },
          {
            type: "quiz",
            question: "Which of the following BEST describes the advantage of digital marketing over traditional marketing?",
            options: ["It reaches only younger audiences", "It cannot be measured accurately", "It is measurable, targeted, and cost-effective", "It requires no content creation"],
            answer: 2,
            explanation: "Digital marketing is data-driven — you can see exactly who clicked, converted, and when. This lets you target specific audiences and optimize spend, unlike TV or print ads.",
          },
          {
            type: "quiz",
            question: "A business wants to promote its products using blog posts, videos, and infographics. Which strategy are they using?",
            options: ["Pay-Per-Click Advertising", "Content Marketing", "Affiliate Marketing", "Display Advertising"],
            answer: 1,
            explanation: "Content Marketing focuses on creating valuable, relevant content (blogs, videos, infographics) to attract and retain an audience — rather than directly pitching products.",
          },
          {
            type: "quiz",
            question: "In affiliate marketing, the affiliate earns money when:",
            options: ["They create an advertisement", "A referred customer completes a desired action", "They get 1,000 followers", "They post daily content"],
            answer: 1,
            explanation: "Affiliates earn a commission when referred visitors complete actions (purchase, sign-up). It's performance-based — no result, no pay.",
          },
        ],
      },
      {
        id: "dm-2",
        name: "SEO — Search Engine Optimization",
        xp: 200,
        lessons: [
          {
            type: "lesson",
            title: "How SEO Works",
            content: `**SEO** is the process of optimizing a website to rank higher in **organic (unpaid)** search results.

Search engines like Google use **crawlers** (bots) to:
1. **Crawl** — discover pages by following links
2. **Index** — store pages in a massive database
3. **Rank** — sort pages by relevance and quality for each query

SEO has three pillars:
- **On-page SEO** — content, keywords, meta tags
- **Off-page SEO** — backlinks, social signals
- **Technical SEO** — site speed, mobile-friendliness, HTTPS`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-size:12px">
  <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
    <div style="background:#2d3436;padding:8px 12px;border-radius:6px;color:#74b9ff">User Types Query</div>
    <div style="color:#ff6b35">→</div>
    <div style="background:#2d3436;padding:8px 12px;border-radius:6px;color:#55efc4">Google Ranks Pages</div>
    <div style="color:#ff6b35">→</div>
    <div style="background:#2d3436;padding:8px 12px;border-radius:6px;color:#fdcb6e">User Clicks Result</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px">
    <div style="background:#2d1b4e;padding:8px;border-radius:4px;text-align:center">
      <div style="color:#a29bfe;font-weight:700;font-size:11px">ON-PAGE</div>
      <div style="color:#888;font-size:10px">Keywords, titles, content</div>
    </div>
    <div style="background:#1b2d3e;padding:8px;border-radius:4px;text-align:center">
      <div style="color:#74b9ff;font-weight:700;font-size:11px">OFF-PAGE</div>
      <div style="color:#888;font-size:10px">Backlinks, authority</div>
    </div>
    <div style="background:#1e2d1b;padding:8px;border-radius:4px;text-align:center">
      <div style="color:#55efc4;font-weight:700;font-size:11px">TECHNICAL</div>
      <div style="color:#888;font-size:10px">Speed, mobile, HTTPS</div>
    </div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "What is the correct order of how search engines work?",
            options: ["Index → Crawl → Rank", "Crawl → Index → Rank", "Rank → Index → Crawl", "Crawl → Rank → Index"],
            answer: 1,
            explanation: "Search engines first Crawl (discover pages), then Index (store them), then Rank (sort by relevance). Think CIR — Crawl, Index, Rank.",
          },
          {
            type: "quiz",
            question: "Which type of SEO focuses on getting other websites to link back to your website?",
            options: ["On-page SEO", "Technical SEO", "Off-page SEO", "Local SEO"],
            answer: 2,
            explanation: "Off-page SEO includes backlinks (links from other websites), social signals, and brand mentions. Backlinks from authoritative sites are one of Google's top ranking factors.",
          },
          {
            type: "quiz",
            question: "What is a 'keyword' in the context of SEO?",
            options: ["The password to your website's admin panel", "A word or phrase users type into search engines", "A special HTML tag for SEO", "A Google Analytics metric"],
            answer: 1,
            explanation: "Keywords are the words or phrases that users type into search engines. Optimizing your content around relevant keywords helps search engines understand your page's topic.",
          },
          {
            type: "quiz",
            question: "Which HTML tag is MOST important for on-page SEO and appears as the clickable headline in search results?",
            options: ["<meta>", "<h1>", "<title>", "<header>"],
            answer: 2,
            explanation: "The <title> tag appears as the blue clickable link in Google search results (SERP). It's one of the most important on-page SEO elements — keep it 50–60 characters.",
          },
          {
            type: "quiz",
            question: "What does 'organic traffic' mean in digital marketing?",
            options: ["Traffic from farming websites", "Visitors who find your site through unpaid search results", "Traffic bought through Google Ads", "Traffic from email campaigns"],
            answer: 1,
            explanation: "Organic traffic = visitors who arrive through unpaid (free) search results. It's the goal of SEO. Paid traffic comes from ads like Google Ads (PPC).",
          },
          {
            type: "quiz",
            question: "What is a 'backlink'?",
            options: ["A link from your site to another site", "A link from another website pointing to your site", "A broken link on your website", "An internal link between your own pages"],
            answer: 1,
            explanation: "A backlink is an incoming link FROM another website TO yours. High-quality backlinks signal authority and trust to search engines, boosting your ranking.",
          },
          {
            type: "quiz",
            question: "Which factor is part of TECHNICAL SEO?",
            options: ["Writing blog posts with keywords", "Getting influencers to share your content", "Ensuring your website loads fast and is mobile-friendly", "Running Google Ads campaigns"],
            answer: 2,
            explanation: "Technical SEO covers site speed, mobile-friendliness, HTTPS (SSL), crawlability, and structured data. These technical factors affect how search engines crawl and rank your site.",
          },
          {
            type: "quiz",
            question: "What is 'keyword stuffing' and why is it bad?",
            options: ["Using keywords naturally — Google rewards this", "Overloading a page with keywords — Google penalizes this", "Researching keywords — an essential SEO step", "Using keywords in image alt text"],
            answer: 1,
            explanation: "Keyword stuffing means unnaturally cramming keywords into content to manipulate rankings. Google penalizes this with lower rankings. Write for humans first, search engines second.",
          },
        ],
      },
      {
        id: "dm-3",
        name: "Social Media Marketing",
        xp: 175,
        lessons: [
          {
            type: "lesson",
            title: "Social Media Marketing Essentials",
            content: `**Social Media Marketing (SMM)** uses social platforms to build brand awareness, engage audiences, and drive traffic.

Key platforms and their primary use:
- **Facebook** — broad demographics, paid ads
- **Instagram** — visual content, stories, reels
- **Twitter/X** — real-time news, customer service
- **LinkedIn** — B2B, professional networking
- **TikTok** — short-form video, Gen Z
- **YouTube** — long-form video, tutorials
- **Pinterest** — visual discovery, e-commerce

Key metrics: **Reach**, **Engagement Rate**, **Impressions**, **CTR**, **Conversions**`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-size:12px;display:grid;gap:6px">
  <div style="background:#1877f233;padding:8px;border-radius:4px;border-left:3px solid #1877f2;color:#74b9ff">Facebook — 3B+ users, broad targeting</div>
  <div style="background:#e11d4833;padding:8px;border-radius:4px;border-left:3px solid #e11d48;color:#fd79a8">Instagram — Visual storytelling, Reels</div>
  <div style="background:#0a66c233;padding:8px;border-radius:4px;border-left:3px solid #0a66c2;color:#74b9ff">LinkedIn — B2B, professionals</div>
  <div style="background:#ff000033;padding:8px;border-radius:4px;border-left:3px solid #ff0000;color:#ff7675">YouTube — Video SEO, tutorials</div>
  <div style="background:#010101;padding:8px;border-radius:4px;border-left:3px solid #fff;color:#dfe6e9">TikTok — Short video, Gen Z viral</div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which social media platform is BEST suited for B2B (business-to-business) marketing?",
            options: ["TikTok", "Snapchat", "LinkedIn", "Pinterest"],
            answer: 2,
            explanation: "LinkedIn is the professional networking platform with over 900M users. It's ideal for B2B marketing, recruiting, thought leadership, and reaching decision-makers.",
          },
          {
            type: "quiz",
            question: "What does 'engagement rate' measure on social media?",
            options: ["The number of ads purchased", "How often people interact with your content (likes, shares, comments) relative to reach", "The number of followers gained per day", "The cost of running a campaign"],
            answer: 1,
            explanation: "Engagement Rate = (Interactions / Reach) × 100. It measures how actively audiences interact with your content. High engagement = relevant, valuable content.",
          },
          {
            type: "quiz",
            question: "What is a 'call-to-action' (CTA) in social media marketing?",
            options: ["A phone call with a customer", "A prompt that tells the audience what action to take next", "A type of social media ad format", "A customer complaint response"],
            answer: 1,
            explanation: "A CTA is a directive telling users what to do next: 'Shop Now', 'Sign Up', 'Learn More', 'Subscribe'. Strong CTAs increase conversions significantly.",
          },
          {
            type: "quiz",
            question: "What is 'user-generated content' (UGC) in digital marketing?",
            options: ["Content created by AI tools", "Content created by the brand's marketing team", "Content created by customers or users about a brand", "Content from paid influencers"],
            answer: 2,
            explanation: "UGC is content (photos, reviews, videos) created by real customers. It's highly trusted — 92% of consumers trust UGC over brand content — and is essentially free marketing.",
          },
          {
            type: "quiz",
            question: "Which metric tells you how many UNIQUE people saw your social media post?",
            options: ["Impressions", "Reach", "Click-through rate", "Engagement"],
            answer: 1,
            explanation: "Reach = unique people who saw your content. Impressions = total times your content was displayed (one person can count as multiple impressions if they see it multiple times).",
          },
          {
            type: "quiz",
            question: "What is the primary purpose of using hashtags (#) in social media posts?",
            options: ["To make posts look colorful", "To increase post discoverability and categorize content", "To tag brand competitors", "To add links to other websites"],
            answer: 1,
            explanation: "Hashtags categorize content and make it discoverable to users searching or following that topic. Relevant hashtags can significantly expand your organic reach.",
          },
          {
            type: "quiz",
            question: "A company posts content on social media WITHOUT paying for promotion. This is called:",
            options: ["Paid media", "Organic social media", "Sponsored content", "Native advertising"],
            answer: 1,
            explanation: "Organic social media refers to free content posted without ad spend. Paid social media involves boosting posts or running ad campaigns to reach larger or targeted audiences.",
          },
        ],
      },
      {
        id: "dm-4",
        name: "PPC & Google Ads",
        xp: 225,
        lessons: [
          {
            type: "lesson",
            title: "Pay-Per-Click Advertising",
            content: `**PPC (Pay-Per-Click)** is an online advertising model where you pay only when someone clicks your ad.

**Google Ads** is the largest PPC platform. Ads appear in:
- Search results (top/bottom of Google)
- Display Network (websites, apps, YouTube)
- Shopping tabs
- Gmail

Key concepts:
- **CPC** — Cost Per Click (what you pay per click)
- **CPM** — Cost Per 1,000 Impressions
- **CTR** — Click-Through Rate = Clicks / Impressions × 100
- **Quality Score** — Google's rating of your ad relevance (1–10)
- **Ad Auction** — Google determines which ads to show and at what position`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-size:12px">
  <div style="background:#2d3436;border-radius:8px;padding:12px;margin-bottom:8px">
    <div style="color:#4285F4;font-weight:700;font-size:14px;margin-bottom:4px">🔵 Ad — example.com</div>
    <div style="color:#55efc4;font-size:11px">Buy Premium Shoes Online | Free Shipping</div>
    <div style="color:#888;font-size:10px;margin-top:2px">Best deals on branded shoes. 1000+ styles.</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px">
    <div style="background:#1b2d1b;padding:8px;border-radius:4px;text-align:center">
      <div style="color:#55efc4;font-weight:700">CPC</div>
      <div style="color:#888;font-size:10px">Cost per click</div>
    </div>
    <div style="background:#1b1b2d;padding:8px;border-radius:4px;text-align:center">
      <div style="color:#74b9ff;font-weight:700">CTR</div>
      <div style="color:#888;font-size:10px">Clicks/Impressions</div>
    </div>
    <div style="background:#2d1b1b;padding:8px;border-radius:4px;text-align:center">
      <div style="color:#fd79a8;font-weight:700">QS</div>
      <div style="color:#888;font-size:10px">Quality Score 1-10</div>
    </div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "What does PPC stand for?",
            options: ["Page Per Click", "Pay-Per-Click", "Promoted Post Campaign", "Paid Promotion Channel"],
            answer: 1,
            explanation: "PPC = Pay-Per-Click. You only pay when someone actually clicks your ad — not when it's just shown (impressions). This makes it a very cost-efficient model.",
          },
          {
            type: "quiz",
            question: "What is 'CTR' (Click-Through Rate) in Google Ads?",
            options: ["The cost of each click on an ad", "The percentage of people who clicked your ad after seeing it", "The total revenue generated from ads", "The number of times an ad was shown"],
            answer: 1,
            explanation: "CTR = (Clicks / Impressions) × 100. Example: 50 clicks from 1,000 impressions = 5% CTR. A higher CTR means your ad is relevant and compelling.",
          },
          {
            type: "quiz",
            question: "What is Google's 'Quality Score' in Google Ads?",
            options: ["The total budget spent on ads", "Google's rating (1–10) of ad relevance, expected CTR, and landing page quality", "The number of competitors bidding on the same keyword", "A score based on number of ad impressions"],
            answer: 1,
            explanation: "Quality Score (1–10) reflects how relevant your keyword, ad copy, and landing page are to the user's search. Higher Quality Score = lower CPC and better ad positions.",
          },
          {
            type: "quiz",
            question: "In Google Ads, what is a 'negative keyword'?",
            options: ["A keyword that performs poorly", "A keyword you add to PREVENT your ad from showing for irrelevant searches", "A keyword your competitors use", "A keyword banned by Google"],
            answer: 1,
            explanation: "Negative keywords block your ads from showing for irrelevant searches. Example: If you sell premium shoes, add 'cheap' as a negative keyword to avoid attracting bargain hunters.",
          },
          {
            type: "quiz",
            question: "Which Google Ads campaign type shows ads on other websites and apps across the internet?",
            options: ["Search Campaign", "Shopping Campaign", "Display Campaign", "Video Campaign"],
            answer: 2,
            explanation: "Display campaigns show banner/image ads across Google's Display Network (millions of websites, apps, YouTube). Search campaigns show text ads on Google search results.",
          },
          {
            type: "quiz",
            question: "What is 'ad rank' in Google Ads?",
            options: ["Your ad's position determined by bid amount alone", "A value calculated using bid, Quality Score, and expected impact of ad extensions", "The number of people who saved your ad", "Google's review rating of your ad content"],
            answer: 1,
            explanation: "Ad Rank = Max Bid × Quality Score + expected ad extension impact. You don't always need to bid the most — a high Quality Score can win better placement at lower cost.",
          },
          {
            type: "quiz",
            question: "What does 'CPM' stand for in online advertising?",
            options: ["Cost Per Month", "Cost Per 1,000 Impressions", "Click Per Minute", "Campaign Performance Metric"],
            answer: 1,
            explanation: "CPM = Cost Per Mille (Latin for thousand) = what you pay per 1,000 ad impressions. It's used for brand awareness campaigns where you want maximum visibility, not just clicks.",
          },
        ],
      },
      {
        id: "dm-5",
        name: "Email Marketing & Analytics",
        xp: 200,
        lessons: [
          {
            type: "lesson",
            title: "Email Marketing",
            content: `**Email marketing** sends targeted messages directly to subscribers' inboxes.

Key metrics:
- **Open Rate** — % who opened the email
- **Click Rate (CTR)** — % who clicked a link
- **Bounce Rate** — % of undelivered emails
- **Unsubscribe Rate** — % who opted out
- **Conversion Rate** — % who completed a goal

Best practices:
- Build an **opt-in** list (never buy lists!)
- Personalize with the recipient's name
- Write compelling **subject lines**
- Optimize for **mobile** devices
- Send at the right **frequency**
- A/B test subject lines and CTAs`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-size:12px">
  <div style="background:#2d3436;border-radius:8px;padding:12px;margin-bottom:10px">
    <div style="color:#888;font-size:10px">FROM: hello@brand.com</div>
    <div style="color:#fdcb6e;font-weight:700;font-size:13px;margin:4px 0">Subject: Your exclusive 30% discount inside 🎁</div>
    <div style="color:#dfe6e9;font-size:11px">Hi Ahmed, we saved this just for you...</div>
    <div style="background:#ff6b35;color:white;padding:6px 14px;border-radius:4px;display:inline-block;margin-top:8px;font-size:11px;font-weight:700">Shop Now →</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
    <div style="background:#1b2d1b;padding:8px;border-radius:4px;text-align:center">
      <div style="color:#55efc4;font-weight:700">Open Rate</div>
      <div style="color:#888;font-size:10px">Avg: 20–25%</div>
    </div>
    <div style="background:#1b1b2d;padding:8px;border-radius:4px;text-align:center">
      <div style="color:#74b9ff;font-weight:700">Click Rate</div>
      <div style="color:#888;font-size:10px">Avg: 2–5%</div>
    </div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "What is 'open rate' in email marketing?",
            options: ["The percentage of emails that bounced", "The percentage of recipients who opened the email", "The number of emails sent in a campaign", "The cost per email delivered"],
            answer: 1,
            explanation: "Open Rate = (Emails Opened / Emails Delivered) × 100. A good open rate is 20–25%. Subject lines are the #1 factor affecting open rates.",
          },
          {
            type: "quiz",
            question: "What is an 'email bounce' in email marketing?",
            options: ["When a subscriber forwards your email", "When an email cannot be delivered to the recipient's inbox", "When a user clicks the unsubscribe link", "When an email lands in the spam folder"],
            answer: 1,
            explanation: "A bounce occurs when an email can't be delivered. Hard bounces = permanent failures (invalid address). Soft bounces = temporary (full inbox). High bounce rates hurt sender reputation.",
          },
          {
            type: "quiz",
            question: "Why should you NEVER purchase an email list for marketing?",
            options: ["It is too expensive", "Purchased lists contain people who never consented — leading to spam complaints, poor ROI, and legal issues", "Email tools don't support imported lists", "You can only email people you've met in person"],
            answer: 1,
            explanation: "Purchased lists = unsolicited email = spam. This violates laws (GDPR, CAN-SPAM), leads to spam complaints, damages sender reputation, and produces terrible results. Always build opt-in lists.",
          },
          {
            type: "quiz",
            question: "What is 'A/B testing' in email marketing?",
            options: ["Testing email on two different devices (A=mobile, B=desktop)", "Sending two versions of an email to different segments to see which performs better", "Sending emails to A-tier and B-tier customers separately", "A method to check spam filters"],
            answer: 1,
            explanation: "A/B testing (split testing) sends version A to one group and version B to another. You test one variable (subject line, CTA, send time) to see which drives better results.",
          },
          {
            type: "lesson",
            title: "Digital Marketing Analytics",
            content: `**Analytics** turns raw data into actionable insights. Key tools:
- **Google Analytics** — website traffic, user behavior
- **Google Search Console** — SEO performance, rankings
- **Facebook Insights** — social media metrics
- **Hotjar** — heatmaps, session recordings

**Key KPIs (Key Performance Indicators):**
| KPI | What it measures |
|-----|-----------------|
| **ROI** | Return on investment |
| **CPA** | Cost per acquisition |
| **LTV** | Lifetime value of a customer |
| **Bounce Rate** | % who leave after one page |
| **Conversion Rate** | % who complete a goal |`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-size:12px">
  <div style="color:#fdcb6e;font-weight:700;margin-bottom:8px">Google Analytics Dashboard</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
    <div style="background:#2d3436;padding:10px;border-radius:4px">
      <div style="color:#888;font-size:10px">Sessions</div>
      <div style="color:#55efc4;font-size:18px;font-weight:700">12,450</div>
      <div style="color:#55efc4;font-size:10px">▲ 14.2%</div>
    </div>
    <div style="background:#2d3436;padding:10px;border-radius:4px">
      <div style="color:#888;font-size:10px">Bounce Rate</div>
      <div style="color:#fd79a8;font-size:18px;font-weight:700">42.1%</div>
      <div style="color:#55efc4;font-size:10px">▼ 3.1%</div>
    </div>
    <div style="background:#2d3436;padding:10px;border-radius:4px">
      <div style="color:#888;font-size:10px">Conversions</div>
      <div style="color:#74b9ff;font-size:18px;font-weight:700">384</div>
      <div style="color:#55efc4;font-size:10px">▲ 22.4%</div>
    </div>
    <div style="background:#2d3436;padding:10px;border-radius:4px">
      <div style="color:#888;font-size:10px">Avg. Session</div>
      <div style="color:#fdcb6e;font-size:18px;font-weight:700">2m 34s</div>
      <div style="color:#55efc4;font-size:10px">▲ 8.7%</div>
    </div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "What does 'conversion rate' mean in digital marketing analytics?",
            options: ["The percentage of website visitors who convert foreign currencies", "The percentage of visitors who complete a desired action (purchase, sign-up, etc.)", "The rate at which your ad budget is spent", "The speed at which a web page loads"],
            answer: 1,
            explanation: "Conversion Rate = (Conversions / Total Visitors) × 100. A 'conversion' is any desired action — a purchase, form submission, download, etc. Optimizing it is called CRO (Conversion Rate Optimization).",
          },
          {
            type: "quiz",
            question: "What does 'bounce rate' mean in Google Analytics?",
            options: ["The percentage of emails that weren't delivered", "The percentage of visitors who leave after viewing only ONE page without interacting", "The rate at which your ads are rejected", "The percentage of users who return to your site"],
            answer: 1,
            explanation: "Bounce rate = visitors who land on a page and leave without any further interaction. High bounce rate may mean irrelevant content, slow loading, or poor UX. Ideally under 50%.",
          },
          {
            type: "quiz",
            question: "What does ROI stand for in marketing?",
            options: ["Rate of Interaction", "Return on Investment", "Revenue Over Impressions", "Range of Influence"],
            answer: 1,
            explanation: "ROI = (Net Profit / Cost of Investment) × 100. In marketing: if you spent $500 on ads and earned $2,000 in revenue, ROI = 300%. It's the ultimate measure of campaign profitability.",
          },
          {
            type: "quiz",
            question: "Which tool would you use to see which keywords your website ranks for in Google search?",
            options: ["Google Analytics", "Google Search Console", "Google Ads", "Google Tag Manager"],
            answer: 1,
            explanation: "Google Search Console shows your site's search performance — which queries bring users to your site, your average position, impressions, and CTR for each keyword.",
          },
          {
            type: "quiz",
            question: "What is 'CPA' in digital marketing?",
            options: ["Cost Per Advertisement", "Click Per Action", "Cost Per Acquisition (cost to acquire one customer)", "Campaign Promotion Average"],
            answer: 2,
            explanation: "CPA = Cost Per Acquisition. It's the average cost to acquire one converting customer. CPA = Total Ad Spend / Number of Conversions. Lower CPA = more efficient campaigns.",
          },
        ],
      },
      {
        id: "dm-6",
        name: "Content & Influencer Marketing",
        xp: 175,
        lessons: [
          {
            type: "lesson",
            title: "Content Marketing Strategy",
            content: `**Content marketing** creates valuable content to attract and retain a clearly defined audience.

**The Content Funnel:**
- **TOFU** (Top of Funnel) — Awareness: Blogs, social posts, videos
- **MOFU** (Middle of Funnel) — Consideration: Case studies, webinars, emails
- **BOFU** (Bottom of Funnel) — Decision: Free trials, demos, testimonials

**Content types:**
- Blog posts & articles
- Infographics
- Podcasts
- Video (YouTube, Reels, TikTok)
- Ebooks & whitepapers
- Webinars

**Key principle:** Provide value FIRST, sell second.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-size:12px">
  <div style="background:#ff6b3533;border:1px solid #ff6b35;border-radius:8px;padding:8px;text-align:center;margin-bottom:4px">
    <div style="color:#ff6b35;font-weight:700">TOFU — Awareness</div>
    <div style="color:#888;font-size:10px">Blog posts, Videos, Social media</div>
  </div>
  <div style="background:#fdcb6e33;border:1px solid #fdcb6e;border-radius:8px;padding:8px;text-align:center;margin-bottom:4px;margin:4px 16px">
    <div style="color:#fdcb6e;font-weight:700">MOFU — Consideration</div>
    <div style="color:#888;font-size:10px">Webinars, Case studies, Emails</div>
  </div>
  <div style="background:#55efc433;border:1px solid #55efc4;border-radius:8px;padding:8px;text-align:center;margin:4px 32px">
    <div style="color:#55efc4;font-weight:700">BOFU — Decision</div>
    <div style="color:#888;font-size:10px">Free trials, Demos, Testimonials</div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "What does 'TOFU' represent in content marketing strategy?",
            options: ["A type of Japanese marketing tactic", "Top of Funnel — content for brand awareness", "Technical Optimization For Users", "Type of Facebook ad unit"],
            answer: 1,
            explanation: "TOFU = Top of Funnel content targets new audiences who may not know your brand yet. Goal is awareness, not selling. Examples: educational blog posts, social media videos, infographics.",
          },
          {
            type: "quiz",
            question: "What type of content is BEST suited for the 'Decision' stage (BOFU) of the marketing funnel?",
            options: ["Educational blog posts about industry topics", "Social media memes and entertaining videos", "Free trials, product demos, and customer testimonials", "General brand awareness YouTube videos"],
            answer: 2,
            explanation: "BOFU content targets people ready to buy. They need confidence — testimonials, reviews, demos, and free trials remove the final hesitation before purchasing.",
          },
          {
            type: "quiz",
            question: "What is influencer marketing?",
            options: ["Marketing through TV celebrities only", "Partnering with people who have large, engaged social media followings to promote products", "Using AI influencers exclusively", "Email marketing to business executives"],
            answer: 1,
            explanation: "Influencer marketing partners with creators who have dedicated audiences. Micro-influencers (10K–100K followers) often have higher engagement than mega-influencers and are more cost-effective.",
          },
          {
            type: "quiz",
            question: "What is a 'micro-influencer' in digital marketing?",
            options: ["An influencer who creates very short content", "An influencer with 1,000–100,000 followers and high niche engagement", "A small business owner who markets themselves", "An influencer who only uses Instagram stories"],
            answer: 1,
            explanation: "Micro-influencers (typically 1K–100K followers) have highly engaged, niche audiences. They often deliver better ROI than celebrities because their recommendations feel authentic and targeted.",
          },
          {
            type: "quiz",
            question: "What is 'evergreen content' in content marketing?",
            options: ["Content about environmental topics", "Content that remains relevant and useful long after it is published", "Content published only in spring", "Content shared exclusively on YouTube"],
            answer: 1,
            explanation: "Evergreen content stays relevant over time — 'How to do X', 'Complete guide to Y'. Unlike trending content that expires, evergreen pieces continuously drive organic traffic for years.",
          },
          {
            type: "quiz",
            question: "What is the main goal of content marketing compared to traditional advertising?",
            options: ["To interrupt the audience with promotional messages", "To provide valuable information that attracts and builds trust with an audience", "To maximize the number of paid ad impressions", "To replicate competitor content strategies"],
            answer: 1,
            explanation: "Content marketing attracts audiences by being genuinely helpful — educating, entertaining, or informing. Unlike interruptive ads, it builds trust and authority over time, driving long-term loyalty.",
          },
        ],
      },
    ],
  },
  {
    id: "jquery",
    name: "jQuery Vault",
    emoji: "💎",
    color: "#0769ad",
    bg: "from-cyan-900 to-teal-950",
    description: "Simplify JavaScript with jQuery magic",
    levels: [
      {
        id: "jquery-1",
        name: "jQuery Basics",
        xp: 150,
        lessons: [
          {
            type: "lesson",
            title: "What is jQuery?",
            content: `jQuery is a **JavaScript library** that makes common tasks much simpler. The slogan: **"Write less, do more"**.

Include it in your HTML:
\`\`\`html
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
\`\`\`

jQuery uses the **\`$\`** symbol:
\`\`\`javascript
// Plain JS
document.getElementById("btn").style.color = "red";

// jQuery — much shorter!
$("#btn").css("color", "red");
\`\`\`

The \`$(document).ready()\` pattern ensures jQuery runs after the page loads.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:12px">
  <div style="color:#608b4e">// Vanilla JS</div>
  <div><span style="color:#9cdcfe">document</span>.<span style="color:#dcdcaa">getElementById</span>(<span style="color:#ce9178">"btn"</span>).<span style="color:#9cdcfe">style</span>.<span style="color:#9cdcfe">color</span> = <span style="color:#ce9178">"red"</span>;</div>
  <br/>
  <div style="color:#608b4e">// jQuery ✨</div>
  <div><span style="color:#dcdcaa">$</span>(<span style="color:#ce9178">"#btn"</span>).<span style="color:#dcdcaa">css</span>(<span style="color:#ce9178">"color"</span>, <span style="color:#ce9178">"red"</span>);</div>
</div>`,
          },
          {
            type: "quiz",
            question: "What symbol does jQuery use as its main identifier?",
            options: ["@", "#", "$", "&"],
            answer: 2,
            explanation: "jQuery uses $ as its alias. $(selector) selects elements. It's technically just jQuery(selector) but $ is the shorthand everyone uses.",
          },
          {
            type: "lesson",
            title: "jQuery Event Handling",
            content: `jQuery makes it super easy to handle user events:

\`\`\`javascript
// Click event
$("#btn").click(function() {
  alert("Button clicked!");
});

// Or using .on() — more flexible
$("#btn").on("click", function() {
  $(this).text("Clicked!");
});

// Common events:
// .click(), .dblclick(), .hover()
// .keypress(), .submit(), .change()
// .mouseover(), .mouseout()
\`\`\`

\`$(this)\` refers to the element that triggered the event.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-family:monospace;font-size:12px">
  <div><span style="color:#dcdcaa">$</span>(<span style="color:#ce9178">"#btn"</span>).<span style="color:#dcdcaa">click</span>(<span style="color:#569cd6">function</span>() {</div>
  <div style="padding-left:16px"><span style="color:#dcdcaa">$</span>(<span style="color:#569cd6">this</span>).<span style="color:#dcdcaa">css</span>(<span style="color:#ce9178">"background"</span>, <span style="color:#ce9178">"green"</span>);</div>
  <div style="padding-left:16px"><span style="color:#dcdcaa">$</span>(<span style="color:#569cd6">this</span>).<span style="color:#dcdcaa">text</span>(<span style="color:#ce9178">"Clicked! ✓"</span>);</div>
  <div>});</div>
</div>`,
          },
          {
            type: "quiz",
            question: "In jQuery event handling, what does $(this) refer to?",
            options: ["The document object", "The element that triggered the event", "The jQuery library itself", "The window object"],
            answer: 1,
            explanation: "$(this) is a jQuery wrapper around the element that fired the event. If you click a button, inside the click handler $(this) = that button.",
          },
          {
            type: "lesson",
            title: "jQuery Effects & Animation",
            content: `jQuery has built-in animation effects:

\`\`\`javascript
// Show/Hide
$("#box").hide();
$("#box").show();
$("#box").toggle(); // toggles between

// Fade effects
$("#box").fadeIn(500);   // 500ms
$("#box").fadeOut(1000);
$("#box").fadeToggle();

// Slide effects
$("#box").slideDown();
$("#box").slideUp();
$("#box").slideToggle();

// Custom animation
$("#box").animate({
  opacity: 0.5,
  width: "200px"
}, 1000);
\`\`\``,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;gap:8px;flex-wrap:wrap">
  <div style="background:#6c5ce7;padding:8px 12px;border-radius:4px;font-size:12px;color:white;font-family:monospace">.hide()</div>
  <div style="background:#00b894;padding:8px 12px;border-radius:4px;font-size:12px;color:white;font-family:monospace">.show()</div>
  <div style="background:#e17055;padding:8px 12px;border-radius:4px;font-size:12px;color:white;font-family:monospace">.fadeIn()</div>
  <div style="background:#0984e3;padding:8px 12px;border-radius:4px;font-size:12px;color:white;font-family:monospace">.slideDown()</div>
  <div style="background:#fd79a8;padding:8px 12px;border-radius:4px;font-size:12px;color:white;font-family:monospace">.animate()</div>
  <div style="background:#fdcb6e;padding:8px 12px;border-radius:4px;font-size:12px;color:#2d3436;font-family:monospace">.toggle()</div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which jQuery method toggles an element between shown and hidden?",
            options: [".toggleShow()", ".showHide()", ".toggle()", ".switch()"],
            answer: 2,
            explanation: ".toggle() is a convenience method — if element is visible it hides it, if hidden it shows it. fadeToggle() and slideToggle() work the same way with animations.",
          },
          {
            type: "lesson",
            title: "jQuery AJAX",
            content: `AJAX lets you **load data without refreshing the page**. jQuery makes AJAX simple:

\`\`\`javascript
// GET request
$.get("data.json", function(data) {
  console.log(data);
});

// POST request
$.post("submit.php", {
  name: "Ahmed",
  email: "a@b.com"
}, function(response) {
  $("#result").html(response);
});

// Full control with $.ajax()
$.ajax({
  url: "api/users",
  method: "GET",
  success: function(data) { ... },
  error: function(err) { ... }
});
\`\`\``,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;font-size:12px">
  <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
    <div style="background:#2d3436;padding:8px;border-radius:4px;color:#74b9ff">Browser</div>
    <div style="color:#fdcb6e">→ $.get() →</div>
    <div style="background:#2d3436;padding:8px;border-radius:4px;color:#55efc4">Server</div>
    <div style="color:#fdcb6e">→ data →</div>
    <div style="background:#2d3436;padding:8px;border-radius:4px;color:#a29bfe">DOM update</div>
  </div>
  <div style="color:#608b4e;font-family:monospace">// No page reload! ✨</div>
</div>`,
          },
          {
            type: "quiz",
            question: "What does AJAX stand for in web development?",
            options: ["Async JavaScript and XML", "Asynchronous JavaScript and XML", "Advanced Java and XML", "Auto JavaScript AJAX"],
            answer: 1,
            explanation: "AJAX = Asynchronous JavaScript and XML. 'Asynchronous' means it runs in the background without blocking the page. Modern AJAX often uses JSON instead of XML.",
          },
        ],
      },
    ],
  },
  {
    id: "autocad",
    name: "AutoCAD Studio",
    emoji: "📐",
    color: "#e0312d",
    bg: "from-red-900 to-slate-950",
    description: "Draft in 2D, model in 3D & master isometric drawing",
    levels: [
      {
        id: "acad-1",
        name: "2D Drafting Basics",
        xp: 150,
        lessons: [
          {
            type: "lesson",
            title: "What is AutoCAD?",
            content: `**AutoCAD** is the world's most popular **CAD (Computer-Aided Design)** software, made by Autodesk. Architects, engineers and designers use it to create precise technical drawings.

AutoCAD works in two main environments:
- **2D Drafting** — flat drawings using X and Y axes (floor plans, circuit layouts)
- **3D Modeling** — solid objects using X, Y and **Z** axes (machine parts, buildings)

You give AutoCAD instructions by typing **commands** (like \`LINE\` or \`CIRCLE\`) or clicking toolbar buttons. Every drawing is built from precise geometry — no freehand guessing!`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px">
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #e0312d">
    <div style="color:#ff6b6b;font-weight:700">2D Drafting</div>
    <div style="color:#aaa">Plans, sections, layouts</div>
  </div>
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #74b9ff">
    <div style="color:#74b9ff;font-weight:700">3D Modeling</div>
    <div style="color:#aaa">Solids, surfaces, meshes</div>
  </div>
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #55efc4">
    <div style="color:#55efc4;font-weight:700">Isometric</div>
    <div style="color:#aaa">2D that looks 3D</div>
  </div>
  <div style="background:#2d3436;padding:10px;border-radius:6px;border-left:3px solid #fdcb6e">
    <div style="color:#fdcb6e;font-weight:700">Dimensioning</div>
    <div style="color:#aaa">Lengths, angles, radii</div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "What does CAD stand for?",
            options: ["Computer-Aided Design", "Creative Art Drawing", "Computer Art Development", "Central Axis Drafting"],
            answer: 0,
            explanation: "CAD = Computer-Aided Design. AutoCAD replaces the traditional drafting board with precise digital geometry.",
          },
          {
            type: "lesson",
            title: "2D Drawing Commands",
            content: `The core 2D drawing tools:

| Command | What it draws |
|---------|---------------|
| \`LINE\` | Straight segments — each one is a SEPARATE object |
| \`PLINE\` | **Polyline** — connected segments that act as ONE object |
| \`CIRCLE\` | A circle (center + radius) |
| \`ARC\` | A curved portion of a circle |
| \`RECTANG\` | A rectangle (it's actually a polyline!) |

**LINE vs POLYLINE** is a classic exam question:
- \`LINE\` → each segment is its own object
- \`PLINE\` → all segments joined as a single object (and can have width & arcs)`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="320" height="120" viewBox="0 0 320 120">
  <text x="20" y="20" fill="#74b9ff" font-size="12" font-weight="bold">LINE (3 separate objects)</text>
  <line x1="20" y1="50" x2="70" y2="30" stroke="#74b9ff" stroke-width="3"/>
  <line x1="76" y1="32" x2="120" y2="55" stroke="#74b9ff" stroke-width="3"/>
  <line x1="126" y1="57" x2="150" y2="30" stroke="#74b9ff" stroke-width="3"/>
  <text x="180" y="20" fill="#55efc4" font-size="12" font-weight="bold">PLINE (1 object)</text>
  <polyline points="185,50 230,30 270,55 300,30" fill="none" stroke="#55efc4" stroke-width="3"/>
  <circle cx="60" cy="90" r="18" fill="none" stroke="#fdcb6e" stroke-width="2.5"/>
  <text x="85" y="95" fill="#fdcb6e" font-size="11">CIRCLE</text>
  <rect x="185" y="75" width="70" height="30" fill="none" stroke="#fd79a8" stroke-width="2.5"/>
  <text x="263" y="95" fill="#fd79a8" font-size="11">RECTANG</text>
</svg></div>`,
          },
          {
            type: "quiz",
            question: "You need to draw a shape where all connected segments behave as ONE single object. Which tool should you use?",
            options: ["2D Lines", "3D Lines", "Polyline", "Extrude"],
            answer: 2,
            explanation: "A Polyline (PLINE) joins all its segments into one single object. The LINE command creates separate objects for each segment, and EXTRUDE is a 3D command.",
          },
          {
            type: "quiz",
            question: "When you draw 4 segments with the LINE command, how many objects do you create?",
            options: ["1 object", "4 separate objects", "2 objects", "It depends on the layer"],
            answer: 1,
            explanation: "LINE creates each segment as its own separate object — 4 segments = 4 objects. Use PLINE if you want them joined as one.",
          },
          {
            type: "fill",
            question: "Type the command that draws a perfectly round closed shape:",
            prefix: "Command: ",
            suffix: " ↵",
            answer: "circle",
            hint: "You define it with a center point and a radius",
          },
          {
            type: "lesson",
            title: "Modify Commands",
            content: `Drawing is only half the job — you also **modify** geometry:

| Command | What it does |
|---------|--------------|
| \`TRIM\` | Cuts away parts of objects at a cutting edge |
| \`EXTEND\` | Lengthens objects to meet a boundary |
| \`OFFSET\` | Creates a **parallel copy** at a set distance |
| \`MIRROR\` | Flips a copy across an axis line |
| \`FILLET\` | Rounds a corner with an arc |
| \`ERASE\` | Deletes objects |

**OFFSET** is used constantly — walls in a floor plan are usually one line offset by the wall thickness!`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="320" height="110" viewBox="0 0 320 110">
  <text x="20" y="18" fill="#55efc4" font-size="12" font-weight="bold">OFFSET</text>
  <line x1="20" y1="40" x2="130" y2="40" stroke="#dfe6e9" stroke-width="3"/>
  <line x1="20" y1="65" x2="130" y2="65" stroke="#55efc4" stroke-width="3" stroke-dasharray="6 4"/>
  <text x="45" y="92" fill="#aaa" font-size="11">parallel copy ↑</text>
  <text x="190" y="18" fill="#fdcb6e" font-size="12" font-weight="bold">FILLET</text>
  <path d="M 190 80 L 190 45 Q 190 30 205 30 L 250 30" fill="none" stroke="#fdcb6e" stroke-width="3"/>
  <text x="255" y="60" fill="#aaa" font-size="11">rounded corner</text>
</svg></div>`,
          },
          {
            type: "quiz",
            question: "Which command creates a parallel copy of a line at a specified distance?",
            options: ["MIRROR", "TRIM", "OFFSET", "EXTEND"],
            answer: 2,
            explanation: "OFFSET creates a parallel duplicate at the distance you type. It's the go-to command for drawing walls, borders and concentric shapes.",
          },
          {
            type: "code_match",
            question: "Match each 2D command to its function:",
            leftLabel: "Command",
            rightLabel: "Function",
            pairs: [
              { code: "LINE", output: "Draws separate straight segments" },
              { code: "PLINE", output: "Connected segments as one object" },
              { code: "TRIM", output: "Cuts objects at a cutting edge" },
              { code: "OFFSET", output: "Parallel copy at a distance" },
            ],
          },
        ],
      },
      {
        id: "acad-2",
        name: "3D Modeling",
        xp: 200,
        lessons: [
          {
            type: "lesson",
            title: "From 2D to 3D — The Z Axis",
            content: `2D drawings live on a flat plane with **X** (width) and **Y** (height) axes. 3D adds the **Z axis** — depth!

3D object types in AutoCAD:
- **Wireframe** — only edges (like a skeleton)
- **Surface** — thin shells with no thickness
- **Solid** — real volume, can calculate mass & weight

**2D Lines vs 3D Lines:**
- A normal \`LINE\` can actually take Z coordinates — making it a line in 3D space
- A **3D Polyline** (\`3DPOLY\`) is a polyline whose vertices can each have different Z values
- A regular \`PLINE\` is always flat on one plane`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="260" height="150" viewBox="0 0 260 150">
  <line x1="60" y1="120" x2="200" y2="120" stroke="#e0312d" stroke-width="3"/>
  <text x="205" y="125" fill="#e0312d" font-size="14" font-weight="bold">X</text>
  <line x1="60" y1="120" x2="60" y2="15" stroke="#55efc4" stroke-width="3"/>
  <text x="52" y="12" fill="#55efc4" font-size="14" font-weight="bold">Y</text>
  <line x1="60" y1="120" x2="145" y2="60" stroke="#74b9ff" stroke-width="3" stroke-dasharray="7 4"/>
  <text x="150" y="55" fill="#74b9ff" font-size="14" font-weight="bold">Z (3D!)</text>
  <circle cx="60" cy="120" r="4" fill="#fdcb6e"/>
  <text x="30" y="140" fill="#fdcb6e" font-size="11">origin (0,0,0)</text>
</svg></div>`,
          },
          {
            type: "quiz",
            question: "Which axis is ADDED when you move from 2D drafting to 3D modeling?",
            options: ["X axis", "Y axis", "Z axis", "W axis"],
            answer: 2,
            explanation: "2D uses X and Y. 3D adds the Z axis for depth/elevation. A 3D point is written as (X, Y, Z).",
          },
          {
            type: "quiz",
            question: "Which type of 3D object has real volume and can be used to calculate mass?",
            options: ["Wireframe", "Surface", "Solid", "Sketch"],
            answer: 2,
            explanation: "Solids have true volume — AutoCAD can compute their mass properties. Wireframes are just edges, surfaces are hollow shells.",
          },
          {
            type: "lesson",
            title: "EXTRUDE & REVOLVE",
            content: `The two classic ways to turn a **closed 2D profile** into a 3D solid:

**EXTRUDE** — pushes a 2D shape along a path (usually straight up), giving it **height**.
\`\`\`
Closed polyline circle → EXTRUDE → 3D cylinder
\`\`\`

**REVOLVE** — spins a 2D profile **around an axis** to create round objects.
\`\`\`
Half-bottle profile → REVOLVE 360° → full 3D bottle
\`\`\`

⚠️ The 2D profile must be **closed** (a closed polyline, circle or region) to make a solid!`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center;gap:24px">
<svg width="300" height="130" viewBox="0 0 300 130">
  <text x="18" y="16" fill="#55efc4" font-size="12" font-weight="bold">EXTRUDE ↑</text>
  <rect x="20" y="90" width="60" height="25" fill="#55efc422" stroke="#55efc4" stroke-width="2"/>
  <polygon points="20,90 35,60 95,60 80,90" fill="#55efc411" stroke="#55efc4" stroke-width="2"/>
  <polygon points="80,90 95,60 95,35 80,65" fill="#55efc433" stroke="#55efc4" stroke-width="2"/>
  <line x1="80" y1="115" x2="95" y2="85" stroke="#55efc4" stroke-width="2"/>
  <text x="170" y="16" fill="#fdcb6e" font-size="12" font-weight="bold">REVOLVE ⟳</text>
  <line x1="200" y1="30" x2="200" y2="115" stroke="#888" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="M 200 40 Q 235 55 220 80 Q 212 100 226 112 L 200 112 Z" fill="#fdcb6e22" stroke="#fdcb6e" stroke-width="2"/>
  <text x="235" y="70" fill="#aaa" font-size="11">profile spins</text>
  <text x="235" y="84" fill="#aaa" font-size="11">around axis</text>
</svg></div>`,
          },
          {
            type: "quiz",
            question: "You drew a closed 2D polyline and want to turn it into a 3D solid by giving it height. Which command do you use?",
            options: ["2D Lines", "3D Lines", "Polyline", "Extrude"],
            answer: 3,
            explanation: "EXTRUDE adds height to a closed 2D profile, turning it into a 3D solid. Lines and polylines are drawing commands — they stay flat.",
          },
          {
            type: "quiz",
            question: "To model a vase by spinning a profile 360° around a center axis, you should use:",
            options: ["EXTRUDE", "REVOLVE", "OFFSET", "TRIM"],
            answer: 1,
            explanation: "REVOLVE rotates a 2D profile around an axis — perfect for round objects like vases, bottles, wheels and shafts.",
          },
          {
            type: "lesson",
            title: "Boolean Operations",
            content: `Combine solids like LEGO with **Boolean operations**:

| Command | Result |
|---------|--------|
| \`UNION\` | Joins two solids into ONE |
| \`SUBTRACT\` | Removes one solid FROM another |
| \`INTERSECT\` | Keeps only the overlapping volume |

Classic example — **drilling a hole**:
1. Draw a box (the part)
2. Draw a cylinder where the hole goes
3. \`SUBTRACT\` the cylinder from the box → a box with a hole! 🕳️`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;gap:10px;justify-content:center;font-size:12px;flex-wrap:wrap">
  <div style="background:#2d3436;padding:10px 14px;border-radius:6px;text-align:center">
    <div style="font-size:20px">🟥 + 🟦</div>
    <div style="color:#55efc4;font-weight:700;margin-top:4px">UNION</div>
    <div style="color:#888">= one solid</div>
  </div>
  <div style="background:#2d3436;padding:10px 14px;border-radius:6px;text-align:center">
    <div style="font-size:20px">🟥 − 🟦</div>
    <div style="color:#fdcb6e;font-weight:700;margin-top:4px">SUBTRACT</div>
    <div style="color:#888">= cut away</div>
  </div>
  <div style="background:#2d3436;padding:10px 14px;border-radius:6px;text-align:center">
    <div style="font-size:20px">🟥 ∩ 🟦</div>
    <div style="color:#74b9ff;font-weight:700;margin-top:4px">INTERSECT</div>
    <div style="color:#888">= overlap only</div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "To cut a round hole through a solid box, you draw a cylinder through it and then use:",
            options: ["UNION", "SUBTRACT", "INTERSECT", "EXTEND"],
            answer: 1,
            explanation: "SUBTRACT removes the cylinder's volume from the box, leaving a hole. UNION would weld them together instead.",
          },
          {
            type: "fill",
            question: "Type the command that adds height to a closed 2D profile to create a solid:",
            prefix: "Command: ",
            suffix: " ↵",
            answer: "extrude",
            hint: "It 'pushes' the shape upward",
          },
          {
            type: "code_match",
            question: "Match each 3D command to its function:",
            leftLabel: "Command",
            rightLabel: "Function",
            pairs: [
              { code: "EXTRUDE", output: "2D profile + height = solid" },
              { code: "REVOLVE", output: "Spin a profile around an axis" },
              { code: "UNION", output: "Join solids into one" },
              { code: "SUBTRACT", output: "Remove one solid from another" },
            ],
          },
        ],
      },
      {
        id: "acad-3",
        name: "Isometric Drawing",
        xp: 175,
        lessons: [
          {
            type: "lesson",
            title: "What is Isometric Drawing?",
            content: `An **isometric drawing** is a **2D drawing that LOOKS 3D**. It shows three faces of an object at once — but there is no real Z axis!

Key facts:
- The receding axes are drawn at **30° from horizontal**
- The three axes are **120° apart** from each other
- You enable it with **ISODRAFT** (or Snap style → Isometric)
- There are 3 drawing planes: **Isoplane Left, Top, Right**
- Press **F5** to cycle between the isoplanes

Isometric ≠ 3D modeling. It's a drafting *illusion* used for piping diagrams, furniture assembly sheets, and exploded views.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="240" height="190" viewBox="0 0 240 190">
  <polygon points="120,15 190,50 120,85 50,50" fill="#e0312d22" stroke="#ff6b6b" stroke-width="2"/>
  <text x="108" y="55" fill="#ff6b6b" font-size="11" font-weight="bold">TOP</text>
  <polygon points="50,50 120,85 120,165 50,130" fill="#74b9ff18" stroke="#74b9ff" stroke-width="2"/>
  <text x="70" y="115" fill="#74b9ff" font-size="11" font-weight="bold">LEFT</text>
  <polygon points="190,50 120,85 120,165 190,130" fill="#55efc418" stroke="#55efc4" stroke-width="2"/>
  <text x="142" y="115" fill="#55efc4" font-size="11" font-weight="bold">RIGHT</text>
  <line x1="10" y1="180" x2="70" y2="180" stroke="#666" stroke-width="1.5"/>
  <line x1="10" y1="180" x2="62" y2="150" stroke="#fdcb6e" stroke-width="1.5"/>
  <text x="72" y="168" fill="#fdcb6e" font-size="11">30°</text>
</svg></div>`,
          },
          {
            type: "quiz",
            question: "In an isometric drawing, the receding axes are drawn at what angle from the horizontal?",
            options: ["30°", "45°", "60°", "90°"],
            answer: 0,
            explanation: "Isometric axes are at 30° from horizontal. That's what makes the three visible faces equal — 'iso' means equal, 'metric' means measure.",
          },
          {
            type: "quiz",
            question: "An isometric drawing is actually…",
            options: ["A true 3D model with a Z axis", "A 2D drawing that appears 3D", "A rendered photograph", "A surface model"],
            answer: 1,
            explanation: "Isometric drawings are flat 2D geometry drawn at special angles to LOOK 3D. There is no real depth — you can't orbit around it!",
          },
          {
            type: "quiz",
            question: "Which function key cycles between Isoplane Left, Top and Right?",
            options: ["F1", "F3", "F5", "F8"],
            answer: 2,
            explanation: "F5 toggles the current isoplane (Left → Top → Right). F8 is Ortho, F3 is Object Snap, F1 is Help.",
          },
          {
            type: "quiz",
            question: "The three isometric axes are separated from each other by what angle?",
            options: ["90°", "100°", "120°", "180°"],
            answer: 2,
            explanation: "The three axes divide the full 360° equally: 360 ÷ 3 = 120° between each pair of axes.",
          },
          {
            type: "lesson",
            title: "Isometric Circles (Isocircles)",
            content: `A circle drawn on an isometric plane doesn't look round — it looks like an **ellipse**!

To draw one:
1. Turn on isometric snap (\`ISODRAFT\`)
2. Press **F5** until you're on the correct isoplane
3. Run the \`ELLIPSE\` command
4. Choose the **Isocircle** option
5. Pick the center and radius — AutoCAD draws the correctly tilted ellipse

⚠️ The **Isocircle** option only appears inside the ELLIPSE command **when isometric snap is ON**.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center;align-items:center;gap:24px">
<svg width="280" height="110" viewBox="0 0 280 110">
  <circle cx="55" cy="55" r="35" fill="none" stroke="#74b9ff" stroke-width="2.5"/>
  <text x="30" y="105" fill="#74b9ff" font-size="11">normal circle</text>
  <text x="115" y="60" fill="#fdcb6e" font-size="16">→</text>
  <ellipse cx="200" cy="55" rx="42" ry="24" fill="none" stroke="#55efc4" stroke-width="2.5" transform="rotate(-30 200 55)"/>
  <text x="165" y="105" fill="#55efc4" font-size="11">isocircle (ellipse)</text>
</svg></div>`,
          },
          {
            type: "quiz",
            question: "Which command is used to draw an isocircle on an isometric plane?",
            options: ["CIRCLE", "ELLIPSE", "ARC", "DONUT"],
            answer: 1,
            explanation: "Isocircles are drawn with the ELLIPSE command using its Isocircle option (available when isometric snap is on). A circle on an iso plane appears as an ellipse.",
          },
          {
            type: "code_match",
            question: "Match each isometric term to its meaning:",
            leftLabel: "Term",
            rightLabel: "Meaning",
            pairs: [
              { code: "F5", output: "Cycles between isoplanes" },
              { code: "Isoplane Top", output: "Draw on the top face" },
              { code: "Isocircle", output: "Circle shown as an ellipse" },
              { code: "30°", output: "Angle of isometric axes" },
            ],
          },
        ],
      },
      {
        id: "acad-4",
        name: "Dimensions, Angles & Lengths",
        xp: 225,
        lessons: [
          {
            type: "lesson",
            title: "Dimensioning & Angle Rules",
            content: `**Dimensions** tell the manufacturer the exact sizes. Key commands:
- \`DIMLINEAR\` — straight lengths
- \`DIMANGULAR\` — angles
- \`DIMRADIUS\` / \`DIMDIAMETER\` — circles and arcs

**Angle rules you must know:**
- A **straight line** = \`180°\` (a straight angle)
- A **right angle** = \`90°\`
- A **full circle** = \`360°\`
- Angles on one side of a straight line **add up to 180°**
- The three angles inside any triangle **add up to 180°**

So if a 180° angle is cut into two parts and one part is known, the other part = **180 − known part**.`,
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="320" height="120" viewBox="0 0 320 120">
  <line x1="20" y1="95" x2="150" y2="95" stroke="#dfe6e9" stroke-width="3"/>
  <line x1="85" y1="95" x2="85" y2="25" stroke="#dfe6e9" stroke-width="3"/>
  <rect x="85" y="77" width="18" height="18" fill="none" stroke="#55efc4" stroke-width="2"/>
  <text x="108" y="72" fill="#55efc4" font-size="13" font-weight="bold">90°</text>
  <line x1="185" y1="95" x2="305" y2="95" stroke="#dfe6e9" stroke-width="3"/>
  <path d="M 215 95 A 30 30 0 0 1 275 95" fill="none" stroke="#fdcb6e" stroke-width="2"/>
  <text x="225" y="55" fill="#fdcb6e" font-size="13" font-weight="bold">180°</text>
  <circle cx="245" cy="95" r="4" fill="#e0312d"/>
</svg></div>`,
          },
          {
            type: "quiz",
            question: "A straight angle of 180° is cut into two parts by a ray. One part measures 24°. What is the second angle?",
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="320" height="140" viewBox="0 0 320 140">
  <line x1="20" y1="115" x2="300" y2="115" stroke="#dfe6e9" stroke-width="3"/>
  <line x1="160" y1="115" x2="260" y2="70" stroke="#ff6b6b" stroke-width="3"/>
  <circle cx="160" cy="115" r="4" fill="#e0312d"/>
  <path d="M 202 115 A 42 42 0 0 0 198 98" fill="none" stroke="#55efc4" stroke-width="2"/>
  <text x="210" y="103" fill="#55efc4" font-size="14" font-weight="bold">24°</text>
  <path d="M 100 115 A 60 60 0 0 0 215 91" fill="none" stroke="#fdcb6e" stroke-width="2"/>
  <text x="92" y="72" fill="#fdcb6e" font-size="16" font-weight="bold">x° = ?</text>
</svg></div>`,
            options: ["156°", "146°", "166°", "204°"],
            answer: 0,
            explanation: "Angles on a straight line add up to 180°. So x = 180 − 24 = 156°.",
          },
          {
            type: "quiz",
            question: "A right angle (90°) is divided into two angles. One is 35°. Find the other angle.",
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="240" height="160" viewBox="0 0 240 160">
  <line x1="40" y1="130" x2="220" y2="130" stroke="#dfe6e9" stroke-width="3"/>
  <line x1="40" y1="130" x2="40" y2="20" stroke="#dfe6e9" stroke-width="3"/>
  <line x1="40" y1="130" x2="140" y2="60" stroke="#ff6b6b" stroke-width="3"/>
  <circle cx="40" cy="130" r="4" fill="#e0312d"/>
  <path d="M 85 130 A 45 45 0 0 0 77 104" fill="none" stroke="#55efc4" stroke-width="2"/>
  <text x="92" y="118" fill="#55efc4" font-size="13" font-weight="bold">35°</text>
  <path d="M 89 96 A 60 60 0 0 0 40 70" fill="none" stroke="#fdcb6e" stroke-width="2"/>
  <text x="52" y="55" fill="#fdcb6e" font-size="15" font-weight="bold">x° = ?</text>
</svg></div>`,
            options: ["65°", "45°", "55°", "35°"],
            answer: 2,
            explanation: "The two parts of a right angle add up to 90°. So x = 90 − 35 = 55°.",
          },
          {
            type: "quiz",
            question: "The total length of the part is 120 mm. The left segment measures 45 mm. What is the unknown length x?",
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="340" height="130" viewBox="0 0 340 130">
  <rect x="30" y="45" width="280" height="28" fill="#74b9ff11" stroke="#dfe6e9" stroke-width="2"/>
  <line x1="135" y1="45" x2="135" y2="73" stroke="#dfe6e9" stroke-width="2"/>
  <line x1="30" y1="25" x2="310" y2="25" stroke="#74b9ff" stroke-width="1.5"/>
  <line x1="30" y1="18" x2="30" y2="40" stroke="#74b9ff" stroke-width="1.5"/>
  <line x1="310" y1="18" x2="310" y2="40" stroke="#74b9ff" stroke-width="1.5"/>
  <text x="150" y="19" fill="#74b9ff" font-size="13" font-weight="bold">120 mm</text>
  <line x1="30" y1="95" x2="135" y2="95" stroke="#55efc4" stroke-width="1.5"/>
  <text x="65" y="113" fill="#55efc4" font-size="13" font-weight="bold">45 mm</text>
  <line x1="135" y1="95" x2="310" y2="95" stroke="#fdcb6e" stroke-width="1.5"/>
  <text x="200" y="113" fill="#fdcb6e" font-size="14" font-weight="bold">x = ?</text>
</svg></div>`,
            options: ["85 mm", "75 mm", "65 mm", "80 mm"],
            answer: 1,
            explanation: "The segments must add up to the total: x = 120 − 45 = 75 mm.",
          },
          {
            type: "quiz",
            question: "A 200 mm shaft is divided into three sections: 80 mm, x, and 40 mm. Find x.",
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="340" height="130" viewBox="0 0 340 130">
  <rect x="30" y="45" width="280" height="28" fill="#55efc411" stroke="#dfe6e9" stroke-width="2"/>
  <line x1="142" y1="45" x2="142" y2="73" stroke="#dfe6e9" stroke-width="2"/>
  <line x1="254" y1="45" x2="254" y2="73" stroke="#dfe6e9" stroke-width="2"/>
  <line x1="30" y1="25" x2="310" y2="25" stroke="#74b9ff" stroke-width="1.5"/>
  <text x="148" y="19" fill="#74b9ff" font-size="13" font-weight="bold">200 mm</text>
  <text x="65" y="113" fill="#55efc4" font-size="13" font-weight="bold">80</text>
  <text x="185" y="113" fill="#fdcb6e" font-size="14" font-weight="bold">x = ?</text>
  <text x="272" y="113" fill="#55efc4" font-size="13" font-weight="bold">40</text>
  <line x1="30" y1="95" x2="142" y2="95" stroke="#55efc4" stroke-width="1.5"/>
  <line x1="142" y1="95" x2="254" y2="95" stroke="#fdcb6e" stroke-width="1.5"/>
  <line x1="254" y1="95" x2="310" y2="95" stroke="#55efc4" stroke-width="1.5"/>
</svg></div>`,
            options: ["70 mm", "90 mm", "80 mm", "100 mm"],
            answer: 2,
            explanation: "All sections add to the total: 80 + x + 40 = 200, so x = 200 − 120 = 80 mm.",
          },
          {
            type: "quiz",
            question: "In the triangle below, two angles are 60° and 70°. What is the third angle x?",
            visual: `<div style="background:#1e1e2e;padding:16px;border-radius:8px;display:flex;justify-content:center">
<svg width="280" height="160" viewBox="0 0 280 160">
  <polygon points="30,140 250,140 170,30" fill="#fdcb6e0d" stroke="#dfe6e9" stroke-width="2.5"/>
  <text x="52" y="130" fill="#55efc4" font-size="14" font-weight="bold">60°</text>
  <text x="203" y="130" fill="#74b9ff" font-size="14" font-weight="bold">70°</text>
  <text x="152" y="62" fill="#fdcb6e" font-size="15" font-weight="bold">x = ?</text>
</svg></div>`,
            options: ["40°", "50°", "60°", "30°"],
            answer: 1,
            explanation: "Triangle angles always add up to 180°. So x = 180 − 60 − 70 = 50°.",
          },
          {
            type: "fill",
            question: "Angles on one side of a straight line always add up to ___ degrees:",
            prefix: "24° + 156° = ",
            suffix: "°",
            answer: "180",
            hint: "A straight angle — half of a full circle (360°)",
          },
          {
            type: "code_match",
            question: "Match each angle fact to its value:",
            leftLabel: "Angle",
            rightLabel: "Value",
            pairs: [
              { code: "Right angle", output: "90°" },
              { code: "Straight angle", output: "180°" },
              { code: "Full circle", output: "360°" },
              { code: "Isometric axis", output: "30° from horizontal" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "it-hardware",
    course: "it-foundation",
    name: "Hardware Hub",
    emoji: "🖥️",
    color: "#38bdf8",
    bg: "from-sky-900 to-slate-950",
    description: "Know every physical part of a computer and what it does",
    levels: [
      {
        id: "ith-1",
        name: "Computer & Hardware Basics",
        xp: 50,
        lessons: [
          {
            type: "lesson",
            title: "What is a Computer?",
            content: `A **computer** is an electronic machine that takes **input**, **processes** it, stores it, and gives **output**.

Every computer follows the same simple cycle — the **IPO cycle**:

1. **Input** → you give data (typing, clicking, speaking)
2. **Process** → the CPU works on the data
3. **Storage** → data is saved in memory or on disk
4. **Output** → you see the result (screen, printer, speaker)

A computer is made of two things working together:
- **Hardware** → the parts you can *touch* (monitor, keyboard, CPU)
- **Software** → the programs you can *use but not touch* (Windows, MS Word)`,
            visual: `<div style="background:#0f172a;padding:18px;border-radius:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
  <div style="text-align:center;flex:1;min-width:80px"><div style="font-size:28px">⌨️</div><div style="color:#38bdf8;font-size:12px;font-weight:700">INPUT</div><div style="color:#94a3b8;font-size:10px">Keyboard, Mouse</div></div>
  <div style="color:#64748b;font-size:20px">→</div>
  <div style="text-align:center;flex:1;min-width:80px"><div style="font-size:28px">🧠</div><div style="color:#a855f7;font-size:12px;font-weight:700">PROCESS</div><div style="color:#94a3b8;font-size:10px">CPU</div></div>
  <div style="color:#64748b;font-size:20px">→</div>
  <div style="text-align:center;flex:1;min-width:80px"><div style="font-size:28px">💾</div><div style="color:#f59e0b;font-size:12px;font-weight:700">STORAGE</div><div style="color:#94a3b8;font-size:10px">RAM, Hard Disk</div></div>
  <div style="color:#64748b;font-size:20px">→</div>
  <div style="text-align:center;flex:1;min-width:80px"><div style="font-size:28px">🖥️</div><div style="color:#22c55e;font-size:12px;font-weight:700">OUTPUT</div><div style="color:#94a3b8;font-size:10px">Monitor, Printer</div></div>
</div>`,
          },
          {
            type: "quiz",
            question: "Hardware is best described as:",
            options: [
              "The programs installed on a computer",
              "The physical parts of a computer you can touch",
              "The internet connection",
              "The data saved in a file",
            ],
            answer: 1,
            explanation: "Hardware = the physical, touchable parts (monitor, CPU, keyboard). Software = the instructions/programs that run on that hardware.",
          },
          {
            type: "lesson",
            title: "Inside the System Unit",
            content: `The **system unit** (the box / cabinet) holds the most important hardware:

| Part | Job |
|------|-----|
| **CPU** | The "brain" — does all calculations |
| **Motherboard** | The main board everything plugs into |
| **RAM** | Temporary working memory (erased on shutdown) |
| **Hard Disk / SSD** | Permanent storage for files & programs |
| **SMPS / Power Supply** | Converts wall power for the parts |
| **GPU** | Handles graphics, games and video |
| **Cooling Fan** | Keeps the parts from overheating |

**CPU** stands for **Central Processing Unit**. Its speed is measured in **GHz** (gigahertz) — higher GHz means faster processing.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;border:1px solid #334155">
  <div style="color:#94a3b8;font-size:11px;margin-bottom:10px;text-transform:uppercase;letter-spacing:1px">System Unit</div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px">
    <div style="background:#1e293b;border:1px solid #a855f7;border-radius:6px;padding:10px;text-align:center"><div style="font-size:20px">🧠</div><div style="color:#a855f7;font-size:12px;font-weight:700">CPU</div><div style="color:#64748b;font-size:10px">Brain</div></div>
    <div style="background:#1e293b;border:1px solid #38bdf8;border-radius:6px;padding:10px;text-align:center"><div style="font-size:20px">🔲</div><div style="color:#38bdf8;font-size:12px;font-weight:700">Motherboard</div><div style="color:#64748b;font-size:10px">Main board</div></div>
    <div style="background:#1e293b;border:1px solid #22c55e;border-radius:6px;padding:10px;text-align:center"><div style="font-size:20px">📊</div><div style="color:#22c55e;font-size:12px;font-weight:700">RAM</div><div style="color:#64748b;font-size:10px">Temporary</div></div>
    <div style="background:#1e293b;border:1px solid #f59e0b;border-radius:6px;padding:10px;text-align:center"><div style="font-size:20px">💽</div><div style="color:#f59e0b;font-size:12px;font-weight:700">Hard Disk</div><div style="color:#64748b;font-size:10px">Permanent</div></div>
    <div style="background:#1e293b;border:1px solid #ef4444;border-radius:6px;padding:10px;text-align:center"><div style="font-size:20px">🔌</div><div style="color:#ef4444;font-size:12px;font-weight:700">SMPS</div><div style="color:#64748b;font-size:10px">Power</div></div>
    <div style="background:#1e293b;border:1px solid #ec4899;border-radius:6px;padding:10px;text-align:center"><div style="font-size:20px">🎮</div><div style="color:#ec4899;font-size:12px;font-weight:700">GPU</div><div style="color:#64748b;font-size:10px">Graphics</div></div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which part is called the 'brain' of the computer?",
            options: ["RAM", "Hard Disk", "CPU", "Monitor"],
            answer: 2,
            explanation: "The CPU (Central Processing Unit) executes instructions and does all the calculations — that is why it is called the brain.",
          },
          {
            type: "fill",
            question: "Complete the full form of CPU:",
            prefix: "Central ",
            suffix: " Unit",
            answer: "processing",
            hint: "It's the unit that *processes* your data",
          },
          {
            type: "lesson",
            title: "RAM vs ROM vs Hard Disk",
            content: `Students mix these up all the time. Here is the clear difference:

**RAM — Random Access Memory**
- **Temporary** memory the computer works in right now
- **Volatile** → everything is lost when power goes off
- More RAM = more programs open smoothly

**ROM — Read Only Memory**
- **Permanent**, built-in memory set by the manufacturer
- Holds the **BIOS** that starts your computer
- You can read it, but not normally write to it

**Hard Disk / SSD — Secondary Storage**
- **Permanent** storage for Windows, programs, your files
- Keeps data even with the power off
- Much larger (500 GB, 1 TB) but slower than RAM`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:flex;gap:10px;flex-wrap:wrap">
  <div style="flex:1;min-width:130px;background:#1e293b;border-top:3px solid #22c55e;border-radius:6px;padding:12px">
    <div style="color:#22c55e;font-weight:800;font-size:14px">RAM</div>
    <div style="color:#e2e8f0;font-size:12px;margin-top:6px">Temporary ⚡</div>
    <div style="color:#94a3b8;font-size:11px">Lost on shutdown</div>
    <div style="color:#64748b;font-size:11px">4 GB – 32 GB</div>
  </div>
  <div style="flex:1;min-width:130px;background:#1e293b;border-top:3px solid #38bdf8;border-radius:6px;padding:12px">
    <div style="color:#38bdf8;font-weight:800;font-size:14px">ROM</div>
    <div style="color:#e2e8f0;font-size:12px;margin-top:6px">Permanent 🔒</div>
    <div style="color:#94a3b8;font-size:11px">Read only — BIOS</div>
    <div style="color:#64748b;font-size:11px">Very small</div>
  </div>
  <div style="flex:1;min-width:130px;background:#1e293b;border-top:3px solid #f59e0b;border-radius:6px;padding:12px">
    <div style="color:#f59e0b;font-weight:800;font-size:14px">HARD DISK</div>
    <div style="color:#e2e8f0;font-size:12px;margin-top:6px">Permanent 💾</div>
    <div style="color:#94a3b8;font-size:11px">Your files stay</div>
    <div style="color:#64748b;font-size:11px">500 GB – 2 TB</div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "You are typing a document and the electricity suddenly goes off. Which memory loses your unsaved work?",
            options: ["ROM", "RAM", "Hard Disk", "Pen Drive"],
            answer: 1,
            explanation: "RAM is volatile — it needs constant power. Unsaved work lives in RAM, so it disappears. Once you press Save, it is written to the hard disk and is safe.",
          },
          {
            type: "code_match",
            question: "Match each hardware part with its main job:",
            leftLabel: "Part",
            rightLabel: "Job",
            pairs: [
              { code: "CPU", output: "Processes instructions" },
              { code: "RAM", output: "Temporary working memory" },
              { code: "Hard Disk", output: "Permanent file storage" },
              { code: "Motherboard", output: "Connects all components" },
            ],
          },
        ],
      },
      {
        id: "ith-2",
        name: "Input, Output & Storage Devices",
        xp: 50,
        lessons: [
          {
            type: "lesson",
            title: "Input Devices",
            content: `An **input device** sends data **into** the computer.

Common input devices:
- **Keyboard** → type text and commands
- **Mouse** → point, click, drag
- **Scanner** → turns a paper page into a digital image
- **Microphone** → records sound
- **Webcam** → captures video
- **Touch screen** → input *and* output at the same time
- **Barcode reader** → reads product codes in shops
- **Joystick** → gaming control

Easy rule: if it **feeds information to the computer**, it is an input device.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:10px;text-align:center">
  <div><div style="font-size:26px">⌨️</div><div style="color:#38bdf8;font-size:11px">Keyboard</div></div>
  <div><div style="font-size:26px">🖱️</div><div style="color:#38bdf8;font-size:11px">Mouse</div></div>
  <div><div style="font-size:26px">🖨️</div><div style="color:#38bdf8;font-size:11px">Scanner</div></div>
  <div><div style="font-size:26px">🎤</div><div style="color:#38bdf8;font-size:11px">Microphone</div></div>
  <div><div style="font-size:26px">📷</div><div style="color:#38bdf8;font-size:11px">Webcam</div></div>
  <div><div style="font-size:26px">🕹️</div><div style="color:#38bdf8;font-size:11px">Joystick</div></div>
</div>`,
          },
          {
            type: "lesson",
            title: "Output Devices",
            content: `An **output device** shows you the **result** of the computer's work.

Common output devices:
- **Monitor / Screen** → visual output (the most used one)
- **Printer** → prints on paper (called a **hard copy**)
- **Speakers / Headphones** → sound output
- **Projector** → shows the screen on a big wall
- **Plotter** → prints large drawings and maps

Two useful terms:
- **Soft copy** → output on the screen (digital)
- **Hard copy** → output printed on paper`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:10px;text-align:center">
  <div><div style="font-size:26px">🖥️</div><div style="color:#22c55e;font-size:11px">Monitor</div></div>
  <div><div style="font-size:26px">🖨️</div><div style="color:#22c55e;font-size:11px">Printer</div></div>
  <div><div style="font-size:26px">🔊</div><div style="color:#22c55e;font-size:11px">Speakers</div></div>
  <div><div style="font-size:26px">📽️</div><div style="color:#22c55e;font-size:11px">Projector</div></div>
  <div><div style="font-size:26px">🎧</div><div style="color:#22c55e;font-size:11px">Headphones</div></div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which of these is an OUTPUT device?",
            options: ["Scanner", "Keyboard", "Printer", "Microphone"],
            answer: 2,
            explanation: "A printer gives you the result of the computer's work on paper, so it is an output device. Scanner, keyboard and microphone all send data INTO the computer.",
          },
          {
            type: "quiz",
            question: "A touch screen is special because it is:",
            options: [
              "Only an input device",
              "Only an output device",
              "Both an input and an output device",
              "Neither input nor output",
            ],
            answer: 2,
            explanation: "A touch screen displays output AND accepts your touch as input, so it counts as both.",
          },
          {
            type: "lesson",
            title: "Storage Devices & Memory Units",
            content: `Storage keeps your data safe when the power is off.

**Types of storage**
- **Internal**: Hard Disk (HDD), Solid State Drive (SSD)
- **External / Portable**: Pen drive (USB), external HDD, memory card
- **Optical**: CD (700 MB), DVD (4.7 GB)
- **Cloud**: Google Drive, OneDrive — stored on the internet

**Units of memory** (each step is 1024 of the one before):

| Unit | Equals |
|------|--------|
| 8 Bits | 1 Byte |
| 1024 Bytes | 1 KB (Kilobyte) |
| 1024 KB | 1 MB (Megabyte) |
| 1024 MB | 1 GB (Gigabyte) |
| 1024 GB | 1 TB (Terabyte) |

A **bit** is the smallest unit — a single 0 or 1.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px">
  <div style="display:flex;align-items:flex-end;gap:6px;height:120px;margin-top:20px">
    <div style="flex:1;background:linear-gradient(180deg,#38bdf8,#0ea5e9);height:18%;border-radius:4px 4px 0 0;position:relative"><div style="position:absolute;top:-18px;width:100%;text-align:center;color:#38bdf8;font-size:11px">Byte</div></div>
    <div style="flex:1;background:linear-gradient(180deg,#22c55e,#16a34a);height:34%;border-radius:4px 4px 0 0;position:relative"><div style="position:absolute;top:-18px;width:100%;text-align:center;color:#22c55e;font-size:11px">KB</div></div>
    <div style="flex:1;background:linear-gradient(180deg,#eab308,#ca8a04);height:52%;border-radius:4px 4px 0 0;position:relative"><div style="position:absolute;top:-18px;width:100%;text-align:center;color:#eab308;font-size:11px">MB</div></div>
    <div style="flex:1;background:linear-gradient(180deg,#f97316,#ea580c);height:74%;border-radius:4px 4px 0 0;position:relative"><div style="position:absolute;top:-18px;width:100%;text-align:center;color:#f97316;font-size:11px">GB</div></div>
    <div style="flex:1;background:linear-gradient(180deg,#ef4444,#dc2626);height:100%;border-radius:4px 4px 0 0;position:relative"><div style="position:absolute;top:-18px;width:100%;text-align:center;color:#ef4444;font-size:11px">TB</div></div>
  </div>
  <div style="color:#64748b;font-size:11px;text-align:center;margin-top:8px">Each unit is 1024 times the previous one</div>
</div>`,
          },
          {
            type: "fill",
            question: "Complete the memory unit conversion:",
            prefix: "1024 MB = 1 ",
            suffix: " (Gigabyte)",
            answer: "GB",
            hint: "Two letters — the unit used for pen drive and RAM sizes",
          },
          {
            type: "quiz",
            question: "How many bits make 1 byte?",
            options: ["4", "8", "16", "1024"],
            answer: 1,
            explanation: "8 bits = 1 byte. One byte is enough to store a single character like the letter 'A'.",
          },
          {
            type: "code_match",
            question: "Match each device to its category:",
            leftLabel: "Device",
            rightLabel: "Category",
            pairs: [
              { code: "Scanner", output: "Input device" },
              { code: "Projector", output: "Output device" },
              { code: "Pen Drive", output: "Storage device" },
              { code: "Touch Screen", output: "Input + Output" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "it-software",
    course: "it-foundation",
    name: "Software Station",
    emoji: "💿",
    color: "#22c55e",
    bg: "from-emerald-900 to-slate-950",
    description: "System software, applications, the OS and file management",
    levels: [
      {
        id: "its-1",
        name: "Types of Software",
        xp: 50,
        lessons: [
          {
            type: "lesson",
            title: "What is Software?",
            content: `**Software** is a set of instructions that tells the hardware what to do. You can see and use it, but you cannot touch it.

Software is divided into two big families:

**1. System Software** — runs the computer itself
- **Operating System**: Windows, macOS, Linux, Android
- **Device Drivers**: let Windows talk to your printer or mouse
- **Utility Programs**: antivirus, disk cleanup, file compression

**2. Application Software** — helps *you* do a task
- **MS Word** → documents
- **MS Excel** → calculations
- **Chrome** → browsing
- **Photoshop** → editing images
- **VLC** → playing videos

Simple rule: **system software serves the computer, application software serves the user.**`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px">
  <div style="background:#1e293b;border:1px solid #22c55e;border-radius:8px;padding:12px;margin-bottom:8px">
    <div style="color:#22c55e;font-weight:700;font-size:13px;margin-bottom:6px">👤 APPLICATION SOFTWARE</div>
    <div style="color:#94a3b8;font-size:11px">MS Word • Excel • Chrome • Photoshop • Games</div>
  </div>
  <div style="text-align:center;color:#64748b;font-size:16px">▲</div>
  <div style="background:#1e293b;border:1px solid #38bdf8;border-radius:8px;padding:12px;margin-bottom:8px">
    <div style="color:#38bdf8;font-weight:700;font-size:13px;margin-bottom:6px">⚙️ SYSTEM SOFTWARE</div>
    <div style="color:#94a3b8;font-size:11px">Windows / Linux • Drivers • Antivirus • Utilities</div>
  </div>
  <div style="text-align:center;color:#64748b;font-size:16px">▲</div>
  <div style="background:#1e293b;border:1px solid #f59e0b;border-radius:8px;padding:12px">
    <div style="color:#f59e0b;font-weight:700;font-size:13px;margin-bottom:6px">🖥️ HARDWARE</div>
    <div style="color:#94a3b8;font-size:11px">CPU • RAM • Hard Disk • Monitor • Keyboard</div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "MS Excel belongs to which category of software?",
            options: ["System software", "Application software", "Device driver", "Firmware"],
            answer: 1,
            explanation: "MS Excel helps the USER do a task (calculations), so it is application software. Windows, drivers and antivirus are system software.",
          },
          {
            type: "quiz",
            question: "Which one of these is NOT an operating system?",
            options: ["Windows 11", "Linux", "Android", "MS PowerPoint"],
            answer: 3,
            explanation: "MS PowerPoint is an application that runs ON an operating system. Windows, Linux and Android are operating systems.",
          },
          {
            type: "lesson",
            title: "Free, Paid & Open Source",
            content: `Software also comes in different **licence** types:

| Type | Meaning | Example |
|------|---------|---------|
| **Licensed / Paid** | You must buy it | MS Office, Photoshop |
| **Freeware** | Free to use, code is closed | Chrome, VLC |
| **Shareware** | Free trial, then pay | WinRAR, some antivirus |
| **Open Source** | Free + the source code can be edited | Linux, LibreOffice |

Using **pirated** (illegally copied) software is against the law, and it is one of the most common ways computers pick up **viruses**.`,
          },
          {
            type: "fill",
            question: "Complete the name of the most important system software:",
            prefix: "Operating ",
            suffix: " (OS)",
            answer: "system",
            hint: "OS = Operating ______",
          },
          {
            type: "code_match",
            question: "Match each program to its type:",
            leftLabel: "Program",
            rightLabel: "Type",
            pairs: [
              { code: "Windows 11", output: "Operating system" },
              { code: "MS Word", output: "Application software" },
              { code: "Antivirus", output: "Utility software" },
              { code: "Printer driver", output: "Device driver" },
            ],
          },
        ],
      },
      {
        id: "its-2",
        name: "Operating System & Files",
        xp: 50,
        lessons: [
          {
            type: "lesson",
            title: "What the Operating System Does",
            content: `The **Operating System (OS)** is the master program that starts when you switch on the computer. Everything else runs on top of it.

Main jobs of an OS:
- **Booting** → starting the computer
- **File management** → creating, saving, deleting, organising files
- **Memory management** → sharing the RAM between open programs
- **Process management** → running many apps at once (multitasking)
- **Device management** → controlling printer, mouse, USB
- **Security** → passwords, user accounts, permissions
- **User interface** → the desktop, icons and windows you see

Popular operating systems: **Windows, macOS, Linux, Android, iOS**.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px">
  <div style="background:#1e293b;border-left:3px solid #38bdf8;padding:10px;border-radius:4px"><div style="color:#38bdf8;font-size:12px;font-weight:700">🔌 Booting</div><div style="color:#94a3b8;font-size:10px">Starts the PC</div></div>
  <div style="background:#1e293b;border-left:3px solid #22c55e;padding:10px;border-radius:4px"><div style="color:#22c55e;font-size:12px;font-weight:700">📁 Files</div><div style="color:#94a3b8;font-size:10px">Save & organise</div></div>
  <div style="background:#1e293b;border-left:3px solid #f59e0b;padding:10px;border-radius:4px"><div style="color:#f59e0b;font-size:12px;font-weight:700">🧠 Memory</div><div style="color:#94a3b8;font-size:10px">Shares the RAM</div></div>
  <div style="background:#1e293b;border-left:3px solid #ec4899;padding:10px;border-radius:4px"><div style="color:#ec4899;font-size:12px;font-weight:700">🔒 Security</div><div style="color:#94a3b8;font-size:10px">Users & passwords</div></div>
</div>`,
          },
          {
            type: "lesson",
            title: "Files, Folders & Extensions",
            content: `A **file** is a single saved item. A **folder** (directory) is a box that holds files and other folders.

The part after the dot in a file name is the **extension** — it tells Windows which program should open the file:

| Extension | File type |
|-----------|-----------|
| \`.docx\` | MS Word document |
| \`.xlsx\` | MS Excel workbook |
| \`.pptx\` | PowerPoint presentation |
| \`.pdf\` | Portable Document Format |
| \`.jpg\` / \`.png\` | Image |
| \`.mp4\` | Video |
| \`.exe\` | Program you can run |
| \`.zip\` | Compressed folder |

Deleted files go to the **Recycle Bin** first, so you can restore them. **Shift + Delete** removes a file permanently, skipping the Recycle Bin.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;font-family:monospace;font-size:12px;line-height:1.9">
  <div style="color:#f59e0b">📁 This PC</div>
  <div style="padding-left:16px;color:#38bdf8">📁 Local Disk (C:)</div>
  <div style="padding-left:32px;color:#38bdf8">📁 Users</div>
  <div style="padding-left:48px;color:#38bdf8">📁 Documents</div>
  <div style="padding-left:64px;color:#e2e8f0">📄 Resume<span style="color:#22c55e">.docx</span></div>
  <div style="padding-left:64px;color:#e2e8f0">📊 Accounts<span style="color:#22c55e">.xlsx</span></div>
  <div style="padding-left:64px;color:#e2e8f0">📽️ Project<span style="color:#22c55e">.pptx</span></div>
  <div style="padding-left:48px;color:#38bdf8">📁 Pictures</div>
  <div style="padding-left:64px;color:#e2e8f0">🖼️ Photo<span style="color:#22c55e">.jpg</span></div>
</div>`,
          },
          {
            type: "quiz",
            question: "A file named report.xlsx will open in which program?",
            options: ["MS Word", "MS Excel", "MS PowerPoint", "Notepad"],
            answer: 1,
            explanation: "The .xlsx extension belongs to MS Excel. .docx = Word, .pptx = PowerPoint.",
          },
          {
            type: "quiz",
            question: "Where does a normally deleted file go first?",
            options: ["It is destroyed instantly", "Recycle Bin", "Downloads folder", "The cloud"],
            answer: 1,
            explanation: "Deleted files wait in the Recycle Bin so you can restore them. Shift + Delete skips the Recycle Bin and deletes permanently.",
          },
          {
            type: "fill",
            question: "Complete the extension of a Word document:",
            prefix: "Resume.",
            suffix: "",
            answer: "docx",
            hint: "Four letters, used by modern MS Word",
          },
          {
            type: "lesson",
            title: "Booting & Common Terms",
            content: `**Booting** = starting the computer so the OS loads into RAM.

- **Cold boot** → starting from a completely off state (press the power button)
- **Warm boot / Restart** → restarting while the computer is already on

Other terms you should know:
- **BIOS** → the first program that runs; it checks the hardware, then loads Windows
- **Desktop** → the main screen with icons and wallpaper
- **Taskbar** → the bar at the bottom with Start, open apps and the clock
- **Icon** → a small picture that represents a file, folder or program
- **Shortcut** → a link that points to a file stored somewhere else
- **Not responding** → a program has stopped replying; close it from **Task Manager (Ctrl + Shift + Esc)**`,
          },
          {
            type: "code_match",
            question: "Match each item to its meaning:",
            leftLabel: "Term",
            rightLabel: "Meaning",
            pairs: [
              { code: "Booting", output: "Starting the computer" },
              { code: "Taskbar", output: "Bar with Start & clock" },
              { code: ".pdf", output: "Portable Document Format" },
              { code: "Recycle Bin", output: "Holds deleted files" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "it-msoffice",
    course: "it-foundation",
    name: "MS Office Suite",
    emoji: "📊",
    color: "#d13438",
    bg: "from-red-900 to-slate-950",
    description: "Word, Excel and PowerPoint from the very first click",
    levels: [
      {
        id: "ito-1",
        name: "MS Office Overview",
        xp: 25,
        lessons: [
          {
            type: "lesson",
            title: "What is Microsoft Office?",
            content: `**Microsoft Office** is a package (suite) of programs used in almost every office, school and shop.

The main programs:

| Program | Icon colour | Used for |
|---------|-------------|----------|
| **MS Word** | Blue | Letters, resumes, reports |
| **MS Excel** | Green | Calculations, data, charts |
| **MS PowerPoint** | Orange/Red | Slide presentations |
| **MS Access** | Dark red | Databases |
| **MS Outlook** | Blue | Email and calendar |

All Office programs share the same layout, so once you learn one, the others feel familiar.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:10px;text-align:center">
  <div style="background:#1e293b;border-bottom:3px solid #2b579a;border-radius:6px;padding:12px"><div style="font-size:24px">📄</div><div style="color:#5b9bd5;font-size:12px;font-weight:700">Word</div><div style="color:#64748b;font-size:10px">.docx</div></div>
  <div style="background:#1e293b;border-bottom:3px solid #217346;border-radius:6px;padding:12px"><div style="font-size:24px">📊</div><div style="color:#22c55e;font-size:12px;font-weight:700">Excel</div><div style="color:#64748b;font-size:10px">.xlsx</div></div>
  <div style="background:#1e293b;border-bottom:3px solid #d24726;border-radius:6px;padding:12px"><div style="font-size:24px">📽️</div><div style="color:#f97316;font-size:12px;font-weight:700">PowerPoint</div><div style="color:#64748b;font-size:10px">.pptx</div></div>
  <div style="background:#1e293b;border-bottom:3px solid #0078d4;border-radius:6px;padding:12px"><div style="font-size:24px">📧</div><div style="color:#38bdf8;font-size:12px;font-weight:700">Outlook</div><div style="color:#64748b;font-size:10px">Email</div></div>
</div>`,
          },
          {
            type: "lesson",
            title: "The Office Screen — Ribbon & Tabs",
            content: `Every Office program uses the same screen parts:

- **Title Bar** → file name at the very top
- **Quick Access Toolbar** → Save, Undo, Redo (top-left)
- **File Tab (Backstage)** → New, Open, Save As, Print, Options
- **Ribbon** → the wide strip of buttons
- **Tabs** → Home, Insert, Page Layout, View…
- **Groups** → boxes inside a tab (Font, Paragraph, Clipboard)
- **Status Bar** → page number, word count, zoom slider

Press **Ctrl + F1** to hide or show the ribbon when you need more space.`,
            visual: `<div style="background:#1e293b;border-radius:10px;overflow:hidden;border:1px solid #334155;font-size:11px">
  <div style="background:#2b579a;color:white;padding:6px 10px;display:flex;justify-content:space-between"><span>💾 ↶ ↷ &nbsp;&nbsp; Document1 — Word</span><span>— ☐ ✕</span></div>
  <div style="background:#334155;color:#cbd5e1;padding:5px 10px;display:flex;gap:12px"><span style="color:#f59e0b;font-weight:700">File</span><span style="color:#fff;border-bottom:2px solid #fff">Home</span><span>Insert</span><span>Design</span><span>Layout</span><span>Review</span><span>View</span></div>
  <div style="background:#475569;padding:10px;display:flex;gap:14px;color:#e2e8f0">
    <span style="border-right:1px solid #64748b;padding-right:14px">📋 Clipboard</span>
    <span style="border-right:1px solid #64748b;padding-right:14px">🅰 Font</span>
    <span style="border-right:1px solid #64748b;padding-right:14px">¶ Paragraph</span>
    <span>🎨 Styles</span>
  </div>
  <div style="background:#f8fafc;height:70px;padding:10px;color:#334155">Your typing area (the document)…</div>
  <div style="background:#334155;color:#94a3b8;padding:4px 10px;display:flex;justify-content:space-between"><span>Page 1 of 1 &nbsp; 12 words</span><span>— 100% +</span></div>
</div>`,
          },
          {
            type: "quiz",
            question: "The wide strip of buttons at the top of every Office program is called the:",
            options: ["Status bar", "Ribbon", "Scroll bar", "Taskbar"],
            answer: 1,
            explanation: "The Ribbon holds the tabs (Home, Insert, View…) and inside each tab are groups of buttons.",
          },
          {
            type: "quiz",
            question: "Which option do you use to save an existing file with a NEW name?",
            options: ["Save", "Save As", "Print", "New"],
            answer: 1,
            explanation: "Save (Ctrl + S) updates the same file. Save As (F12) creates a new copy where you choose the name, folder and file type.",
          },
          {
            type: "code_match",
            question: "Match each Office program to its work:",
            leftLabel: "Program",
            rightLabel: "Best used for",
            pairs: [
              { code: "MS Word", output: "Typing a resume" },
              { code: "MS Excel", output: "Adding a column of numbers" },
              { code: "MS PowerPoint", output: "Making slides" },
              { code: "MS Outlook", output: "Sending email" },
            ],
          },
        ],
      },
      {
        id: "ito-2",
        name: "MS Word",
        xp: 25,
        lessons: [
          {
            type: "lesson",
            title: "Word — Formatting Text",
            content: `**MS Word** is a **word processor** — you use it to type, format and print documents.

The **Home tab** does most of the work:

**Font group**
- Font name and size, **Bold**, *Italic*, Underline
- Font colour, Text highlight, Change Case, Clear formatting

**Paragraph group**
- Align **Left / Center / Right / Justify**
- Bullets and Numbering
- Line spacing (1.0, 1.5, 2.0)
- Increase / decrease indent

**Clipboard group**
- Cut, Copy, Paste and **Format Painter** (copies formatting only — double-click it to apply many times)`,
            visual: `<div style="background:#f8fafc;border-radius:10px;padding:16px;color:#1e293b">
  <div style="text-align:center;font-size:18px;font-weight:800;margin-bottom:4px">CENTERED HEADING</div>
  <div style="text-align:justify;font-size:12px;line-height:1.7">This paragraph is <b>justified</b>, so both edges are straight. Words can be <b>bold</b>, <i>italic</i>, <u>underlined</u> or <span style="background:#fde047">highlighted</span>.</div>
  <ul style="font-size:12px;margin-top:8px;padding-left:20px">
    <li>Bulleted point one</li>
    <li>Bulleted point two</li>
  </ul>
  <div style="text-align:right;font-size:11px;color:#64748b;margin-top:6px">Right aligned signature line</div>
</div>`,
          },
          {
            type: "lesson",
            title: "Word — Insert & Page Layout",
            content: `**Insert tab** — add things to your document:
- **Table** → rows and columns of information
- **Pictures / Shapes / Icons / SmartArt**
- **Header & Footer** → text repeated on every page
- **Page Number**, **Symbol**, **WordArt**
- **Hyperlink** (Ctrl + K)

**Layout / Page Layout tab** — control the paper:
- **Margins** → white space around the page
- **Orientation** → **Portrait** (tall) or **Landscape** (wide)
- **Size** → A4, Letter
- **Columns** → newspaper-style columns
- **Breaks** → start a new page (Ctrl + Enter)

**Review tab** → Spelling & Grammar (**F7**), Word Count, Track Changes.
**Mail Merge** (Mailings tab) → print the same letter for many people with different names and addresses.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:flex;gap:16px;justify-content:center;align-items:flex-end">
  <div style="text-align:center">
    <div style="width:70px;height:95px;background:#f8fafc;border:2px solid #38bdf8;border-radius:3px;margin:0 auto"></div>
    <div style="color:#38bdf8;font-size:11px;margin-top:6px;font-weight:700">Portrait</div>
    <div style="color:#64748b;font-size:10px">Tall — default</div>
  </div>
  <div style="text-align:center">
    <div style="width:95px;height:70px;background:#f8fafc;border:2px solid #f59e0b;border-radius:3px;margin:0 auto"></div>
    <div style="color:#f59e0b;font-size:11px;margin-top:6px;font-weight:700">Landscape</div>
    <div style="color:#64748b;font-size:10px">Wide</div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which tab do you use to insert a table or a picture in MS Word?",
            options: ["Home", "Insert", "View", "Review"],
            answer: 1,
            explanation: "The Insert tab holds Table, Pictures, Shapes, Header & Footer, Page Number and Symbol.",
          },
          {
            type: "quiz",
            question: "A page that is WIDER than it is tall uses which orientation?",
            options: ["Portrait", "Landscape", "Justified", "Margin"],
            answer: 1,
            explanation: "Landscape is wide, Portrait is tall. You change it from the Layout tab → Orientation.",
          },
          {
            type: "fill",
            question: "Complete the tool that copies only the formatting from one text to another:",
            prefix: "Format ",
            suffix: " (the paintbrush icon)",
            answer: "painter",
            hint: "It looks like a paint brush 🖌️",
          },
        ],
      },
      {
        id: "ito-3",
        name: "MS Excel",
        xp: 25,
        lessons: [
          {
            type: "lesson",
            title: "Excel — Cells, Rows & Columns",
            content: `**MS Excel** is a **spreadsheet** program for numbers, lists and calculations.

- **Column** → runs down, named with letters (A, B, C…)
- **Row** → runs across, named with numbers (1, 2, 3…)
- **Cell** → the box where a column and a row meet
- **Cell address** → column letter + row number, e.g. **B4**
- **Range** → a group of cells, written **A1:A10**
- **Worksheet** → one sheet (tabs at the bottom)
- **Workbook** → the whole file, which can hold many worksheets

The **Name Box** (top-left) shows the address of the selected cell. The **Formula Bar** next to it shows what is really inside that cell.`,
            visual: `<div style="background:#f8fafc;border-radius:10px;padding:12px;color:#1e293b;font-size:12px">
  <div style="display:flex;gap:6px;margin-bottom:8px;align-items:center">
    <div style="border:1px solid #94a3b8;background:white;padding:3px 10px;border-radius:3px;font-weight:700">B4</div>
    <div style="color:#64748b">fx</div>
    <div style="border:1px solid #94a3b8;background:white;padding:3px 10px;border-radius:3px;flex:1">=A4*2</div>
  </div>
  <table style="border-collapse:collapse;width:100%;text-align:center">
    <tr style="background:#e2e8f0"><th style="border:1px solid #cbd5e1;padding:4px;width:28px"></th><th style="border:1px solid #cbd5e1;padding:4px">A</th><th style="border:1px solid #cbd5e1;padding:4px;background:#bfdbfe">B</th><th style="border:1px solid #cbd5e1;padding:4px">C</th></tr>
    <tr><td style="border:1px solid #cbd5e1;background:#e2e8f0;font-weight:700">1</td><td style="border:1px solid #cbd5e1;padding:4px">10</td><td style="border:1px solid #cbd5e1;padding:4px">20</td><td style="border:1px solid #cbd5e1;padding:4px"></td></tr>
    <tr><td style="border:1px solid #cbd5e1;background:#e2e8f0;font-weight:700">2</td><td style="border:1px solid #cbd5e1;padding:4px">15</td><td style="border:1px solid #cbd5e1;padding:4px">30</td><td style="border:1px solid #cbd5e1;padding:4px"></td></tr>
    <tr><td style="border:1px solid #cbd5e1;background:#e2e8f0;font-weight:700">3</td><td style="border:1px solid #cbd5e1;padding:4px">25</td><td style="border:1px solid #cbd5e1;padding:4px">50</td><td style="border:1px solid #cbd5e1;padding:4px"></td></tr>
    <tr><td style="border:1px solid #cbd5e1;background:#bfdbfe;font-weight:700">4</td><td style="border:1px solid #cbd5e1;padding:4px">40</td><td style="border:2px solid #217346;padding:4px;background:#dcfce7;font-weight:700">80</td><td style="border:1px solid #cbd5e1;padding:4px"></td></tr>
  </table>
  <div style="color:#64748b;font-size:10px;margin-top:6px">Cell B4 = column B + row 4</div>
</div>`,
          },
          {
            type: "lesson",
            title: "Excel — Formulas & Functions",
            content: `**Every formula in Excel starts with the equals sign \`=\`**. Without it, Excel treats your typing as plain text.

**Basic operators**: \`+\` add, \`-\` subtract, \`*\` multiply, \`/\` divide, \`^\` power

**The 5 functions you must know:**

| Function | What it does | Example |
|----------|--------------|---------|
| \`=SUM()\` | Adds numbers | \`=SUM(A1:A10)\` |
| \`=AVERAGE()\` | Finds the average | \`=AVERAGE(B1:B5)\` |
| \`=MAX()\` | Largest value | \`=MAX(C1:C20)\` |
| \`=MIN()\` | Smallest value | \`=MIN(C1:C20)\` |
| \`=COUNT()\` | Counts number cells | \`=COUNT(A1:A50)\` |

Also very common: \`=IF(A1>50,"Pass","Fail")\` gives one answer when the test is true and another when it is false.

**AutoSum** (Σ on the Home tab, or **Alt + =**) inserts a SUM formula for you.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;font-family:monospace;font-size:13px;line-height:2">
  <div><span style="color:#f59e0b">=SUM(A1:A5)</span> <span style="color:#64748b">→ adds A1, A2, A3, A4, A5</span></div>
  <div><span style="color:#22c55e">=AVERAGE(B2:B9)</span> <span style="color:#64748b">→ the average of B2 to B9</span></div>
  <div><span style="color:#38bdf8">=MAX(C1:C10)</span> <span style="color:#64748b">→ the highest number</span></div>
  <div><span style="color:#ec4899">=IF(D2&gt;=50,"Pass","Fail")</span> <span style="color:#64748b">→ result depends on D2</span></div>
</div>`,
          },
          {
            type: "quiz",
            question: "Every Excel formula must begin with which symbol?",
            options: ["+", "=", "@", "#"],
            answer: 1,
            explanation: "The equals sign = tells Excel 'this is a formula, calculate it'. Without it, Excel just shows your text.",
          },
          {
            type: "quiz",
            question: "Which formula correctly adds all values from cell A1 to A10?",
            options: ["=ADD(A1:A10)", "=SUM(A1-A10)", "=SUM(A1:A10)", "SUM(A1:A10)"],
            answer: 2,
            explanation: "=SUM(A1:A10) — the colon means 'through', and the formula must start with =.",
          },
          {
            type: "fill",
            question: "Complete the formula that finds the average of B2 to B9:",
            prefix: "=",
            suffix: "(B2:B9)",
            answer: "AVERAGE",
            hint: "The function name is the English word for 'mean'",
          },
        ],
      },
      {
        id: "ito-4",
        name: "MS PowerPoint",
        xp: 25,
        lessons: [
          {
            type: "lesson",
            title: "PowerPoint — Slides & Layouts",
            content: `**MS PowerPoint** is used to make **presentations** — a set of **slides** you show on a screen or projector.

Key words:
- **Slide** → one page of the presentation
- **Layout** → the arrangement of boxes on a slide (Title Slide, Title and Content, Blank)
- **Placeholder** → a dotted box where you type text or drop a picture
- **Slide Sorter view** → see all slides as thumbnails and reorder them
- **Notes pane** → private notes only the speaker sees
- **Slide Master** → change the design of ALL slides at once

To add a slide: **Home tab → New Slide**, or press **Ctrl + M**.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:flex;gap:10px">
  <div style="width:70px;display:flex;flex-direction:column;gap:6px">
    <div style="background:#1e293b;border:2px solid #f97316;border-radius:3px;height:38px;font-size:9px;color:#f97316;display:flex;align-items:center;justify-content:center">1</div>
    <div style="background:#1e293b;border:1px solid #475569;border-radius:3px;height:38px;font-size:9px;color:#64748b;display:flex;align-items:center;justify-content:center">2</div>
    <div style="background:#1e293b;border:1px solid #475569;border-radius:3px;height:38px;font-size:9px;color:#64748b;display:flex;align-items:center;justify-content:center">3</div>
  </div>
  <div style="flex:1;background:#f8fafc;border-radius:6px;padding:18px;text-align:center;color:#1e293b">
    <div style="border:2px dashed #94a3b8;padding:10px;font-size:16px;font-weight:800;margin-bottom:8px">Click to add title</div>
    <div style="border:2px dashed #94a3b8;padding:14px;font-size:11px;color:#64748b">Click to add subtitle</div>
  </div>
</div>`,
          },
          {
            type: "lesson",
            title: "PowerPoint — Transitions, Animation & Show",
            content: `Two effects that students always mix up:

- **Transition** → the effect **between two slides** (Fade, Push, Wipe). Found on the **Transitions tab**.
- **Animation** → the effect on **an object inside one slide** (text flying in, a picture appearing). Found on the **Animations tab**.

**Running the show (Slide Show tab):**
- **F5** → start from the **first** slide
- **Shift + F5** → start from the **current** slide
- **Esc** → end the show
- **B** → black screen, **W** → white screen while presenting

Save as **.pptx** to keep editing, or as **.pdf** / **.ppsx** (opens straight into the show) to share.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:flex;gap:10px;flex-wrap:wrap">
  <div style="flex:1;min-width:150px;background:#1e293b;border-left:3px solid #f97316;padding:12px;border-radius:4px">
    <div style="color:#f97316;font-weight:700;font-size:13px">🎞️ TRANSITION</div>
    <div style="color:#cbd5e1;font-size:11px;margin-top:6px">Slide 1 ➜ Slide 2</div>
    <div style="color:#64748b;font-size:10px">Between slides</div>
  </div>
  <div style="flex:1;min-width:150px;background:#1e293b;border-left:3px solid #38bdf8;padding:12px;border-radius:4px">
    <div style="color:#38bdf8;font-weight:700;font-size:13px">✨ ANIMATION</div>
    <div style="color:#cbd5e1;font-size:11px;margin-top:6px">Text ➜ flies in</div>
    <div style="color:#64748b;font-size:10px">Inside one slide</div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "The effect that plays when moving from slide 3 to slide 4 is called a:",
            options: ["Animation", "Transition", "Layout", "Template"],
            answer: 1,
            explanation: "Transitions happen BETWEEN slides. Animations happen to objects (text, images) INSIDE a slide.",
          },
          {
            type: "quiz",
            question: "Which key starts the slide show from the very first slide?",
            options: ["F2", "F5", "F7", "F12"],
            answer: 1,
            explanation: "F5 starts from slide 1. Shift + F5 starts from the slide you are currently on.",
          },
          {
            type: "code_match",
            question: "Match each PowerPoint term to its meaning:",
            leftLabel: "Term",
            rightLabel: "Meaning",
            pairs: [
              { code: "Slide", output: "One page of the show" },
              { code: "Placeholder", output: "Dotted box for content" },
              { code: "Slide Master", output: "Design for all slides" },
              { code: "Ctrl + M", output: "Insert a new slide" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "it-settings",
    course: "it-foundation",
    name: "Settings Control Room",
    emoji: "⚙️",
    color: "#f59e0b",
    bg: "from-amber-900 to-slate-950",
    description: "Control Panel, display, users, network and security settings",
    levels: [
      {
        id: "itc-1",
        name: "Windows Settings & Control Panel",
        xp: 50,
        lessons: [
          {
            type: "lesson",
            title: "Settings vs Control Panel",
            content: `Windows gives you **two** places to change how the computer behaves:

**Settings app** (modern) — open with **Windows key + I**
- System, Bluetooth & devices, Network & internet
- Personalisation, Apps, Accounts
- Time & language, Gaming, Accessibility
- Privacy & security, Windows Update

**Control Panel** (classic) — open by typing *control* in the Start search box
- Programs and Features (uninstall software)
- Devices and Printers
- Date and Time, Region
- Power Options, Mouse, Fonts

Both change the same computer — Settings is the newer, simpler face of it.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px">
  <div style="color:#94a3b8;font-size:11px;margin-bottom:10px">⊞ + I  →  Settings</div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px">
    <div style="background:#1e293b;border:1px solid #334155;border-radius:6px;padding:10px"><span style="font-size:16px">🖥️</span> <span style="color:#e2e8f0;font-size:11px">System</span></div>
    <div style="background:#1e293b;border:1px solid #334155;border-radius:6px;padding:10px"><span style="font-size:16px">📶</span> <span style="color:#e2e8f0;font-size:11px">Network</span></div>
    <div style="background:#1e293b;border:1px solid #334155;border-radius:6px;padding:10px"><span style="font-size:16px">🎨</span> <span style="color:#e2e8f0;font-size:11px">Personalisation</span></div>
    <div style="background:#1e293b;border:1px solid #334155;border-radius:6px;padding:10px"><span style="font-size:16px">📦</span> <span style="color:#e2e8f0;font-size:11px">Apps</span></div>
    <div style="background:#1e293b;border:1px solid #334155;border-radius:6px;padding:10px"><span style="font-size:16px">👤</span> <span style="color:#e2e8f0;font-size:11px">Accounts</span></div>
    <div style="background:#1e293b;border:1px solid #334155;border-radius:6px;padding:10px"><span style="font-size:16px">🔒</span> <span style="color:#e2e8f0;font-size:11px">Privacy</span></div>
    <div style="background:#1e293b;border:1px solid #334155;border-radius:6px;padding:10px"><span style="font-size:16px">🕐</span> <span style="color:#e2e8f0;font-size:11px">Time & language</span></div>
    <div style="background:#1e293b;border:1px solid #334155;border-radius:6px;padding:10px"><span style="font-size:16px">🔄</span> <span style="color:#e2e8f0;font-size:11px">Windows Update</span></div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which shortcut opens the Windows Settings app directly?",
            options: ["Windows + I", "Windows + E", "Windows + D", "Windows + L"],
            answer: 0,
            explanation: "Windows + I opens Settings. Windows + E opens File Explorer, Windows + D shows the Desktop, Windows + L locks the PC.",
          },
          {
            type: "lesson",
            title: "Display, Sound & Personalisation",
            content: `**Display settings** (right-click the desktop → Display settings)
- **Resolution** → how many pixels the screen shows, e.g. 1920 × 1080. Higher resolution = sharper but smaller text.
- **Scale** → makes text and icons bigger (125%, 150%)
- **Orientation** → landscape or portrait
- **Brightness** and **Night light**
- **Multiple displays** → extend or duplicate onto a projector (**Windows + P**)

**Personalisation** (right-click the desktop → Personalise)
- **Background / Wallpaper**
- **Theme**, **Colours**, Light or **Dark mode**
- **Lock screen** and **Screen saver**
- **Taskbar** position and icons

**Sound settings** → choose the output device (speaker or headphones), set the volume, test the microphone.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px">
  <div style="background:#1e293b;border-radius:8px;padding:14px">
    <div style="color:#f59e0b;font-size:12px;font-weight:700;margin-bottom:10px">🖥️ Display settings</div>
    <div style="color:#cbd5e1;font-size:11px;margin-bottom:4px">Display resolution</div>
    <div style="background:#334155;border:1px solid #64748b;border-radius:4px;padding:6px 10px;color:#e2e8f0;font-size:11px;margin-bottom:10px">1920 × 1080 (Recommended) ▾</div>
    <div style="color:#cbd5e1;font-size:11px;margin-bottom:4px">Scale</div>
    <div style="background:#334155;border:1px solid #64748b;border-radius:4px;padding:6px 10px;color:#e2e8f0;font-size:11px;margin-bottom:10px">125% ▾</div>
    <div style="color:#cbd5e1;font-size:11px;margin-bottom:4px">Brightness</div>
    <div style="background:#334155;height:6px;border-radius:3px"><div style="background:#f59e0b;width:65%;height:6px;border-radius:3px"></div></div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "Text and icons look too small on your screen. Which setting fixes that fastest?",
            options: ["Volume", "Scale / Display resolution", "Time zone", "Firewall"],
            answer: 1,
            explanation: "Display settings → Scale (or lowering the resolution) makes everything on screen larger.",
          },
          {
            type: "fill",
            question: "Complete the shortcut that opens the projector / second screen options:",
            prefix: "Windows key + ",
            suffix: "  (Project)",
            answer: "P",
            hint: "P for Project",
          },
          {
            type: "code_match",
            question: "Match each task to the right settings area:",
            leftLabel: "Task",
            rightLabel: "Where to go",
            pairs: [
              { code: "Change wallpaper", output: "Personalisation" },
              { code: "Uninstall a program", output: "Apps / Programs & Features" },
              { code: "Connect to Wi-Fi", output: "Network & internet" },
              { code: "Change screen resolution", output: "Display settings" },
            ],
          },
        ],
      },
      {
        id: "itc-2",
        name: "Users, Network & Security",
        xp: 50,
        lessons: [
          {
            type: "lesson",
            title: "User Accounts",
            content: `Windows lets several people share one computer, each with their own desktop and files.

**Types of account**
- **Administrator** → full control: install software, change system settings, manage other users
- **Standard user** → can use programs and save files, but cannot install software or change system settings
- **Guest / Child account** → limited, controlled access

Set them from **Settings → Accounts → Family & other users**.

**Sign-in options**: password, **PIN**, picture password, fingerprint or face (Windows Hello).

Useful habits:
- **Windows + L** locks the screen when you step away
- Never share your password
- A strong password mixes UPPER case, lower case, numbers and symbols, and is at least 8 characters long`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:flex;gap:10px;flex-wrap:wrap">
  <div style="flex:1;min-width:140px;background:#1e293b;border-top:3px solid #ef4444;border-radius:6px;padding:12px">
    <div style="font-size:20px">👑</div>
    <div style="color:#ef4444;font-weight:700;font-size:13px">Administrator</div>
    <div style="color:#94a3b8;font-size:11px;margin-top:4px">Install software ✔<br/>Change settings ✔<br/>Manage users ✔</div>
  </div>
  <div style="flex:1;min-width:140px;background:#1e293b;border-top:3px solid #38bdf8;border-radius:6px;padding:12px">
    <div style="font-size:20px">👤</div>
    <div style="color:#38bdf8;font-weight:700;font-size:13px">Standard User</div>
    <div style="color:#94a3b8;font-size:11px;margin-top:4px">Use programs ✔<br/>Save files ✔<br/>Install software ✘</div>
  </div>
</div>`,
          },
          {
            type: "quiz",
            question: "Which account type can install new software and change system settings?",
            options: ["Guest", "Standard user", "Administrator", "Child account"],
            answer: 2,
            explanation: "Only an Administrator has full control. Standard users can run programs and save files but cannot install software.",
          },
          {
            type: "lesson",
            title: "Network & Internet Settings",
            content: `Ways to connect a computer to a network:

- **Wi-Fi** → wireless; choose the network name (**SSID**) and type the password
- **Ethernet / LAN** → a cable; usually faster and more stable
- **Hotspot** → share your phone's mobile data with the PC
- **Airplane mode** → switches all wireless off

Terms worth knowing:
- **IP address** → the computer's address on the network (e.g. 192.168.1.5)
- **Router** → the box that shares one internet connection among many devices
- **LAN** → Local Area Network (one office/building) • **WAN** → Wide Area Network (the internet)
- **Bandwidth** → how much data can pass per second (measured in Mbps)

To fix common problems: turn Wi-Fi off and on, restart the router, or run the built-in **Network troubleshooter**.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;text-align:center">
  <div style="color:#22c55e;font-size:26px">🌐</div>
  <div style="color:#94a3b8;font-size:11px">Internet (WAN)</div>
  <div style="color:#475569">│</div>
  <div style="color:#f59e0b;font-size:24px">📡</div>
  <div style="color:#94a3b8;font-size:11px">Router</div>
  <div style="color:#475569">│</div>
  <div style="display:flex;justify-content:center;gap:24px;margin-top:6px">
    <div><div style="font-size:20px">💻</div><div style="color:#64748b;font-size:10px">192.168.1.5</div></div>
    <div><div style="font-size:20px">📱</div><div style="color:#64748b;font-size:10px">192.168.1.6</div></div>
    <div><div style="font-size:20px">🖨️</div><div style="color:#64748b;font-size:10px">192.168.1.7</div></div>
  </div>
  <div style="color:#38bdf8;font-size:11px;margin-top:8px">Local Area Network (LAN)</div>
</div>`,
          },
          {
            type: "quiz",
            question: "The unique address that identifies your computer on a network is the:",
            options: ["URL", "IP address", "SSID", "Password"],
            answer: 1,
            explanation: "The IP address (like 192.168.1.5) identifies your device on the network. SSID is the name of a Wi-Fi network.",
          },
          {
            type: "lesson",
            title: "Security & Maintenance",
            content: `**Threats**
- **Virus** → a harmful program that spreads and damages files
- **Malware / Spyware** → software that steals or watches your data
- **Phishing** → a fake email or website that tricks you into typing your password
- **Ransomware** → locks your files and demands money

**Protection**
- **Antivirus / Windows Security** → scans and removes threats
- **Firewall** → blocks unwanted network traffic
- **Windows Update** → installs security fixes
- **Backup** → keep a copy on an external drive or the cloud
- **User Account Control (UAC)** → the pop-up that asks before a program makes changes

**Keeping the PC healthy**
- **Disk Cleanup** → deletes temporary files
- **Uninstall** unused programs from Apps
- **Task Manager (Ctrl + Shift + Esc)** → close a program that is not responding
- **Restart** regularly — it clears the RAM`,
          },
          {
            type: "fill",
            question: "Complete the shortcut that opens Task Manager directly:",
            prefix: "Ctrl + Shift + ",
            suffix: "",
            answer: "Esc",
            hint: "The key at the very top-left of the keyboard",
          },
          {
            type: "code_match",
            question: "Match each security word to its meaning:",
            leftLabel: "Term",
            rightLabel: "Meaning",
            pairs: [
              { code: "Firewall", output: "Blocks unwanted traffic" },
              { code: "Phishing", output: "Fake site steals passwords" },
              { code: "Backup", output: "Spare copy of your data" },
              { code: "Antivirus", output: "Finds and removes viruses" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "it-shortcuts",
    course: "it-foundation",
    name: "Shortcut Dojo",
    emoji: "⌨️",
    color: "#a855f7",
    bg: "from-purple-900 to-slate-950",
    description: "Windows, Word, Excel and PowerPoint keyboard shortcuts",
    levels: [
      {
        id: "itk-1",
        name: "Windows & General Shortcuts",
        xp: 25,
        lessons: [
          {
            type: "lesson",
            title: "The Universal Shortcuts",
            content: `These work in almost **every** program on Windows — learn these first:

| Shortcut | Action |
|----------|--------|
| **Ctrl + C** | Copy |
| **Ctrl + X** | Cut |
| **Ctrl + V** | Paste |
| **Ctrl + Z** | Undo |
| **Ctrl + Y** | Redo |
| **Ctrl + A** | Select all |
| **Ctrl + S** | Save |
| **Ctrl + P** | Print |
| **Ctrl + F** | Find |
| **Ctrl + N** | New file |
| **Ctrl + O** | Open |
| **Ctrl + W** | Close the window/tab |

Memory trick: **C**opy, **X** looks like scissors (cut), **V** is the arrow pointing down where you paste.`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;font-family:monospace">
  <div style="background:#1e293b;border:1px solid #a855f7;border-radius:6px;padding:10px;text-align:center"><div style="color:#a855f7;font-weight:700;font-size:13px">Ctrl + C</div><div style="color:#94a3b8;font-size:11px">Copy</div></div>
  <div style="background:#1e293b;border:1px solid #a855f7;border-radius:6px;padding:10px;text-align:center"><div style="color:#a855f7;font-weight:700;font-size:13px">Ctrl + X</div><div style="color:#94a3b8;font-size:11px">Cut</div></div>
  <div style="background:#1e293b;border:1px solid #a855f7;border-radius:6px;padding:10px;text-align:center"><div style="color:#a855f7;font-weight:700;font-size:13px">Ctrl + V</div><div style="color:#94a3b8;font-size:11px">Paste</div></div>
  <div style="background:#1e293b;border:1px solid #22c55e;border-radius:6px;padding:10px;text-align:center"><div style="color:#22c55e;font-weight:700;font-size:13px">Ctrl + Z</div><div style="color:#94a3b8;font-size:11px">Undo</div></div>
  <div style="background:#1e293b;border:1px solid #22c55e;border-radius:6px;padding:10px;text-align:center"><div style="color:#22c55e;font-weight:700;font-size:13px">Ctrl + S</div><div style="color:#94a3b8;font-size:11px">Save</div></div>
  <div style="background:#1e293b;border:1px solid #22c55e;border-radius:6px;padding:10px;text-align:center"><div style="color:#22c55e;font-weight:700;font-size:13px">Ctrl + A</div><div style="color:#94a3b8;font-size:11px">Select all</div></div>
</div>`,
          },
          {
            type: "lesson",
            title: "Windows Key Shortcuts",
            content: `The **Windows key (⊞)** controls the system itself:

| Shortcut | Action |
|----------|--------|
| **⊞ (alone)** | Open the Start menu |
| **⊞ + E** | Open File Explorer |
| **⊞ + D** | Show the Desktop |
| **⊞ + L** | Lock the computer |
| **⊞ + I** | Open Settings |
| **⊞ + P** | Projector / second screen |
| **⊞ + R** | Run dialog box |
| **⊞ + Tab** | Task view (all open windows) |
| **⊞ + Shift + S** | Snip a part of the screen |

And a few classics without the Windows key:
- **Alt + Tab** → switch between open programs
- **Alt + F4** → close the current program
- **Ctrl + Shift + Esc** → Task Manager
- **F2** → rename the selected file
- **Delete** → to Recycle Bin • **Shift + Delete** → delete permanently
- **PrtScn** → screenshot the whole screen`,
          },
          {
            type: "quiz",
            question: "Which shortcut UNDOES your last action?",
            options: ["Ctrl + U", "Ctrl + Z", "Ctrl + Y", "Ctrl + D"],
            answer: 1,
            explanation: "Ctrl + Z = Undo. Ctrl + Y redoes what you just undid. (Ctrl + U underlines text in Word.)",
          },
          {
            type: "quiz",
            question: "You want to switch quickly between two open programs. Press:",
            options: ["Alt + Tab", "Ctrl + Tab", "Shift + Tab", "Alt + F4"],
            answer: 0,
            explanation: "Alt + Tab switches between open programs. Alt + F4 would CLOSE the current one.",
          },
          {
            type: "fill",
            question: "Complete the shortcut that locks your computer when you step away:",
            prefix: "Windows key + ",
            suffix: "",
            answer: "L",
            hint: "L for Lock",
          },
          {
            type: "code_match",
            question: "Match each shortcut to its action:",
            leftLabel: "Shortcut",
            rightLabel: "Action",
            pairs: [
              { code: "Ctrl + P", output: "Print" },
              { code: "Windows + E", output: "Open File Explorer" },
              { code: "Alt + F4", output: "Close the program" },
              { code: "F2", output: "Rename a file" },
            ],
          },
        ],
      },
      {
        id: "itk-2",
        name: "MS Word Shortcuts",
        xp: 25,
        lessons: [
          {
            type: "lesson",
            title: "Word — Formatting Shortcuts",
            content: `Formatting without touching the mouse:

| Shortcut | Action |
|----------|--------|
| **Ctrl + B** | **Bold** |
| **Ctrl + I** | *Italic* |
| **Ctrl + U** | Underline |
| **Ctrl + L** | Align left |
| **Ctrl + E** | Align centre |
| **Ctrl + R** | Align right |
| **Ctrl + J** | Justify |
| **Ctrl + ]** | Grow font size |
| **Ctrl + [** | Shrink font size |
| **Ctrl + Shift + C / V** | Copy / paste **formatting** |
| **Ctrl + Spacebar** | Clear formatting |

Memory trick for alignment: **L**eft, **E** for cent**E**r, **R**ight, **J**ustify.`,
            visual: `<div style="background:#f8fafc;border-radius:10px;padding:16px;color:#1e293b;font-size:12px">
  <div style="text-align:left;border-left:3px solid #a855f7;padding-left:8px;margin-bottom:6px">Ctrl + L — this line is aligned left</div>
  <div style="text-align:center;border-left:3px solid #22c55e;padding-left:8px;margin-bottom:6px">Ctrl + E — this line is centred</div>
  <div style="text-align:right;border-left:3px solid #f59e0b;padding-left:8px;margin-bottom:6px">Ctrl + R — this line is aligned right</div>
  <div style="text-align:justify;border-left:3px solid #38bdf8;padding-left:8px">Ctrl + J — this line is justified, which stretches the words so both the left and the right edges line up neatly.</div>
</div>`,
          },
          {
            type: "lesson",
            title: "Word — Moving & Editing Shortcuts",
            content: `Move around a long document fast:

| Shortcut | Action |
|----------|--------|
| **Ctrl + Home** | Jump to the start of the document |
| **Ctrl + End** | Jump to the end |
| **Ctrl + →  /  ←** | Move one word at a time |
| **Ctrl + Enter** | Insert a **page break** |
| **Shift + arrow** | Select text |
| **Ctrl + Shift + →** | Select the next word |
| **Ctrl + F / H** | Find / Find and Replace |
| **Ctrl + K** | Insert a hyperlink |
| **F7** | Spelling and grammar check |
| **F12** | Save As |
| **Ctrl + F2** | Print preview |

Backspace deletes to the **left**, Delete removes to the **right**.`,
          },
          {
            type: "quiz",
            question: "Which shortcut makes the selected text BOLD?",
            options: ["Ctrl + B", "Ctrl + D", "Ctrl + G", "Ctrl + H"],
            answer: 0,
            explanation: "Ctrl + B = Bold, Ctrl + I = Italic, Ctrl + U = Underline. Easy to remember: B for Bold.",
          },
          {
            type: "quiz",
            question: "Ctrl + E in MS Word will:",
            options: ["Erase the text", "Centre the paragraph", "Export the file", "Open the Edit menu"],
            answer: 1,
            explanation: "Ctrl + E centres the paragraph — think of the E in cEntre. Ctrl + L is left, Ctrl + R is right, Ctrl + J is justify.",
          },
          {
            type: "fill",
            question: "Complete the shortcut that starts a brand new page in Word:",
            prefix: "Ctrl + ",
            suffix: "  (Page Break)",
            answer: "Enter",
            hint: "The big key you press at the end of a line",
          },
        ],
      },
      {
        id: "itk-3",
        name: "MS Excel Shortcuts",
        xp: 25,
        lessons: [
          {
            type: "lesson",
            title: "Excel — Moving & Selecting",
            content: `Excel sheets are huge, so shortcuts save real time:

| Shortcut | Action |
|----------|--------|
| **Ctrl + Home** | Jump to cell A1 |
| **Ctrl + End** | Jump to the last used cell |
| **Ctrl + arrow key** | Jump to the edge of the data |
| **Ctrl + Shift + arrow** | Select up to the edge of the data |
| **Ctrl + Space** | Select the whole **column** |
| **Shift + Space** | Select the whole **row** |
| **Ctrl + A** | Select the whole sheet |
| **Ctrl + Page Down / Up** | Next / previous worksheet |
| **F2** | Edit the selected cell |
| **Esc** | Cancel what you are typing |

**Enter** moves down a cell, **Tab** moves right, **Shift + Enter** moves up.`,
            visual: `<div style="background:#f8fafc;border-radius:10px;padding:14px;color:#1e293b;font-size:11px">
  <table style="border-collapse:collapse;width:100%;text-align:center">
    <tr style="background:#e2e8f0"><th style="border:1px solid #cbd5e1;padding:4px;width:26px"></th><th style="border:1px solid #cbd5e1;padding:4px">A</th><th style="border:1px solid #cbd5e1;padding:4px">B</th><th style="border:1px solid #cbd5e1;padding:4px">C</th><th style="border:1px solid #cbd5e1;padding:4px">D</th></tr>
    <tr><td style="border:1px solid #cbd5e1;background:#e2e8f0;font-weight:700">1</td><td style="border:2px solid #217346;background:#dcfce7;padding:5px;font-weight:700">A1</td><td style="border:1px solid #cbd5e1;padding:5px"></td><td style="border:1px solid #cbd5e1;padding:5px"></td><td style="border:1px solid #cbd5e1;padding:5px"></td></tr>
    <tr><td style="border:1px solid #cbd5e1;background:#e2e8f0;font-weight:700">2</td><td style="border:1px solid #cbd5e1;padding:5px"></td><td style="border:1px solid #cbd5e1;padding:5px"></td><td style="border:1px solid #cbd5e1;padding:5px"></td><td style="border:1px solid #cbd5e1;padding:5px"></td></tr>
    <tr><td style="border:1px solid #cbd5e1;background:#e2e8f0;font-weight:700">3</td><td style="border:1px solid #cbd5e1;padding:5px"></td><td style="border:1px solid #cbd5e1;padding:5px"></td><td style="border:1px solid #cbd5e1;padding:5px"></td><td style="border:1px solid #cbd5e1;padding:5px"></td></tr>
  </table>
  <div style="color:#64748b;margin-top:8px">Ctrl + Home always brings you back to A1 ↑</div>
</div>`,
          },
          {
            type: "lesson",
            title: "Excel — Entering & Formatting Data",
            content: `| Shortcut | Action |
|----------|--------|
| **Alt + =** | AutoSum the column above |
| **Ctrl + ;** | Insert today's **date** |
| **Ctrl + Shift + ;** | Insert the current **time** |
| **Ctrl + D** | Fill down from the cell above |
| **Ctrl + R** | Fill right from the cell to the left |
| **Ctrl + 1** | Open the Format Cells box |
| **Ctrl + Shift + $** | Currency format |
| **Ctrl + Shift + %** | Percentage format |
| **Ctrl + Shift + +** | Insert a row/column |
| **Ctrl + -** | Delete a row/column |
| **Alt + Enter** | New line **inside** one cell |
| **F4** | Repeat the last action / lock a cell reference (\$A\$1) |
| **F11** | Create a chart from the selected data |`,
          },
          {
            type: "quiz",
            question: "Which shortcut inserts the AutoSum formula in Excel?",
            options: ["Ctrl + S", "Alt + =", "Ctrl + Shift + A", "F9"],
            answer: 1,
            explanation: "Alt + = inserts =SUM() for the numbers above or to the left of the selected cell.",
          },
          {
            type: "quiz",
            question: "You are typing in a cell and want a second line INSIDE the same cell. Press:",
            options: ["Enter", "Tab", "Alt + Enter", "Ctrl + Enter"],
            answer: 2,
            explanation: "Alt + Enter starts a new line inside the same cell. Plain Enter would move you down to the next cell.",
          },
          {
            type: "fill",
            question: "Complete the shortcut that types today's date into a cell:",
            prefix: "Ctrl + ",
            suffix: "  (semicolon)",
            answer: ";",
            hint: "It is the semicolon key, next to the L key",
          },
        ],
      },
      {
        id: "itk-4",
        name: "PowerPoint Shortcuts & Final Test",
        xp: 25,
        lessons: [
          {
            type: "lesson",
            title: "PowerPoint Shortcuts",
            content: `**While building the presentation**

| Shortcut | Action |
|----------|--------|
| **Ctrl + M** | New slide |
| **Ctrl + D** | Duplicate the selected slide/object |
| **Ctrl + Shift + >** / **<** | Grow / shrink the font |
| **Ctrl + G** | Group objects |
| **Ctrl + Shift + G** | Ungroup |
| **Tab** | Move to the next placeholder |

**While presenting**

| Shortcut | Action |
|----------|--------|
| **F5** | Start from the first slide |
| **Shift + F5** | Start from the current slide |
| **N / Space / →** | Next slide |
| **P / Backspace / ←** | Previous slide |
| **Number + Enter** | Jump straight to that slide |
| **B** | Blank the screen black |
| **W** | Blank the screen white |
| **Esc** | End the show |`,
            visual: `<div style="background:#0f172a;padding:16px;border-radius:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;font-family:monospace">
  <div style="background:#1e293b;border:1px solid #f97316;border-radius:6px;padding:10px;text-align:center"><div style="color:#f97316;font-weight:700;font-size:13px">F5</div><div style="color:#94a3b8;font-size:11px">Start show</div></div>
  <div style="background:#1e293b;border:1px solid #f97316;border-radius:6px;padding:10px;text-align:center"><div style="color:#f97316;font-weight:700;font-size:13px">Shift + F5</div><div style="color:#94a3b8;font-size:11px">From this slide</div></div>
  <div style="background:#1e293b;border:1px solid #a855f7;border-radius:6px;padding:10px;text-align:center"><div style="color:#a855f7;font-weight:700;font-size:13px">Ctrl + M</div><div style="color:#94a3b8;font-size:11px">New slide</div></div>
  <div style="background:#1e293b;border:1px solid #a855f7;border-radius:6px;padding:10px;text-align:center"><div style="color:#a855f7;font-weight:700;font-size:13px">Esc</div><div style="color:#94a3b8;font-size:11px">End show</div></div>
</div>`,
          },
          {
            type: "quiz",
            question: "During a presentation you press B. What happens?",
            options: [
              "The slide goes bold",
              "The screen turns black until you press B again",
              "You go back one slide",
              "The show ends",
            ],
            answer: 1,
            explanation: "B blanks the screen to Black and W blanks it to White — useful when you want the audience to look at you instead of the slide. Press the key again to return.",
          },
          {
            type: "quiz",
            question: "Ctrl + M in PowerPoint inserts a:",
            options: ["Margin", "New slide", "Movie", "Master"],
            answer: 1,
            explanation: "Ctrl + M adds a new slide. Ctrl + D duplicates the slide or object you have selected.",
          },
          {
            type: "quiz",
            question: "FINAL CHECK — Which shortcut works the same way in Word, Excel AND PowerPoint?",
            options: ["Ctrl + S (Save)", "Alt + = (AutoSum)", "F5 (Slide show)", "Ctrl + M (New slide)"],
            answer: 0,
            explanation: "Ctrl + S saves in every Office program (and in most other software too). The other three only work in one program.",
          },
          {
            type: "code_match",
            question: "Final match — which program does each shortcut belong to?",
            leftLabel: "Shortcut",
            rightLabel: "Program",
            pairs: [
              { code: "Alt + =", output: "Excel — AutoSum" },
              { code: "Ctrl + M", output: "PowerPoint — new slide" },
              { code: "Ctrl + J", output: "Word — justify text" },
              { code: "Windows + L", output: "Windows — lock PC" },
            ],
          },
        ],
      },
    ],
  },
];

export function getTotalXP(progress) {
  return Object.values(progress).reduce((sum, w) => sum + (w.xp || 0), 0);
}

export function getLevel(xp) {
  if (xp < 200) return { level: 1, title: "Code Apprentice", next: 200 };
  if (xp < 500) return { level: 2, title: "HTML Warrior", next: 500 };
  if (xp < 900) return { level: 3, title: "Style Mage", next: 900 };
  if (xp < 1400) return { level: 4, title: "JS Ninja", next: 1400 };
  if (xp < 2000) return { level: 5, title: "PHP Knight", next: 2000 };
  if (xp < 2700) return { level: 6, title: "Full Stack Hero", next: 2700 };
  if (xp < 3500) return { level: 7, title: "Marketing Strategist", next: 3500 };
  if (xp < 4400) return { level: 8, title: "Digital Marketing Master", next: 4400 };
  return { level: 9, title: "CAD Grandmaster", next: 4400 };
}

// ── Courses ───────────────────────────────────────────────────────────────
// A course groups several worlds together and is scored out of a fixed number
// of points. Points come from the base `xp` of each completed level, so a
// finished course always lands on exactly `totalPoints` (never more).
export const COURSES = [
  {
    id: "it-foundation",
    name: "IT Foundation",
    emoji: "🖥️",
    color: "#38bdf8",
    tagline: "Basic Computer Course",
    description:
      "Hardware, software, MS Office (Word, Excel, PowerPoint), computer settings and shortcut keys — 5 worlds worth 100 points each.",
    totalPoints: 500,
    worldIds: ["it-hardware", "it-software", "it-msoffice", "it-settings", "it-shortcuts"],
  },
];

export function getCourse(courseId) {
  return COURSES.find((c) => c.id === courseId) || null;
}

export function getCourseWorlds(courseId) {
  return WORLDS.filter((w) => w.course === courseId);
}

// Points earned so far in a course: the base xp of every completed level.
export function getCoursePoints(courseId, progress = {}) {
  return getCourseWorlds(courseId).reduce((sum, world) => {
    const done = progress[world.id]?.completedLevels || [];
    return (
      sum +
      world.levels.reduce((s, lvl) => (done.includes(lvl.id) ? s + lvl.xp : s), 0)
    );
  }, 0);
}

// Max points a world can contribute to its course (100 for each IT Foundation world).
export function getWorldPoints(world) {
  return world.levels.reduce((s, lvl) => s + lvl.xp, 0);
}

export function getCourseStats(courseId, progress = {}) {
  const course = getCourse(courseId);
  if (!course) return null;
  const worlds = getCourseWorlds(courseId);
  const earned = getCoursePoints(courseId, progress);
  const worldsDone = worlds.filter((w) => {
    const done = progress[w.id]?.completedLevels || [];
    return w.levels.every((l) => done.includes(l.id));
  }).length;
  const levelsTotal = worlds.reduce((s, w) => s + w.levels.length, 0);
  const levelsDone = worlds.reduce(
    (s, w) => s + (progress[w.id]?.completedLevels || []).filter((id) => w.levels.some((l) => l.id === id)).length,
    0
  );
  return {
    course,
    worlds,
    earned,
    total: course.totalPoints,
    pct: Math.round((earned / course.totalPoints) * 100),
    worldsDone,
    worldsTotal: worlds.length,
    levelsDone,
    levelsTotal,
    isComplete: worldsDone === worlds.length,
  };
}
