// Animated method figure in "How it works".
(() => {
// Schedules: 1 = recompute, 0 = reuse. The source changes little, so it is recomputed rarely;
// the target is recomputed often.
const STEPS = 10;   // steps animated; denoising continues past them, drawn as an ellipsis
const plan = {
  source: [1, 1, 0, 0, 0, 0, 0, 1, 0, 0],
  target: [1, 1, 0, 1, 0, 1, 0, 1, 0, 1],
};
const keep = {source: 0.4, target: 0.9};            // tokens kept by temporal reduction when recomputed
const look = {
  source: {y: 250, tile: '#6aa5d8', edge: 'var(--blue)', pale: 'var(--diagram-source)', name: 'Source'},
  target: {y: 390, tile: '#e07070', edge: 'var(--red)', pale: 'var(--diagram-target)', name: 'Target'},
};
const NS = 'http://www.w3.org/2000/svg';
const svg = document.getElementById('m');
function el(tag, attrs, parent, text) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text) node.textContent = text;
  parent.append(node);
  return node;
}

// A tick (the stream is reused at this step) or an empty day (it is recomputed), as in the paper figure.
function mark(parent, x, y, reuse) {
  return reuse
    ? el('path', {d: `M${x + 2.5} ${y + 6.5}l3 3.2l5.5-7`, fill: 'none', stroke: 'var(--diagram-green)', 'stroke-width': 2.2,
                  'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, parent)
    : el('rect', {x: x + 3.5, y: y + 3, width: 6.5, height: 6.5, fill: 'var(--diagram-line)'}, parent);
}
// A small calendar page with the stream's colour on top. Returns its outline, which is highlighted at the current step.
function calendar(parent, x, y, role, reuse) {
  const g = el('g', {}, parent);
  const page = el('rect', {x, y, width: 20, height: 20, rx: 2.5, fill: 'var(--diagram-field)', stroke: 'var(--diagram-line)', class: 'cell'}, g);
  el('path', {d: `M${x} ${y + 6}v-3.5a2.5 2.5 0 0 1 2.5-2.5h15a2.5 2.5 0 0 1 2.5 2.5v3.5z`, fill: look[role].edge}, g);
  for (const dx of [6, 14]) el('rect', {x: x + dx - 1, y: y - 2, width: 2, height: 4.5, rx: 1, fill: 'var(--diagram-field)', stroke: look[role].edge, 'stroke-width': .6}, g);
  mark(g, x + 3.5, y + 6.5, reuse);
  return page;
}

// Timeline ticks with the two per-stream calendars under each step.
const ticks = document.getElementById('ticks');
const stepX = i => 200 + i * 60;
const more = el('text', {x: stepX(STEPS) + 20, y: 80, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: 'var(--diagram-muted)'}, ticks, '…');
for (let i = 0; i < STEPS; i++) {
  el('circle', {cx: stepX(i), cy: 72, r: 5, fill: 'var(--diagram-line)'}, ticks);
  for (const [j, role] of ['source', 'target'].entries()) {
    calendar(ticks, stepX(i) - 23 + j * 24, 88, role, plan[role][i] === 0).setAttribute('data-step', i);
  }
}
const legend = el('g', {'font-size': 11, fill: 'var(--diagram-muted)'}, ticks);
mark(legend, 28, 96, true);
el('text', {x: 46, y: 106}, legend, 'reuse');
mark(legend, 86, 96, false);
el('text', {x: 104, y: 106}, legend, 'recompute');

// Token columns.
const cols = document.getElementById('cols');
const tiles = {};
for (const [side, x] of [['in', 92], ['out', 886]]) {
  for (const role of ['source', 'target']) {
    const L = look[role];
    el('rect', {x: x - 8, y: L.y - 66, width: 56, height: 132, rx: 6, fill: L.pale, stroke: L.edge, 'stroke-width': 2}, cols);
    tiles[side + role] = [0, 1, 2, 3, 4].map(k =>
      el('rect', {x: x, y: L.y - 58 + k * 24, width: 40, height: 18, rx: 4, fill: L.tile, class: 'tile'}, cols));
  }
}

// Lanes: CHECK, switch, REUSE branch (with cache) and COMPUTE branch (with token reduction).
const lanes = document.getElementById('lanes');
const parts = {};
for (const role of ['source', 'target']) {
  const L = look[role], y = L.y, g = el('g', {}, lanes), P = parts[role] = {};
  const reuseY = role === 'source' ? y - 42 : y + 42, computeY = role === 'source' ? y + 42 : y - 42;
  el('line', {x1: 142, y1: y, x2: 196, y2: y, stroke: L.edge, 'stroke-width': 2.5, 'marker-end': 'url(#ah)'}, g);
  // CHECK box with the stream's schedule.
  el('rect', {x: 200, y: y - 46, width: 190, height: 92, rx: 16, fill: 'var(--panel)', stroke: 'var(--diagram-ink)', 'stroke-width': 2}, g);
  el('rect', {x: 208, y: y - 38, width: 104, height: 76, rx: 12, fill: 'var(--diagram-field)', stroke: 'var(--diagram-ink)', 'stroke-width': 1.5}, g);
  el('path', {d: `M208 ${y - 20}v-6a12 12 0 0 1 12-12h80a12 12 0 0 1 12 12v6z`, fill: L.edge}, g);
  P.cells = plan[role].map((v, i) => {
    const cx = 215 + (i % 5) * 15, cy = y - 15 + Math.floor(i / 5) * 15;
    const cell = el('rect', {x: cx, y: cy, width: 13, height: 13, rx: 2, class: 'cell', fill: 'var(--diagram-field)', stroke: 'var(--diagram-line)'}, g);
    mark(g, cx, cy, v === 0);
    return cell;
  });
  el('text', {x: 298, y: y + 10, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--diagram-muted)'}, g, '…');
  el('text', {x: 260, y: y + 28, 'text-anchor': 'middle', 'font-size': 11, 'font-style': 'italic', fill: 'var(--diagram-muted)'}, g, L.name + ' steps');
  el('text', {x: 351, y: y + 6, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: 'var(--diagram-ink)'}, g, 'CHECK');
  // Switch.
  el('line', {x1: 390, y1: y, x2: 410, y2: y, stroke: 'var(--diagram-ink)', 'stroke-width': 2.5}, g);
  el('circle', {cx: 410, cy: y, r: 4, fill: 'var(--diagram-ink)'}, g);
  P.arm = el('line', {x1: 410, y1: y, x2: 452, y2: y, stroke: 'var(--diagram-ink)', 'stroke-width': 3, class: 'arm'}, g);
  P.angle = {reuse: Math.atan2(reuseY - y, 42) * 180 / Math.PI, compute: Math.atan2(computeY - y, 42) * 180 / Math.PI};
  // REUSE branch.
  const R = P.reuse = el('g', {'data-part': ''}, g);
  el('rect', {x: 462, y: reuseY - 20, width: 120, height: 40, rx: 7, fill: 'var(--diagram-reuse)', stroke: 'var(--diagram-green)', 'stroke-width': 2.5}, R);
  el('text', {x: 522, y: reuseY + 6, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: 'var(--diagram-green)'}, R, 'REUSE');
  el('line', {x1: 584, y1: reuseY, x2: 642, y2: reuseY, stroke: 'var(--diagram-green)', 'stroke-width': 2, 'marker-end': 'url(#ah)'}, R);
  el('text', {x: 612, y: reuseY - 6, 'text-anchor': 'middle', 'font-size': 11, 'font-style': 'italic', 'font-weight': 700, fill: 'var(--diagram-green)'}, R, 'read');
  el('path', {d: `M734 ${reuseY} C 800 ${reuseY}, 800 ${y}, 874 ${y}`, fill: 'none', stroke: 'var(--diagram-green)', 'stroke-width': 2, 'marker-end': 'url(#ah)'}, R);
  // Cache (always visible; it pulses when written or read).
  const C = P.cache = el('g', {'data-part': '', class: 'on'}, g);
  el('path', {d: `M646 ${reuseY - 18} v36 a44 9 0 0 0 88 0 v-36`, fill: L.pale, stroke: L.edge, 'stroke-width': 2}, C);
  el('ellipse', {cx: 690, cy: reuseY - 18, rx: 44, ry: 9, fill: L.pale, stroke: L.edge, 'stroke-width': 2}, C);
  el('text', {x: 690, y: reuseY + 6, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: 'var(--diagram-ink)'}, C, L.name + ' cache');
  // COMPUTE branch with token reduction.
  const K = P.compute = el('g', {'data-part': ''}, g);
  el('rect', {x: 462, y: computeY - 28, width: 300, height: 56, rx: 9, fill: 'var(--diagram-compute)', stroke: 'var(--diagram-purple)', 'stroke-width': 2.5}, K);
  el('rect', {x: 470, y: computeY - 21, width: 172, height: 42, rx: 7, fill: 'var(--diagram-field)', stroke: 'var(--diagram-purple)', 'stroke-width': 1.5}, K);
  el('text', {x: 522, y: computeY - 3, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--diagram-purple)'}, K, 'Token');
  el('text', {x: 522, y: computeY + 13, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--diagram-purple)'}, K, 'Reduction');
  el('path', {d: `M588 ${computeY + 5} a20 20 0 0 1 40 0`, fill: 'none', stroke: 'var(--diagram-line)', 'stroke-width': 6}, K);
  // Bold part of the gauge: grows from the left end up to the needle, as in the paper figure.
  P.gauge = el('path', {d: `M588 ${computeY + 5} a20 20 0 0 1 40 0`, fill: 'none', stroke: 'var(--diagram-purple)', 'stroke-width': 6,
                        'stroke-dasharray': '0 63', style: 'transition:stroke-dasharray .5s'}, K);
  P.needle = el('line', {x1: 608, y1: computeY + 5, x2: 608, y2: computeY - 13, stroke: 'var(--diagram-ink)', 'stroke-width': 2.5,
                         'stroke-linecap': 'round', class: 'needle'}, K);
  el('circle', {cx: 608, cy: computeY + 5, r: 3.2, fill: 'var(--diagram-ink)'}, K);   // pivot
  P.kept = el('text', {x: 608, y: computeY + 17, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 700, fill: 'var(--diagram-purple)'}, K, '');
  el('text', {x: 702, y: computeY + 6, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: 'var(--diagram-purple)'}, K, 'COMPUTE');
  el('path', {d: `M762 ${computeY} C 820 ${computeY}, 810 ${y}, 874 ${y}`, fill: 'none', stroke: 'var(--diagram-purple)', 'stroke-width': 2, 'marker-end': 'url(#ah)'}, K);
  const wy = role === 'source' ? [computeY - 28, reuseY + 27] : [computeY + 28, reuseY - 27];
  el('line', {x1: 690, y1: wy[0], x2: 690, y2: wy[1], stroke: 'var(--diagram-purple)', 'stroke-width': 2, 'marker-end': 'url(#ah)'}, K);
  el('text', {x: 698, y: (wy[0] + wy[1]) / 2 + 4, 'font-size': 11, 'font-style': 'italic', 'font-weight': 700, fill: 'var(--diagram-purple)'}, K, 'write');
}

// Playback.
const caption = document.getElementById('caption');
let step = 0, playing = true, visible = false, timer = 0;
const dot = document.getElementById('now');
function show(i) {
  dot.style.opacity = 1;
  more.setAttribute('fill', 'var(--diagram-muted)');
  dot.setAttribute('cx', stepX(i));
  document.getElementById('steplabel').textContent = 'Step ' + (i + 1);
  for (const c of svg.querySelectorAll('.cell')) c.classList.remove('now');
  for (const c of ticks.querySelectorAll('[data-step="' + i + '"]')) c.classList.add('now');
  const said = [];
  for (const role of ['source', 'target']) {
    const P = parts[role], compute = plan[role][i] === 1, n = compute ? Math.round(5 * keep[role]) : 0;
    P.cells[i].classList.add('now');
    P.arm.style.transform = 'rotate(' + P.angle[compute ? 'compute' : 'reuse'] + 'deg)';
    P.compute.classList.toggle('on', compute);
    P.reuse.classList.toggle('on', !compute);
    const angle = compute ? (1 - keep[role]) * 150 - 75 : -75;   // needle, degrees from vertical
    P.needle.style.transform = 'rotate(' + angle + 'deg)';
    P.gauge.style.strokeDasharray = (compute ? (angle + 90) / 180 * Math.PI * 20 : 0) + ' 63';
    P.kept.textContent = compute ? Math.round(100 * (1 - keep[role])) + '% reduced' : '';
    // Input tiles: the ones processed this step stay solid, the reduced or skipped ones fade.
    tiles['in' + role].forEach((t, k) => t.style.opacity = k < n ? 1 : 0.25);
    // Output tiles blink once in their own colour when the stream's features arrive, reused or recomputed.
    tiles['out' + role].forEach((t, k) => {
      t.classList.remove('updated');
      t.getBoundingClientRect();              // restart the animation
      t.style.animationDelay = 0.45 + k * 0.05 + 's';
      t.classList.add('updated');
    });
    said.push(look[role].name + (compute ? ' recomputed with ' + Math.round(100 * (1 - keep[role])) + '% of its tokens reduced' : ' reused from cache'));
  }
  caption.textContent = said.join(' · ');
}
// After the last drawn step the marker runs on into the ellipsis and fades: denoising continues, only the drawing stops.
// It then reappears at step 1 without sliding back.
function leave() {
  dot.setAttribute('cx', stepX(STEPS) + 20);
  dot.style.opacity = 0;
  more.setAttribute('fill', 'var(--diagram-ink)');
  document.getElementById('steplabel').textContent = 'Step ' + (STEPS + 1) + ', ' + (STEPS + 2) + ', …';
  timer = setTimeout(() => {
    dot.classList.add('jump');
    dot.setAttribute('cx', stepX(0));
    dot.getBoundingClientRect();
    dot.classList.remove('jump');
    tick();
  }, 1700);
}
function tick() {
  show(step);
  step = (step + 1) % STEPS;
  timer = setTimeout(step === 0 ? leave : tick, 1600);
}
function syncPlayback() {
  clearTimeout(timer);
  if (visible && playing && !document.hidden) tick();
}
const paused = el('text', {x: 962, y: 30, 'text-anchor': 'end', 'font-size': 15, 'font-weight': 700, fill: 'var(--accent)', visibility: 'hidden'}, svg, '❚❚ Paused · click to resume');
// Click a step on the timeline to jump to it; a click anywhere else pauses or resumes.
for (let i = 0; i < STEPS; i++) {
  const hit = el('rect', {x: stepX(i) - 30, y: 56, width: 60, height: 62, fill: 'transparent', class: 'step-hit'}, ticks);
  el('title', {}, hit, 'Jump to step ' + (i + 1));
  hit.onclick = event => {
    event.stopPropagation();
    clearTimeout(timer);
    step = i;
    if (playing) tick();
    else { show(i); step = (i + 1) % STEPS; }
  };
}
svg.onclick = () => {
  playing = !playing;
  paused.setAttribute('visibility', playing ? 'hidden' : 'visible');
  syncPlayback();
};
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { playing = false; show(7); }
else show(0);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncPlayback();
}).observe(svg);
document.addEventListener('visibilitychange', syncPlayback);
})();
