/* ==========================================================================
   CET138 Full Stack Development ePortfolio - Main JavaScript
   Organized by section:
     1. Full Stack Request-Response Simulator (200 / 201 / 401)
     2. Live HTML5 Playground (5 Presets + DOM Node Counter + Reset)
     3. Live CSS3 Box Model Visualizer (with box-sizing toggle)
     4. Bootstrap 5 Form Validation & Breakpoint Detector
     5. JavaScript Runners (1-5) & Interactive DOM Widgets (6-10)
     6. Global Back-to-Top Navigation Helper
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initFullStackDemo();
  initHtmlPlayground();
  initCssPlayground();
  initBootstrapDemo();
  initJsRunners();
  initJsWidgets();
  initBackToTop();
});

/* --------------------------------------------------------------------------
   1. Full Stack Request-Response Journey Simulator
   -------------------------------------------------------------------------- */
function initFullStackDemo() {
  const nodes = [0, 1, 2].map((i) => document.getElementById(`node-${i}`));
  const logEl = document.getElementById("flowLog");
  const getBtn = document.getElementById("flowGetBtn");
  const postBtn = document.getElementById("flowPostBtn");
  const errBtn = document.getElementById("flowErrBtn");
  if (!logEl || !getBtn || !postBtn || !errBtn || nodes.some((n) => !n)) return;
  let activeTimers = [];

  const journeys = {
    GET: [
      { node: 0, text: "1) [Frontend] Sends HTTP GET /api/products (Accept: application/json)" },
      { node: 1, text: "2) [Backend] Express router matches route & validates query parameters" },
      { node: 2, text: "3) [Database] Executes: SELECT id, name, price FROM products LIMIT 2;" },
      { node: 1, text: "4) [Backend] Serialises DB rows to JSON with HTTP 200 OK" },
      { node: 0, text: '5) [Frontend] Renders JSON: [{"id":1,"name":"USB-C Hub","price":29.99}]' }
    ],
    POST: [
      { node: 0, text: '1) [Frontend] Submits POST /api/orders body: {"productId":1,"qty":2}' },
      { node: 1, text: "2) [Backend] Validates auth token, schema & calculates order total" },
      { node: 2, text: "3) [Database] INSERT INTO orders (product_id, qty) VALUES (1, 2);" },
      { node: 1, text: "4) [Backend] Returns HTTP 201 Created with new order ID" },
      { node: 0, text: '5) [Frontend] Displays confirmation: {"orderId":104,"status":"confirmed"}' }
    ],
    ERR401: [
      { node: 0, text: "1) [Frontend] Sends GET /api/admin without valid session/JWT token" },
      { node: 1, text: "2) [Backend] Auth middleware rejects request (Database NOT queried!)" },
      { node: 0, text: '3) [Frontend] Receives HTTP 401 Unauthorized: {"error":"Login required"}' }
    ]
  };

  function runJourney(type) {
    activeTimers.forEach(clearTimeout);
    activeTimers = [];
    nodes.forEach((n) => n.classList.remove("active"));

    const steps = journeys[type];
    const lines = [];

    steps.forEach((step, index) => {
      const timerId = setTimeout(() => {
        nodes.forEach((n) => n.classList.remove("active"));
        nodes[step.node].classList.add("active");
        lines.push(step.text);
        logEl.textContent = lines.join("\n");
      }, index * 520);
      activeTimers.push(timerId);
    });
  }

  getBtn.addEventListener("click", () => runJourney("GET"));
  postBtn.addEventListener("click", () => runJourney("POST"));
  errBtn.addEventListener("click", () => runJourney("ERR401"));
}

/* --------------------------------------------------------------------------
   2. HTML5 Live Playground
   -------------------------------------------------------------------------- */
function initHtmlPlayground() {
  const selectEl = document.getElementById("htmlExample");
  const codeEl = document.getElementById("htmlCode");
  const explainEl = document.getElementById("htmlExplain");
  const countEl = document.getElementById("htmlNodeCount");
  const resetBtn = document.getElementById("htmlResetBtn");
  const previewEl = document.getElementById("htmlPreview");
  if (!selectEl || !codeEl || !explainEl || !countEl || !resetBtn || !previewEl) return;

  const presets = [
    {
      title: "1. Semantic Article & Figure",
      explain: "Uses <article>, <header>, <time>, and <figure>/<figcaption> for meaningful outline.",
      html: `<article>
  <header>
    <h3>Why Semantic HTML Matters</h3>
    <p><small>Published <time datetime="2026-12-07">7 Dec 2026</time></small></p>
  </header>
  <p>Semantic tags help <strong>screen readers</strong> and search engines understand page structure.</p>
  <figure>
    <figcaption>Figure: Document landmarks improve keyboard navigation.</figcaption>
  </figure>
</article>`
    },
    {
      title: "2. Accessible HTML5 Form",
      explain: "Uses <fieldset>, <legend>, <label for>, email/number inputs & required constraints.",
      html: `<form onsubmit="event.preventDefault(); alert('Native HTML5 validation passed!');">
  <fieldset>
    <legend>Quick Signup</legend>
    <label for="demoEmail">Email:</label>
    <input id="demoEmail" type="email" required placeholder="alex@example.com"><br><br>
    <label for="demoRating">Module Rating (1-5):</label>
    <input id="demoRating" type="number" min="1" max="5" value="5" required><br><br>
    <button type="submit">Submit Form</button>
  </fieldset>
</form>`
    },
    {
      title: "3. Accessible Data Table",
      explain: "Uses <caption>, <thead>, <tbody>, and <th scope> for assistive tech.",
      html: `<table border="1" cellpadding="6" cellspacing="0">
  <caption><strong>CET138 Core Technologies</strong></caption>
  <thead>
    <tr><th scope="col">Layer</th><th scope="col">Technology</th><th scope="col">Role</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Structure</th><td>HTML5</td><td>Content &amp; semantics</td></tr>
    <tr><th scope="row">Style</th><td>CSS3</td><td>Layout &amp; visual design</td></tr>
    <tr><th scope="row">Logic</th><td>JavaScript</td><td>Interactivity &amp; APIs</td></tr>
  </tbody>
</table>`
    },
    {
      title: "4. Native <details> Disclosure",
      explain: "Zero-JavaScript expandable disclosure widget via <details> and <summary>.",
      html: `<details open>
  <summary><strong>What is an HTML attribute?</strong></summary>
  <p>Attributes such as <code>href</code>, <code>alt</code>, and <code>aria-label</code> provide extra metadata inside an element's opening tag.</p>
</details>
<details>
  <summary><strong>Click to reveal accessibility tip</strong></summary>
  <p>Always include descriptive <code>alt</code> text on informative images.</p>
</details>`
    },
    {
      title: "5. Inline SVG & ARIA Live Region",
      explain: "Demonstrates accessible inline <svg> with <title> and role='status'.",
      html: `<div role="status" aria-live="polite">
  <svg width="28" height="28" viewBox="0 0 24 24" role="img" aria-labelledby="okTitle">
    <title id="okTitle">Verified badge</title>
    <circle cx="12" cy="12" r="10" fill="#0dcaf0"></circle>
    <path d="M8 12l3 3 5-6" stroke="#111" stroke-width="2.2" fill="none"></path>
  </svg>
  <strong> WCAG Accessible Markup Ready</strong>
</div>`
    }
  ];

  presets.forEach((preset, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = preset.title;
    selectEl.appendChild(opt);
  });

  function renderHtml() {
    const doc = new DOMParser().parseFromString(codeEl.value, "text/html");
    doc.querySelectorAll("script").forEach((s) => s.remove());
    previewEl.innerHTML = doc.body.innerHTML;
    const total = previewEl.querySelectorAll("*").length;
    countEl.textContent = `${total} element${total === 1 ? "" : "s"}`;
  }

  function loadPreset(index) {
    const chosen = presets[index] || presets[0];
    codeEl.value = chosen.html;
    explainEl.textContent = chosen.explain;
    renderHtml();
  }

  selectEl.addEventListener("change", (e) => loadPreset(Number(e.target.value)));
  resetBtn.addEventListener("click", () => loadPreset(Number(selectEl.value)));
  codeEl.addEventListener("input", renderHtml);
  loadPreset(0);
}

/* --------------------------------------------------------------------------
   3. CSS3 Playground & Box Model Visualizer
   -------------------------------------------------------------------------- */
function initCssPlayground() {
  const controls = {
    bg: document.getElementById("cssBg"),
    color: document.getElementById("cssColor"),
    font: document.getElementById("cssFont"),
    radius: document.getElementById("cssRadius"),
    padding: document.getElementById("cssPadding"),
    margin: document.getElementById("cssMargin"),
    boxSizing: document.getElementById("cssBoxSizing")
  };

  const outputs = {
    font: document.getElementById("o-cssFont"),
    radius: document.getElementById("o-cssRadius"),
    padding: document.getElementById("o-cssPadding"),
    margin: document.getElementById("o-cssMargin"),
    computed: document.getElementById("cssComputedSize")
  };

  const box = document.getElementById("cssBox");
  const codeOut = document.getElementById("cssOut");
  if (!controls.bg || !box || !codeOut) return;

  function updateCssDemo() {
    const bg = controls.bg.value;
    const color = controls.color.value;
    const fontSize = `${controls.font.value}px`;
    const radius = `${controls.radius.value}px`;
    const padNum = Number(controls.padding.value);
    const padding = `${padNum}px`;
    const margin = `${controls.margin.value}px`;
    const boxSizing = controls.boxSizing.value;
    const borderPx = 3;

    outputs.font.textContent = fontSize;
    outputs.radius.textContent = radius;
    outputs.padding.textContent = padding;
    outputs.margin.textContent = margin;

    box.style.backgroundColor = bg;
    box.style.color = color;
    box.style.fontSize = fontSize;
    box.style.borderRadius = radius;
    box.style.padding = padding;
    box.style.margin = margin;
    box.style.boxSizing = boxSizing;

    const totalWidth = boxSizing === "border-box"
      ? 240
      : 240 + (padNum * 2) + (borderPx * 2);
    outputs.computed.textContent = `Total width: ${totalWidth}px`;

    codeOut.textContent = `.demo-box {\n  width: 240px;\n  box-sizing: ${boxSizing};\n  background-color: ${bg};\n  color: ${color};\n  font-size: ${fontSize};\n  border: ${borderPx}px solid #ffffff;\n  border-radius: ${radius};\n  padding: ${padding};\n  margin: ${margin};\n}`;
  }

  Object.values(controls).forEach((input) => {
    input.addEventListener("input", updateCssDemo);
    input.addEventListener("change", updateCssDemo);
  });
  updateCssDemo();
}

/* --------------------------------------------------------------------------
   4. Bootstrap 5 Breakpoint Detector & Form Validation
   -------------------------------------------------------------------------- */
function initBootstrapDemo() {
  const bpBadge = document.getElementById("bpBadge");
  const form = document.getElementById("bsForm");
  const emailEl = document.getElementById("bsEmail");
  const msgEl = document.getElementById("bsMsg");
  if (!bpBadge || !form || !emailEl || !msgEl) return;

  function updateBreakpoint() {
    const w = window.innerWidth;
    let bp = `xs (${w}px)`;
    if (w >= 1400) bp = `xxl (${w}px)`;
    else if (w >= 1200) bp = `xl (${w}px)`;
    else if (w >= 992) bp = `lg (${w}px)`;
    else if (w >= 768) bp = `md (${w}px)`;
    else if (w >= 576) bp = `sm (${w}px)`;
    bpBadge.textContent = bp;
  }

  window.addEventListener("resize", updateBreakpoint);
  updateBreakpoint();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      msgEl.textContent = "";
      return;
    }
    msgEl.textContent = `Valid! Subscribed ${emailEl.value.trim()}.`;
  });
}

/* --------------------------------------------------------------------------
   5A. JavaScript Live Code Runners (Examples 1-5)
   -------------------------------------------------------------------------- */
function initJsRunners() {
  const container = document.getElementById("jsRunners");
  if (!container) return;

  const runners = [
    {
      title: "1. Variables & Data Types",
      code: `const moduleCode = "CET138";\nlet credits = 20;\nconst passed = true;\nreturn \`\${moduleCode} (\${typeof moduleCode}), \${credits} credits, passed=\${passed}\`;`,
      run: () => {
        const moduleCode = "CET138";
        const credits = 20;
        const passed = true;
        return `${moduleCode} (${typeof moduleCode}), ${credits} credits, passed=${passed}`;
      }
    },
    {
      title: "2. Operators & Control Flow",
      code: `const score = 18;\nconst band = score >= 16 ? "Excellent" : "Pass";\nreturn \`Score \${score}/20 => Band: \${band}\`;`,
      run: () => {
        const score = 18;
        const band = score >= 16 ? "Excellent" : "Pass";
        return `Score ${score}/20 => Band: ${band}`;
      }
    },
    {
      title: "3. Functions & Loops",
      code: `function sumRange(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) total += i;\n  return total;\n}\nreturn \`sumRange(5) = \${sumRange(5)}\`;`,
      run: () => {
        const sumRange = (n) => {
          let total = 0;
          for (let i = 1; i <= n; i++) total += i;
          return total;
        };
        return `sumRange(5) = ${sumRange(5)}`;
      }
    },
    {
      title: "4. Arrays & Objects (map/filter)",
      code: `const stack = [\n  { name: "HTML", tier: "Frontend" },\n  { name: "Node", tier: "Backend" }\n];\nreturn stack.filter(s => s.tier === "Frontend").map(s => s.name).join(", ");`,
      run: () => {
        const stack = [
          { name: "HTML", tier: "Frontend" },
          { name: "Node", tier: "Backend" }
        ];
        return stack
          .filter((s) => s.tier === "Frontend")
          .map((s) => s.name)
          .join(", ");
      }
    },
    {
      title: "5. Async/Await & fetch() API",
      code: `const res = await fetch("https://jsonplaceholder.typicode.com/users/1");\nconst user = await res.json();\nreturn \`Fetched user: \${user.name} (\${user.email})\`;`,
      run: async () => {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 3000);
          const res = await fetch("https://jsonplaceholder.typicode.com/users/1", {
            signal: controller.signal
          });
          clearTimeout(timeoutId);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const user = await res.json();
          return `Live API response -> ${user.name} (${user.email})`;
        } catch {
          const offlineData = await Promise.resolve({
            name: "Leanne Graham",
            email: "Sincere@april.biz"
          });
          return `Offline fallback Promise -> ${offlineData.name} (${offlineData.email})`;
        }
      }
    }
  ];

  runners.forEach((item) => {
    const card = document.createElement("div");
    card.className = "js-runner-card";

    const header = document.createElement("div");
    header.className = "d-flex justify-content-between align-items-center gap-2";

    const title = document.createElement("strong");
    title.className = "small";
    title.textContent = item.title;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-info btn-sm py-0 px-2";
    btn.textContent = "Run";

    const pre = document.createElement("pre");
    pre.textContent = item.code;

    const out = document.createElement("div");
    out.className = "js-output";
    out.textContent = 'Click "Run" to execute...';

    btn.addEventListener("click", async () => {
      out.textContent = "Running...";
      const result = await item.run();
      out.textContent = result;
    });

    header.append(title, btn);
    card.append(header, pre, out);
    container.appendChild(card);
  });
}

/* --------------------------------------------------------------------------
   5B. Interactive JavaScript DOM Widgets (Examples 6-10)
   -------------------------------------------------------------------------- */
function initJsWidgets() {
  const domBtn = document.getElementById("domBtn");
  const domOut = document.getElementById("domOut");
  if (!domBtn || !domOut) return;
  let clicks = 0;

  domBtn.addEventListener("click", () => {
    clicks += 1;
    domOut.textContent = `DOM updated safely via textContent! Clicked ${clicks} time${clicks === 1 ? "" : "s"}.`;
    domOut.classList.toggle("text-info", clicks % 2 === 1);
    domOut.classList.toggle("text-warning", clicks % 2 === 0);
  });

  let count = 0;
  const counterEl = document.getElementById("counter");
  const setCounter = (next) => {
    count = next;
    counterEl.textContent = String(count);
  };
  document.getElementById("decBtn").addEventListener("click", () => setCounter(count - 1));
  document.getElementById("incBtn").addEventListener("click", () => setCounter(count + 1));
  document.getElementById("resetBtn").addEventListener("click", () => setCounter(0));

  const STORAGE_KEY = "cet138_portfolio_todos";
  const todoForm = document.getElementById("todoForm");
  const todoInput = document.getElementById("todoInput");
  const todoList = document.getElementById("todoList");

  let todos = (() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch { /* ignore */ }
    return [
      { text: "Review HTML5 semantic landmarks", done: true },
      { text: "Compare border-box vs content-box", done: false }
    ];
  })();

  function saveTodos() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch { /* ignore */ }
  }

  function renderTodos() {
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
      const li = document.createElement("li");
      li.className = "list-group-item bg-transparent text-light d-flex justify-content-between align-items-center px-0 py-1";

      const labelBtn = document.createElement("button");
      labelBtn.type = "button";
      labelBtn.className = `btn btn-link btn-sm text-start text-decoration-none p-0 ${todo.done ? "text-secondary text-decoration-line-through" : "text-light"}`;
      labelBtn.textContent = todo.text;
      labelBtn.addEventListener("click", () => {
        todos[index].done = !todos[index].done;
        saveTodos();
        renderTodos();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-outline-danger btn-sm py-0 px-2";
      delBtn.setAttribute("aria-label", `Remove ${todo.text}`);
      delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
      });

      li.append(labelBtn, delBtn);
      todoList.appendChild(li);
    });
  }

  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;
    todos.push({ text, done: false });
    todoInput.value = "";
    saveTodos();
    renderTodos();
  });

  renderTodos();

  const valForm = document.getElementById("valForm");
  const valName = document.getElementById("valName");
  const valAge = document.getElementById("valAge");
  const valMsg = document.getElementById("valMsg");

  valForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = valName.value.trim();
    const age = Number(valAge.value);

    if (name.length < 3) {
      valMsg.textContent = "Error: Name must be at least 3 characters.";
      valMsg.className = "small ms-2 text-danger";
      return;
    }
    if (!Number.isInteger(age) || age < 18 || age > 99) {
      valMsg.textContent = "Error: Age must be a whole number between 18 and 99.";
      valMsg.className = "small ms-2 text-danger";
      return;
    }

    valMsg.textContent = `Valid input for ${name} (age ${age}).`;
    valMsg.className = "small ms-2 text-success";
  });
}

/* --------------------------------------------------------------------------
   6. Back-to-Top Floating Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const topBtn = document.getElementById("topBtn");
  if (!topBtn) return;
  window.addEventListener("scroll", () => {
    topBtn.hidden = window.scrollY < 320;
  });
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
