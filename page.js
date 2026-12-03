function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function magnifier(grid) {
  const button = element('button', 'Zoom 2×', 'zoom-toggle');
  button.type = 'button';
  button.setAttribute('aria-pressed', 'false');
  button.title = 'Magnify the same area in all clips. Point at a detail or use the arrow keys on the comparison.';
  let pinned = false;
  let x = 0.5, y = 0.5;
  function center(horizontal, vertical) {
    x = Math.max(0, Math.min(1, horizontal));
    y = Math.max(0, Math.min(1, vertical));
    grid.style.setProperty('--zoom-origin', (100 * x) + '% ' + (100 * y) + '%');
  }
  button.onclick = () => {
    pinned = !pinned;
    grid.classList.toggle('magnified', pinned);
    button.setAttribute('aria-pressed', String(pinned));
    center(0.5, 0.5);
  };
  function point(event) {
    const frame = event.target.closest('.clip-frame');
    if (!frame || (!pinned && event.pointerType !== 'mouse')) return;
    grid.classList.add('magnified');
    const bounds = frame.getBoundingClientRect();
    center((event.clientX - bounds.left) / bounds.width, (event.clientY - bounds.top) / bounds.height);
  }
  grid.addEventListener('pointerover', point);
  grid.addEventListener('pointermove', point);
  grid.addEventListener('pointerout', event => {
    const next = event.relatedTarget?.closest?.('.clip-frame');
    if (!pinned && !(next && grid.contains(next))) grid.classList.remove('magnified');
  });
  grid.addEventListener('pointerdown', point);
  grid.addEventListener('keydown', event => {
    if (!grid.classList.contains('magnified')) return;
    const offsets = {ArrowLeft: [-0.1, 0], ArrowRight: [0.1, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1]};
    const offset = offsets[event.key];
    if (offset) {
      event.preventDefault();
      center(x + offset[0], y + offset[1]);
    }
  });
  return button;
}

function viewer(root, id, record) {
  const prompt = element('h3', '', 'prompt');
  const grid = element('div', '', 'grid');
  const taskTag = element('span', '', 'task-tag');
  const teaser = id === 'teaser';
  if (teaser) {
    const heading = element('div', '', 'teaser-heading');
    const badge = element('span', '≈5×', 'speed-mark');
    badge.title = 'Approximately 5× acceleration in FLOPs';
    badge.setAttribute('aria-label', badge.title);
    heading.append(prompt, badge);
    root.append(heading, grid);
  } else {
    const heading = element('div', '', 'gallery-heading');
    heading.append(taskTag, prompt);
    grid.classList.add('compare');
    root.append(heading, grid);
  }
  grid.tabIndex = 0;
  grid.setAttribute('role', 'button');

  let videos = [], visible = false, playing = false, started = false, failed = false, duration = 0;
  let revision = 0, playRequest = 0, dragged = false;
  let framePlayback, startupTimer;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let autoplay = true;

  function setPlaybackLabel(active) {
    const action = active ? 'Pause' : 'Play';
    grid.setAttribute('aria-label', action + ' comparison: ' + record.prompt);
  }
  function pause() {
    playRequest++;
    playing = started = false;
    clearInterval(startupTimer);
    framePlayback?.pause();
    grid.removeAttribute('aria-busy');
    for (const video of videos) {
      video.autoplay = false;
      video.pause();
      if (video.playbackRate !== 1) video.playbackRate = 1;
    }
    setPlaybackLabel(false);
  }
  function setTime(t) {
    videos.forEach(video => { if (video.readyState) video.currentTime = t; });
  }
  function restart() {
    pause();
    setTime(0);
    start({prime: true});
  }
  async function startFrames(request, framesOnly = false) {
    if (framesOnly) {
      clearInterval(startupTimer);
      unloadNativeVideos(videos);
    }
    grid.setAttribute('aria-busy', 'true');
    framePlayback ??= new ClipFramePlayback(videos, videos.map(video => video.dataset.src));
    const playback = framePlayback;
    try {
      await playback.play();
      if (request === playRequest) grid.removeAttribute('aria-busy');
    } catch {
      if (request !== playRequest) return;
      if (playback === framePlayback) {
        playback.destroy();
        framePlayback = undefined;
        grid.removeAttribute('aria-busy');
      }
      if (!framesOnly) return;
      failed = true;
      pause();
      grid.setAttribute('aria-disabled', 'true');
      grid.setAttribute('aria-label', 'Video unavailable');
    }
  }
  async function start({prime = false} = {}) {
    if (playing || failed) return;
    const request = ++playRequest;
    playing = true;
    setPlaybackLabel(true);
    if (mediaAutoplayBlocked) return startFrames(request, true);
    load(!prime);
    if (duration && videos[0].currentTime >= duration - 0.06) setTime(0);
    if (framePlayback) startFrames(request);
    startupTimer = watchVideoStartup(videos, () => {
      if (request === playRequest) startFrames(request);
    }, () => {
      if (request !== playRequest) return;
      framePlayback?.destroy();
      framePlayback = undefined;
      grid.removeAttribute('aria-busy');
    }, Boolean(framePlayback));
    try {
      const buffering = videos.filter(video => video.seeking || video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA);
      if (buffering.length) grid.setAttribute('aria-busy', 'true');
      if (prime && buffering.length) {
        // A play request also primes browsers that limit buffering on paused videos.
        await Promise.all(buffering.map(async video => {
          await video.play();
          if (request === playRequest) video.pause();
        }));
        if (request !== playRequest) return;
      }
      await Promise.all(videos.map(video => {
        video.autoplay = true;
        return video.play();
      }));
      if (request !== playRequest) return;
      grid.removeAttribute('aria-busy');
      if (videos.some(video => video.ended)) restart();
      else started = true;
    } catch (error) {
      if (request === playRequest) {
        if (error.name === 'NotAllowedError') mediaAutoplayBlocked = true;
        startFrames(request, true);
      }
    }
  }
  function load(shouldAutoplay = false) {
    for (const video of videos) {
      video.muted = true;
      video.autoplay = shouldAutoplay;
      if (!video.hasAttribute('src')) video.src = video.dataset.src;
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && autoplay) start();
    if (!visible) pause();
  });
  observer.observe(grid);
  grid.onclick = () => {
    if (dragged) { dragged = false; return; }
    if (failed) return;
    autoplay = !playing;
    playing ? pause() : start();
  };

  grid.onkeydown = event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) grid.click();
    }
  };

  function show(nextRecord) {
    revision++;
    const currentRevision = revision;
    record = nextRecord;
    pause();
    framePlayback?.destroy();
    framePlayback = undefined;
    autoplay = true;
    dragged = false;
    const previous = videos;
    grid.replaceChildren();
    duration = 0;
    failed = false;
    grid.removeAttribute('aria-disabled');
    taskTag.textContent = record.task;
    let remaining = record.prompt;
    prompt.replaceChildren();
    for (const phrase of record.focus || []) {
      const index = remaining.indexOf(phrase);
      if (index < 0) continue;
      prompt.append(remaining.slice(0, index), element('strong', phrase, 'prompt-focus'));
      remaining = remaining.slice(index + phrase.length);
    }
    prompt.append(remaining);
    grid.style.setProperty('--cols', record.clips.length);
    function updateDuration() {
      if (revision === currentRevision && videos.every(video => Number.isFinite(video.duration))) {
        duration = Math.min(...videos.map(video => video.duration));
      }
    }
    videos = record.clips.map(([label, src], index) => {
      let video = previous[index];
      if (video?.dataset.src !== src) {
        if (video) {
          video.removeAttribute('src');
          video.load();
        }
        video = element('video');
        Object.assign(video, {defaultMuted: true, muted: true, playsInline: true, preload: 'auto', poster: src.replace(/\.mp4$/, '.jpg')});
        video.setAttribute('webkit-playsinline', '');
        video.dataset.src = src;
      } else if (video.currentTime) {
        video.currentTime = 0;
      }
      video.setAttribute('aria-label', label);
      video.onloadedmetadata = updateDuration;
      if (teaser) {
        const figure = element('figure');
        const caption = element('figcaption', label);
        if (label !== 'Input source video') {
          const icon = element('img');
          icon.alt = '';
          icon.src = label === 'Naive acceleration' ? 'assets/naive-scale.svg' : 'assets/role-aware-scale.svg';
          caption.prepend(icon);
        }
        figure.append(video, caption);
        grid.append(figure);
      }
      return video;
    });
    updateDuration();
    if (!teaser) compare(record, currentRevision);
    const master = videos[0];
    master.ontimeupdate = () => {
      if (revision !== currentRevision || !started || !duration) return;
      const t = master.currentTime;
      if (t >= duration - 0.04) { restart(); return; }
      if (videos.some(video => video.seeking || video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA)) return;
      // Adjust the playback clocks without jumping over or replaying frames.
      for (const v of videos.slice(1)) {
        const drift = t - v.currentTime;
        const rate = Math.abs(drift) < 0.04 ? 1 : Math.max(0.8, Math.min(1.25, 1 + 2 * drift));
        if (v.playbackRate !== rate) v.playbackRate = rate;
      }
    };
    for (const video of videos) {
      video.onended = () => {
        if (started && revision === currentRevision) restart();
      };
      video.onwaiting = () => {
        if (!started || revision !== currentRevision || video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;
        pause();
        start({prime: true});
      };
    }
    if (visible && autoplay) start({prime: true});
  }

  // Source and unaccelerated edit on the left; the base method and its DnA version share one frame, split by a divider.
  function compare(record, currentRevision) {
    const [source, reference, naive, ours] = videos;
    const side = element('div', '', 'compare-side');
    for (const [video, label] of [[source, 'Source'], [reference, 'Unaccelerated']]) {
      const figure = element('figure');
      figure.append(video, element('span', label, 'wipe-tag left'));
      side.append(figure);
    }
    const stage = element('div', '', 'wipe-stage');
    ours.className = 'wipe-ours';
    const speed = record.budget ? ' · ≈' + record.budget : '';
    const tags = [[2, 'left naive', 'naive-scale'], [3, 'right ours', 'role-aware-scale']].map(([index, side, icon]) => {
      const tag = element('span', record.clips[index][0] + speed, 'wipe-tag ' + side);
      const image = element('img');
      image.alt = '';
      image.src = 'assets/' + icon + '.svg';
      tag.prepend(image);
      return tag;
    });
    const loading = element('span', 'Loading clips…', 'compare-loading');
    stage.append(naive, ours, element('div', '', 'wipe-divider'), ...tags, loading);
    grid.append(side, stage);

    const setX = fraction => stage.style.setProperty('--x', 100 * Math.max(0, Math.min(1, fraction)) + '%');
    let dragging = false, touched = false;
    stage.onpointerdown = event => { dragging = true; dragged = false; stage.setPointerCapture(event.pointerId); };
    stage.onpointermove = event => {
      if (!dragging) return;
      dragged = touched = true;
      const bounds = stage.getBoundingClientRect();
      setX((event.clientX - bounds.left) / bounds.width);
    };
    stage.onpointerup = stage.onpointercancel = () => {
      dragging = false;
      setTimeout(() => { dragged = false; });  // the click that ends a drag has fired by now
    };
    side.onpointerdown = () => { dragged = false; };
    function sweep(now) {  // slow sweep until the viewer takes over
      if (revision !== currentRevision || touched || reducedMotion.matches) return;
      if (visible) setX(.5 + .32 * Math.sin(now / 1400));
      requestAnimationFrame(sweep);
    }
    requestAnimationFrame(sweep);
  }

  show(record);
  return show;
}
// Old teaser rows, replaced by the wipe teaser (teaser-wipe.js); its section is commented out in index.html.
// for (const record of examples.teaser) {
//   const row = element('article', '', 'teaser-row');
//   row.setAttribute('aria-label', record.name);
//   document.getElementById('teaser').append(row);
//   viewer(row, 'teaser', record);
// }
function comparisonRow(root) {
  const row = element('article', '', 'gallery-row');
  root.append(row);
  let show;
  return record => {
    if (show) show(record);
    else show = viewer(row, 'gallery', record);
  };
}
// One example at a time, chosen from a strip of stills (same controls as the ReCo-Bench gallery).
function picker(root, records) {
  const activeRow = element('div');
  const label = element('p', 'Select an example', 'preview-label');
  label.id = root.id + '-preview-label';
  const previews = element('div', '', 'example-previews');
  previews.setAttribute('role', 'group');
  previews.setAttribute('aria-labelledby', label.id);
  root.append(activeRow, label, previews);
  const showRow = comparisonRow(activeRow);
  let current;
  function showExample(record) {
    if (record === current) return;
    current = record;
    showRow(record);
    for (const [index, button] of [...previews.children].entries()) {
      button.setAttribute('aria-pressed', String(records[index] === record));
    }
  }
  for (const [index, record] of records.entries()) {
    const button = element('button', '', 'example-preview');
    button.type = 'button';
    const still = element('img');
    still.alt = '';
    still.loading = 'lazy';
    still.src = record.clips.find(([name]) => name === 'Unaccelerated')[1].replace(/\.mp4$/, '.jpg');
    button.setAttribute('aria-label', 'Example ' + (index + 1) + ' of ' + records.length + ': ' + record.caption);
    button.append(still, element('span', String(index + 1), 'preview-number'), element('span', record.caption, 'preview-caption'));
    button.onclick = () => showExample(record);
    previews.append(button);
  }
  showExample(records[0]);
}
const openveSelection = [
  [3, 'Roman forum'], [6, 'Pixel art'], [5, 'Silver-haired gentleman'], [8, 'Navy suit and red tie'],
  [2, 'Add chopsticks'], [7, 'Racetrack pit lane'], [1, 'Remove person'],
].map(([number, caption]) => ({...examples.openve[number - 1], caption}));
picker(document.getElementById('openve'), openveSelection);

function gallery(root, records) {
  const filters = element('div', '', 'filters');
  const list = element('div', '', 'gallery-list');
  const taskOrder = {
    Add: [5, 8, 7, 6, 2, 4],
    Remove: [1, 2, 6, 3, 8, 7],
    Replace: [7, 2, 1, 3, 5, 4],
    Style: [7, 8, 4, 2, 3, 6],
  };
  const tasks = Object.keys(taskOrder);
  const tabs = element('div', '', 'task-tabs');
  tabs.setAttribute('role', 'tablist');
  const taskBar = element('div', '', 'task-bar');
  const taskLabel = element('span', 'Editing task', 'task-label');
  taskLabel.id = 'reco-task-label';
  const wand = element('img');
  wand.src = 'assets/editing-wand.svg';
  wand.alt = '';
  taskLabel.prepend(wand);
  tabs.setAttribute('aria-labelledby', taskLabel.id);
  taskBar.append(taskLabel, tabs);
  list.id = 'reco-task-results';
  list.setAttribute('role', 'tabpanel');
  root.append(filters, taskBar, list);
  const activeRow = element('div');
  const previews = element('div', '', 'example-previews');
  previews.setAttribute('role', 'group');
  const previewLabel = element('p', 'Select an example', 'preview-label');
  previewLabel.id = 'reco-preview-label';
  previews.setAttribute('aria-labelledby', previewLabel.id);
  list.append(activeRow, previewLabel, previews);
  const showRow = comparisonRow(activeRow);
  const selectedExamples = {};
  const fields = [['budget', 'Acceleration'], ['editor', 'Video editor'], ['method', 'Base caching method']];
  const selected = {budget: '5×', editor: 'Bernini-R', method: 'EasyCache'};
  const icons = {budget: 'speedometer', editor: 'model-chip', method: 'cache-layers'};
  for (const [key, label] of fields) {
    const group = element('fieldset');
    const legend = element('legend', label);
    const icon = element('img');
    icon.src = 'assets/' + icons[key] + '.svg';
    icon.alt = '';
    legend.prepend(icon);
    group.append(legend);
    const options = element('div', '', 'filter-options');
    const values = [...new Set(records.map(record => record[key]))];
    for (const value of values) {
      const choice = element('label');
      const input = element('input', '', 'sr');
      Object.assign(input, {type: 'radio', name: 'gallery-' + key, value, checked: value === selected[key]});
      input.onchange = () => {
        selected[key] = value;
        render();
      };
      choice.append(input, element('span', value));
      options.append(choice);
    }
    group.append(options);
    filters.append(group);
  }
  let task = tasks[0];
  for (const [index, name] of tasks.entries()) {
    const button = element('button', name);
    button.type = 'button';
    button.id = 'reco-task-' + name.toLowerCase();
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', list.id);
    button.onclick = () => { task = name; render(); };
    button.onkeydown = event => {
      const next = {ArrowLeft: (index + 3) % 4, ArrowRight: (index + 1) % 4, Home: 0, End: 3}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs.children[next].focus();
      tabs.children[next].click();
    };
    tabs.append(button);
  }
  function render() {
    for (const button of tabs.children) {
      const active = button.textContent === task;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      if (active) list.setAttribute('aria-labelledby', button.id);
    }
    const eligible = records.filter(record => record.task === task && fields.every(([key]) => record[key] === selected[key]));
    const matches = taskOrder[task].map(number => eligible[number - 1]);
    function showExample(record) {
      selectedExamples[task] = record.name;
      showRow(record);
      for (const button of previews.children) {
        button.setAttribute('aria-pressed', String(button.dataset.example === record.name));
      }
    }
    const buttons = matches.map((record, index) => {
      const button = element('button', '', 'example-preview');
      button.type = 'button';
      button.dataset.example = record.name;
      const still = element('img');
      still.alt = '';
      still.loading = 'lazy';
      const reference = record.clips.find(([label]) => label === 'Unaccelerated');
      still.src = reference[1].replace(/\.mp4$/, '.jpg');
      const number = element('span', String(index + 1), 'preview-number');
      button.setAttribute('aria-label', 'Example ' + (index + 1) + ' of ' + matches.length + ': ' + record.caption);
      button.append(still, number, element('span', record.caption, 'preview-caption'));
      button.onclick = () => {
        if (selectedExamples[task] !== record.name) showExample(record);
      };
      return button;
    });
    previews.replaceChildren(...buttons);
    showExample(matches.find(record => record.name === selectedExamples[task]) || matches[0]);
  }
  render();
}
gallery(document.getElementById('gallery'), examples.gallery);
document.getElementById('copy').onclick = async () => {
  const code = document.querySelector('#citation code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    document.getElementById('copy-status').textContent = 'Citation copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.getElementById('copy-status').textContent = 'Citation selected. Use your copy shortcut.';
  }
};

const sectionLinks = [...document.querySelectorAll('.section-nav a')];
const sections = sectionLinks.map(link => document.getElementById(link.hash.slice(1)));
function highlightSection() {
  const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = nearBottom ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= 40);
  sectionLinks.forEach((link, index) => {
    if (index === Math.max(0, current)) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, {passive: true});
window.addEventListener('resize', highlightSection);
highlightSection();

const animationObserver = new IntersectionObserver(entries => {
  for (const {target: figure, isIntersecting} of entries) {
    if (!isIntersecting || figure.hasAttribute('aria-busy')) continue;
    figure.setAttribute('aria-busy', 'true');
    const script = element('script');
    script.src = figure.dataset.animationSrc;
    script.onload = () => {
      animationObserver.unobserve(figure);
      figure.removeAttribute('aria-busy');
    };
    script.onerror = () => {
      script.remove();
      figure.removeAttribute('aria-busy');
    };
    document.head.append(script);
  }
}, {rootMargin: '160px 0px'});
document.querySelectorAll('[data-animation-src]').forEach(figure => animationObserver.observe(figure));
