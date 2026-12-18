# CET138 Full Stack Development — Assignment 1 ePortfolio

A multi-page static & dynamic web portfolio demonstrating understanding of the five core CET138 topics:

1. **What is Full Stack Development?** (`fullstack.html` + `examples/fullstack-demo.html`)
2. **HTML5** (`html.html` + `examples/html-semantic-demo.html`)
3. **CSS3** (`css.html` + `examples/css-layout-demo.html`)
4. **Bootstrap 5 Framework** (`bootstrap.html` + `examples/bootstrap-dashboard-demo.html`)
5. **JavaScript (ES6+)** (`javascript.html` + `examples/javascript-app-demo.html`)

## How to Run

Open `index.html` directly in any modern browser (Chrome, Edge, Firefox), or serve the folder locally with any static HTTP server (e.g. VS Code Live Server or `python -m http.server`).

> **Note:** Bootstrap 5.3.3 CSS/JS and Bootstrap Icons are loaded from the jsDelivr CDN, so an internet connection is recommended for full Bootstrap styling and icons. All JavaScript demos include graceful offline fallbacks.

## Project Structure

```text
cet138-eportfolio/
├── index.html                          # Multi-page portfolio hub & topic overview
├── fullstack.html                      # Topic 1: Full Stack Development + HTTP tracer
├── html.html                           # Topic 2: HTML5 + live HTML playground
├── css.html                            # Topic 3: CSS3 + Box Model visualizer
├── bootstrap.html                      # Topic 4: Bootstrap 5 + live components
├── javascript.html                     # Topic 5: JavaScript ES6+ + runners & widgets
├── README.md                           # Documentation & usage guide
├── css/
│   └── style.css                       # Custom CSS3 (variables, Flexbox, Grid, media queries)
├── js/
│   └── script.js                       # Modular vanilla JavaScript for all pages
├── assets/
│   └── images/
│       └── fullstack-architecture.svg  # Client-Server-Database architecture diagram
└── examples/
    ├── fullstack-demo.html             # Section 1 standalone working example
    ├── html-semantic-demo.html         # Section 2 standalone working example
    ├── css-layout-demo.html            # Section 3 standalone working example
    ├── bootstrap-dashboard-demo.html   # Section 4 standalone working example
    └── javascript-app-demo.html        # Section 5 standalone working example
```
