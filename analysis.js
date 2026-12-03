// The SVG contains the paper's curve coordinates and the corresponding measured values.
const chart = document.getElementById('variation-chart');
const readout = document.getElementById('variation-readout');

function marker(tag, attributes) {
  const node = document.createElementNS(chart.namespaceURI, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}
const cursor = marker('g', {'pointer-events': 'none', 'aria-hidden': 'true'});
const guide = marker('line', {stroke: 'var(--diagram-muted)', 'stroke-width': 0.55, 'stroke-dasharray': '1.5 1.5'});
const dots = ['Target', 'Source'].map(() => marker('circle', {r: 1.7, stroke: 'var(--bg)', 'stroke-width': 0.6}));
cursor.append(guide, ...dots);

for (const panel of chart.querySelectorAll('.chart-hit')) {
  const points = JSON.parse(panel.dataset.series);
  const firstStep = Number(panel.getAttribute('aria-valuemin'));
  const label = panel.getAttribute('aria-label');
  let selected = 0;

  function inspect(index) {
    selected = Math.max(0, Math.min(index, points.length - 1));
    const [x, targetY, sourceY, target, source] = points[selected];
    const step = firstStep + selected;
    guide.setAttribute('x1', x);
    guide.setAttribute('x2', x);
    guide.setAttribute('y1', panel.y.baseVal.value);
    guide.setAttribute('y2', panel.y.baseVal.value + panel.height.baseVal.value);
    for (const [i, y] of [targetY, sourceY].entries()) {
      dots[i].setAttribute('cx', x);
      dots[i].setAttribute('cy', y);
      dots[i].setAttribute('fill', panel.dataset.color);
    }
    panel.after(cursor);
    const fmt = value => Number(value.toPrecision(4)).toString();
    const lines = [label + ' · Step ' + step];
    if (firstStep === 1) {
      // Match the paper's three-step display average, retaining the endpoints.
      const plotted = col => selected === 0 || selected === points.length - 1
        ? points[selected][col]
        : (points[selected - 1][col] + points[selected][col] + points[selected + 1][col]) / 3;
      lines.push('Target ' + fmt(plotted(3)) + ' · Source ' + fmt(plotted(4)));
    } else {
      lines.push('Measured: Target ' + fmt(target) + ' · Source ' + fmt(source));
    }
    readout.replaceChildren(...lines.map(text => {
      const item = document.createElement('span');
      item.textContent = text;
      return item;
    }));
    panel.setAttribute('aria-valuenow', step);
    panel.setAttribute('aria-valuetext', lines.join('. '));
  }

  function inspectPointer(event) {
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(panel.getScreenCTM().inverse());
    const spacing = points[1][0] - points[0][0];
    inspect(Math.round((point.x - points[0][0]) / spacing));
  }
  panel.addEventListener('focus', () => inspect(selected));
  panel.addEventListener('pointermove', inspectPointer);
  panel.addEventListener('click', inspectPointer);
  panel.addEventListener('keydown', event => {
    const index = {ArrowLeft: selected - 1, ArrowDown: selected - 1, ArrowRight: selected + 1,
      ArrowUp: selected + 1, Home: 0, End: points.length - 1}[event.key];
    if (index === undefined) return;
    event.preventDefault();
    inspect(index);
  });
}
