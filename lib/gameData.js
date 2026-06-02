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
  return { level: 6, title: "Full Stack Hero", next: 2000 };
}
