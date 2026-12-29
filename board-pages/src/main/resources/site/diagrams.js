// Draws the diagrams of a page with Mermaid. The document's own text stays on the page below each drawing, and is what
// shows when a diagram cannot be drawn.
(() => {
  'use strict';
  const figures = [...document.querySelectorAll('figure.diagram')];
  const system = matchMedia('(prefers-color-scheme: dark)');
  const chosen = () => { try { return localStorage.getItem('dashboards-theme'); } catch { return null; } };
  const theme = () => (chosen() ?? (system.matches ? 'dark' : 'light')) === 'dark' ? 'dark' : 'default';
  // The first word of such a diagram, behind any comment lines that begin with "%%".
  const semicolonsEndStatements = /^\s*(?:%%[^\n]*\n\s*)*(?:sequenceDiagram|stateDiagram(?:-v2)?)\b/;
  let drawn;
  let queue = Promise.resolve();

  // In sequence and state diagrams a semicolon ends the statement. Behind a colon the author means it as text, and
  // Mermaid reads "#59;" as that. A code that is already written, such as "#35;", stays. Only what is handed to Mermaid
  // changes.
  function drawable(text) {
    if (!semicolonsEndStatements.test(text)) return text;
    return text.split('\n').map((line) => {
      const colon = line.indexOf(':');
      if (colon < 0) return line;
      return line.slice(0, colon + 1)
        + line.slice(colon + 1).replace(/#\w+;|;/g, (match) => (match === ';' ? '#59;' : match));
    }).join('\n');
  }

  async function draw() {
    const wanted = theme();
    if (wanted === drawn) return;
    drawn = wanted;
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      // What a diagram's own text may not set: Mermaid's list, and the two that could fetch from another host or
      // weaken the sanitiser.
      secure: ['secure', 'securityLevel', 'startOnLoad', 'maxTextSize', 'suppressErrorRendering',
        'maxEdges', 'themeCSS', 'dompurifyConfig'],
      suppressErrorRendering: true,
      theme: wanted,
    });
    for (const [number, figure] of figures.entries()) {
      const source = figure.querySelector('pre');
      try {
        // Mermaid removes any element that has the id it is given. No heading's anchor holds a capital letter.
        const { svg } = await mermaid.render(`mermaidDiagram-${number}`, drawable(source.textContent));
        let drawing = figure.querySelector('.drawing');
        if (!drawing) {
          drawing = figure.insertBefore(document.createElement('div'), figure.firstChild);
          drawing.className = 'drawing';
          const details = figure.appendChild(document.createElement('details'));
          details.appendChild(document.createElement('summary')).textContent = 'Diagram source';
          details.appendChild(source);
        }
        drawing.innerHTML = svg;
        const chart = drawing.firstElementChild;
        // Text stays at 60 % of its size or more; a wider drawing scrolls inside its figure.
        chart.style.minWidth = `${Math.round(chart.viewBox.baseVal.width * 0.6)}px`;
        figure.dataset.theme = wanted;
        figure.dataset.state = 'drawn';
      } catch (error) {
        figure.dataset.state = 'failed';
        if (!figure.querySelector('figcaption')) {
          figure.appendChild(document.createElement('figcaption')).textContent =
            'This diagram could not be drawn. Its source is shown.';
        }
        console.warn(error);
      }
    }
  }

  const redraw = () => { queue = queue.then(draw); };
  system.addEventListener('change', redraw);
  addEventListener('storage', (event) => { if (event.key === 'dashboards-theme') redraw(); });
  addEventListener('pageshow', redraw);
  redraw();
})();
