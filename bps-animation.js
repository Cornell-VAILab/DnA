// Animated budget-aware policy search figure in "How it works". All policy values and scores are illustrative.
(() => {
const NS = 'http://www.w3.org/2000/svg';
const svg = document.getElementById('bps');
const INK = 'var(--diagram-ink)', MUTED = 'var(--diagram-muted)', IDLE = 'var(--diagram-line)', BEST = 'var(--diagram-best)';
const SERIF = 'Georgia, "Times New Roman", serif';
// The five policy parameters: symbol, subscript, colour.
const tint = (accent, strength) => `color-mix(in srgb, var(--diagram-${accent}) ${strength}%, var(--diagram-field))`;
const PARAM = [['θ', 'src', tint('pink', 38)], ['θ', 'tgt', tint('pink', 18)],
               ['ρ', 'src', tint('orange', 38)], ['ρ', 'tgt', tint('orange', 18)], ['Ψ', '', tint('line', 20)]];
// Budget windows in relative FLOPs C, with the speedup they stand for.
const WINDOWS = [[.05, .15, '10×'], [.15, .25, '5×'], [.25, .40, '3×']];
// One candidate per drawn round: measured compute C and quality v.
const ROUNDS = [{C: .33, v: .80}, {C: .12, v: .35}, {C: .21, v: .62}, {C: .28, v: .88}, {C: .09, v: .48},
                {C: .18, v: .74}, {C: .36, v: .92}, {C: .13, v: .58}, {C: .23, v: .70}];

function el(tag, attrs, parent, text) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text) node.textContent = text;
  parent.append(node);
  return node;
}
function sym(parent, x, y, main, sub, attrs = {}) {   // maths symbol with an optional subscript
  const t = el('text', {x, y, 'text-anchor': 'middle', 'font-family': SERIF, 'font-style': 'italic', fill: INK, ...attrs}, parent, main);
  if (sub) el('tspan', {dy: 4, 'font-size': '65%', 'font-style': 'normal'}, t, sub);
  return t;
}
const label = (x, y, text, attrs = {}) => el('text', {x, y, 'text-anchor': 'middle', fill: INK, ...attrs}, svg, text);
const panel = (x, y, w, h, fill) => el('rect', {x, y, width: w, height: h, rx: 14, fill, stroke: 'transparent', 'stroke-width': 2.5, class: 'panel'}, svg);
// A row of five parameter chips: one policy.
function chips(parent, x, y, w, h, gap) {
  PARAM.forEach(([, , color], k) =>
    el('rect', {x: x + k * (w + gap), y, width: w, height: h, rx: Math.min(5, w / 4), fill: color, stroke: IDLE, 'stroke-opacity': .35}, parent));
}
// Icons, drawn to match the paper figure.
function gauge(parent, cx, cy, r, angle) {   // speed dial; angle in degrees from vertical
  const at = a => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  for (const [from, to, color] of [[-90, -32, 'var(--diagram-best)'], [-28, 28, 'var(--diagram-orange)'], [32, 90, 'var(--red)']]) {
    const [x1, y1] = at(from), [x2, y2] = at(to);
    el('path', {d: `M${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}`, fill: 'none', stroke: color, 'stroke-width': r / 3, 'stroke-linecap': 'round'}, parent);
  }
  const [nx, ny] = at(angle);
  el('line', {x1: cx, y1: cy, x2: cx + (nx - cx) * .8, y2: cy + (ny - cy) * .8, stroke: INK, 'stroke-width': 1.6, 'stroke-linecap': 'round'}, parent);
  el('circle', {cx, cy, r: r / 5, fill: INK}, parent);
}
function sliders(parent, x, y) {             // mixing-desk sliders: the search tunes the parameters
  [[0, 5], [7, 11], [14, 3]].forEach(([dx, knob]) => {
    el('line', {x1: x + dx, x2: x + dx, y1: y, y2: y + 18, stroke: 'var(--diagram-purple)', 'stroke-width': 1.6, 'stroke-linecap': 'round'}, parent);
    el('circle', {cx: x + dx, cy: y + knob, r: 2.6, fill: 'var(--diagram-field)', stroke: 'var(--diagram-purple)', 'stroke-width': 1.6}, parent);
  });
}
function chart(parent, x, y) {               // bars with a rising trend: evaluation
  [[0, 8, 'var(--blue)'], [8, 13, 'var(--diagram-orange)'], [16, 18, 'var(--diagram-best)']].forEach(([dx, h, color]) =>
    el('rect', {x: x + dx, y: y + 22 - h, width: 6, height: h, rx: 1, fill: color}, parent));
  el('path', {d: `M${x - 1} ${y + 10}L${x + 7} ${y + 5}L${x + 12} ${y + 8}L${x + 22} ${y - 2}m-6 0h6v6`, fill: 'none', stroke: 'var(--diagram-pink)', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, parent);
  el('line', {x1: x - 2, x2: x + 24, y1: y + 23, y2: y + 23, stroke: 'var(--blue)', 'stroke-width': 1.6}, parent);
}
const DIAL = [62, 0, -62];   // needle per window: fastest budget furthest right
const defs = el('defs', {}, svg);
for (const [id, color] of [['bps-idle', IDLE], ['bps-live', INK]]) {
  el('path', {d: 'M0 0L8 4L0 8z', fill: color},
     el('marker', {id, viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: 'auto'}, defs));
}
function arrow(d, dashed) {
  return el('path', {d, fill: 'none', stroke: IDLE, 'stroke-width': 2.5, 'marker-end': 'url(#bps-idle)', class: 'flow',
                     ...(dashed ? {'stroke-dasharray': '5 4'} : {})}, svg);
}
function flow(path, active) {
  path.setAttribute('stroke', active ? INK : IDLE);
  path.setAttribute('marker-end', active ? 'url(#bps-live)' : 'url(#bps-idle)');
}
const glow = (panels, active) => panels.forEach(p => p.setAttribute('stroke', active ? 'var(--diagram-purple)' : 'transparent'));

// Left: the two inputs.
const pParams = panel(16, 16, 300, 150, 'var(--diagram-surface)');
el('rect', {x: 30, y: 25, width: 26, height: 26, rx: 6, fill: '#dce2ea'}, svg);
el('image', {href: 'assets/role-aware-scale.svg', x: 32, y: 27, width: 22, height: 22}, svg);
label(159, 44, 'Policy parameters', {'font-size': 16, 'font-weight': 700});
sym(svg, 252, 44, 'Φ', '', {'font-size': 17, 'font-style': 'normal'});
PARAM.forEach(([main, sub, color], k) => {
  const x = [34, 82, 142, 190, 256][k];
  el('rect', {x, y: 60, width: 42, height: 36, rx: 6, fill: color}, svg);
  sym(svg, x + 21, 84, main, sub, {'font-size': 18});
});
for (const [x1, x2, text, color] of [[34, 124, 'Feature caching', 'var(--diagram-pink)'], [142, 232, 'Token reduction', 'var(--diagram-orange)'], [250, 304, 'Other', 'var(--diagram-line)']]) {
  el('line', {x1, x2, y1: 104, y2: 104, stroke: color, 'stroke-width': 2}, svg);
  label((x1 + x2) / 2, 122, text, {'font-size': 11, fill: MUTED});
}
label(166, 148, 'separate settings for source and target', {'font-size': 10.5, fill: MUTED, 'font-style': 'italic'});

const pBudget = panel(16, 184, 300, 150, 'var(--diagram-surface)');
label(144, 212, 'Compute budgets', {'font-size': 16, 'font-weight': 700});
sym(svg, 238, 212, 'W', 'j', {'font-size': 17});
const bx = C => 40 + (C - .05) / .35 * 240;
WINDOWS.forEach(([a, b, speed], j) => {
  el('rect', {x: bx(a) + 1, y: 258, width: bx(b) - bx(a) - 2, height: 30, fill: 'var(--diagram-source)'}, svg);
  gauge(svg, (bx(a) + bx(b)) / 2 - 14, 279, 9, DIAL[j]);
  sym(svg, (bx(a) + bx(b)) / 2 + 11, 278, 'W', j + 1, {'font-size': 15});
  label((bx(a) + bx(b)) / 2, 250, speed + ' speedup', {'font-size': 9.5, fill: MUTED});
});
el('line', {x1: 34, x2: 296, y1: 289, y2: 289, stroke: 'var(--diagram-line)', 'stroke-width': 1.5, 'marker-end': 'url(#bps-idle)'}, svg);
for (const C of [.05, .15, .25, .4]) label(bx(C), 305, String(C), {'font-size': 11, fill: MUTED});
label(166, 323, 'relative FLOPs C(φ)', {'font-size': 10.5, fill: MUTED, 'font-style': 'italic'});

// Middle: the search and the evaluation it calls every round.
const pSearch = panel(360, 16, 300, 196, 'var(--diagram-compute)');
sliders(svg, 373, 28);
label(526, 42, 'Budget-aware policy search', {'font-size': 16, 'font-weight': 700});
const spin = el('text', {x: 432, y: 62, 'text-anchor': 'middle', 'font-size': 14, fill: 'var(--diagram-purple)', class: 'spin'}, svg, '↻');
const round = label(516, 62, '', {'font-size': 12, 'font-weight': 700, fill: 'var(--diagram-purple)'});
const sx = C => 384 + (C - .05) / .35 * 252, sy = v => 184 - v * 100;
WINDOWS.forEach(([a, b], j) => {
  el('rect', {x: sx(a), y: 76, width: sx(b) - sx(a), height: 108, fill: 'var(--diagram-field)', opacity: j % 2 ? .3 : .55}, svg);
  sym(svg, (sx(a) + sx(b)) / 2, 90, 'W', j + 1, {'font-size': 12, fill: 'var(--diagram-muted)'});
});
el('path', {d: 'M384 76V184H636', fill: 'none', stroke: 'var(--diagram-muted)', 'stroke-width': 1.5}, svg);
label(378, 82, 'v', {'font-size': 12, 'font-family': SERIF, 'font-style': 'italic', 'text-anchor': 'end', fill: 'var(--diagram-purple)'});
label(646, 188, 'C', {'font-size': 12, 'font-family': SERIF, 'font-style': 'italic', fill: 'var(--diagram-purple)'});
label(510, 201, 'archive of evaluated policies · ring = best in its window', {'font-size': 10, fill: 'var(--diagram-purple)'});
const points = el('g', {}, svg);
const rings = WINDOWS.map(() => el('circle', {r: 9, fill: 'none', stroke: BEST, 'stroke-width': 2.5, opacity: 0, class: 'ring'}, svg));

const pEval = panel(360, 266, 300, 68, 'var(--diagram-source)');
chart(svg, 384, 278);
label(510, 294, 'Policy evaluation', {'font-size': 16, 'font-weight': 700});
label(510, 316, 'run the accelerated editor on a small calibration set', {'font-size': 10.5, fill: MUTED});
const aDown = arrow('M440 214V264', true), aUp = arrow('M580 264V214', true);
sym(svg, 422, 244, 'φ', '', {'font-size': 16});
label(624, 244, 'C(φ), v(φ)', {'font-size': 14, 'font-family': SERIF, 'font-style': 'italic'});
const aParams = arrow('M318 91H358'), aBudget = arrow('M318 259H338V130H358');

// Right: the result.
const aOut = arrow('M662 114H698');
panel(702, 16, 262, 318, 'var(--diagram-output)');
label(752, 47, '🏆', {'font-size': 18});
label(842, 46, 'Selected policies', {'font-size': 16, 'font-weight': 700});
const rows = WINDOWS.map(([, , speed], j) => {
  const y = 86 + j * 82, g = el('g', {class: 'row', opacity: .3}, svg);
  gauge(g, 730, y + 8, 10, DIAL[j]);
  sym(g, 730, y + 28, 'W', j + 1, {'font-size': 15});
  el('text', {x: 730, y: y + 44, 'text-anchor': 'middle', 'font-size': 10.5, fill: MUTED}, g, speed);
  const star = sym(g, 780, y + 22, 'φ', j + 1, {'font-size': 17});
  el('tspan', {dy: -11, dx: -7, 'font-size': '60%', 'font-style': 'normal'}, star, '*');
  chips(g, 806, y, 24, 34, 6);
  return g;
});

// The candidate travelling to evaluation.
const token = el('g', {class: 'token', opacity: 0}, svg);
chips(token, 409, 0, 11, 16, 2);
const paused = el('text', {x: 962, y: 350, 'text-anchor': 'end', 'font-size': 13, 'font-weight': 700, fill: 'var(--accent)', visibility: 'hidden'}, svg, '❚❚ Paused · click to resume');
const caption = document.getElementById('bps-caption');

const seek = document.getElementById('bps-seek'), button = document.getElementById('bps-play');
const rail = seek.parentElement;

// The animation is a list of stages, so it can be played, paused, or scrubbed with the slider.
// The first three rounds are spelled out step by step; the later ones go by quickly: the loop runs many times.
const STAGES = [{kind: 'inputs', ms: 2400}];
ROUNDS.forEach((r, g) => {
  if (g < 3) STAGES.push({kind: 'propose', g, ms: 850}, {kind: 'evaluate', g, ms: 700}, {kind: 'record', g, ms: 1500});
  else STAGES.push({kind: 'record', g, ms: 520});
});
WINDOWS.forEach((w, j) => STAGES.push({kind: 'select', j, ms: j < 2 ? 700 : 4500}));
const stageStarts = [0];
for (const {ms} of STAGES) stageStarts.push(stageStarts[stageStarts.length - 1] + ms);
const duration = stageStarts[STAGES.length];
seek.max = duration;

function stageAt(time) {
  const next = stageStarts.findIndex(start => start > time);
  return next === -1 ? STAGES.length - 1 : next - 1;
}

function updateProgress(time) {
  seek.value = time;
  rail.style.setProperty('--progress', 100 * time / duration + '%');
}

const place = r => `translate(${sx(r.C)}px,${sy(r.v)}px)`;
const dots = ROUNDS.map(r => {
  const dot = el('circle', {r: 4.5, fill: 'var(--diagram-purple)', opacity: 0, class: 'point'}, points);
  dot.style.transform = place(r);
  return dot;
});
function jump(node, transform) {   // move without a transition
  node.style.transitionDuration = '0ms';
  node.style.transform = transform;
  node.getBoundingClientRect();
  node.style.transitionDuration = '';
}
let stage = 0, elapsed = 0, playing = true, visible = false;
let animationFrame = 0, last = 0;
function render(k, animate) {
  const s = STAGES[k], g = s.g;
  stage = k;
  // Rounds recorded so far, and the best of them in each budget window.
  const recorded = s.kind === 'select' ? ROUNDS.length : s.kind === 'record' ? g + 1 : s.kind === 'inputs' ? 0 : g;
  dots.forEach((dot, i) => dot.setAttribute('opacity', i < recorded ? 1 : 0));
  WINDOWS.forEach(([a, b], j) => {
    let best;
    ROUNDS.slice(0, recorded).forEach(r => { if (r.C >= a && r.C < b && (!best || r.v > best.v)) best = r; });
    const ring = rings[j], hidden = ring.getAttribute('opacity') === '0';
    if (best) (hidden || !animate ? jump(ring, place(best)) : ring.style.transform = place(best));
    ring.setAttribute('opacity', best ? 1 : 0);
  });
  if (s.kind === 'record') {
    jump(dots[g], animate ? 'translate(580px,258px)' : place(ROUNDS[g]));   // the result flies up from evaluation
    dots[g].style.transitionDuration = (g < 3 ? 700 : 400) + 'ms';
    dots[g].style.transform = place(ROUNDS[g]);
  }
  token.setAttribute('opacity', s.kind === 'propose' ? 1 : 0);
  if (s.kind === 'propose') {
    jump(token, animate ? 'translate(0px,214px)' : 'translate(0px,246px)');
    token.style.transform = 'translate(0px,246px)';
  }
  glow([pParams, pBudget], s.kind === 'inputs');
  flow(aParams, s.kind === 'inputs'); flow(aBudget, s.kind === 'inputs');
  flow(aDown, s.kind === 'propose');
  glow([pEval], s.kind === 'evaluate');
  flow(aUp, s.kind === 'record');
  glow([pSearch], s.kind === 'select'); flow(aOut, s.kind === 'select');
  rows.forEach((row, j) => row.setAttribute('opacity', s.kind === 'select' && j <= s.j ? 1 : .3));
  round.textContent = s.kind === 'inputs' ? '' : s.kind === 'select' ? 'Search finished' : 'Round ' + (g + 1);
  spin.style.transform = `rotate(${360 * recorded}deg)`;
  caption.textContent = {
    inputs: 'Inputs: the policy parameters to tune, and one window of compute per target speedup.',
    propose: `Round ${g + 1}: the search proposes a candidate policy φ and sends it to evaluation.`,
    evaluate: `Round ${g + 1}: the editor runs with φ on the calibration set, measuring compute C(φ) and quality v(φ).`,
    record: g < 3 ? `Round ${g + 1}: the result joins the archive; a ring marks the best policy so far in each budget window.`
                  : 'The loop repeats for many rounds: propose, evaluate, record.',
    select: 'Output: for each budget window, the evaluated policy with the highest quality.',
  }[s.kind];
  seek.setAttribute('aria-valuetext', caption.textContent);
}
function pause(stop) {
  playing = !stop;
  paused.setAttribute('visibility', playing ? 'hidden' : 'visible');
  button.setAttribute('aria-label', playing ? 'Pause policy search animation' : 'Resume policy search animation');
  syncPlayback();
}
button.onclick = () => pause(playing);
seek.onpointerdown = () => pause(true);
seek.oninput = () => {
  pause(true);
  elapsed = seek.valueAsNumber;
  const next = stageAt(elapsed);
  if (next !== stage) render(next, false);
  updateProgress(elapsed);
};

if (matchMedia('(prefers-reduced-motion: reduce)').matches) {   // starts paused on the end state; play and the slider still work
  pause(true);
  elapsed = duration;
  render(STAGES.length - 1, false);
} else render(0, true);
updateProgress(elapsed);
seek.disabled = button.disabled = false;
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncPlayback();
}).observe(svg);
document.addEventListener('visibilitychange', syncPlayback);
function syncPlayback() {
  if (!playing || !visible || document.hidden) {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  } else if (!animationFrame) {
    last = performance.now();
    animationFrame = requestAnimationFrame(frame);
  }
}
function frame(now) {
  elapsed = (elapsed + now - last) % duration;
  if (elapsed < stageStarts[stage] || elapsed >= stageStarts[stage + 1]) render(stageAt(elapsed), true);
  updateProgress(elapsed);
  last = now;
  animationFrame = requestAnimationFrame(frame);
}
})();
