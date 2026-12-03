// Wipe teaser: two synced MiniMax-H3 renders at the same ≈6× FLOPs speedup, split by a draggable divider.
(() => {
  const CLIPS = [
    ['dragon', 'Add <span class="prompt-focus">a huge red dragon</span> flying over the green valley.'],
    ['ove_mech_suv', 'Turn the SUV into <span class="prompt-focus">a giant mechanical lion</span> built from car parts.'],
    ['astronaut', 'Add <span class="prompt-focus">an astronaut in a white spacesuit</span> sitting on the bench.'],
    ['dragon_kite', 'Replace the orange clownfish kite with <span class="prompt-focus">a red dragon kite</span>.'],
    ['pirate_ship', 'Add <span class="prompt-focus">a large wooden pirate ship with black sails</span> sailing on the sea behind the lighthouse.'],
    ['ove_milk_ocean', 'Turn the milk into <span class="prompt-focus">a miniature ocean</span> with tiny waves, sailboats and seagulls.'],
    ['ove_moon', 'Turn the moon into <span class="prompt-focus">a giant bioluminescent jellyfish</span> with long, flowing tentacles.'],
    ['ove_chimera', 'Turn the cat into <span class="prompt-focus">a mythical chimera</span> with golden eagle wings and glowing emerald eyes.'],
    ['ove_parrots', 'Transform the watercolor painting into <span class="prompt-focus">a flock of vivid, lifelike parrots</span> that flutter and fly gently around her.'],
    ['ove_elements', 'Make elemental forces manifest around her: <span class="prompt-focus">flames swirl around her arms, water ripples near her hands, and stones levitate</span> around her.'],
    ['fox', 'Add <span class="prompt-focus">a red fox</span> walking through the snow behind the deer.'],
    ['rowboat', 'Add <span class="prompt-focus">a wooden rowboat</span> drifting on the river.'],
  ];
  const AUTOPLAY_COUNT = 5;
  const root = document.getElementById('wipe-teaser');
  const stage = root.querySelector('.wipe-stage');
  const [naive, ours] = stage.querySelectorAll('video');
  const source = root.querySelector('.wipe-source video');
  const caption = root.querySelector('.wipe-caption'), thumbs = root.querySelector('.wipe-thumbs');
  const videos = [naive, ours, source];
  // Speed settings: file suffixes for each side and gauge fill (percent of a 12× dial).
  const SPEEDS = {6: ['naive', 'ours', 50], 10: ['naive10', 'ours10', 83]};
  const speedBox = root.querySelector('.wipe-speed'), speedup = root.querySelector('.wipe-speedup');
  let speed = 6;
  speedBox.querySelectorAll('button').forEach(b => b.onclick = () => { speed = +b.dataset.speed; show(current, true); });
  let current = 0, pointer = null, moved = false, paused = false, visible = false, needsLoad = true, playAttempt = 0;
  let framePlayback, startupTimer;

  function pauseVideos() {
    for (const video of videos) {
      video.autoplay = false;
      video.pause();
    }
  }

  function advance() {
    show((current + 1) % AUTOPLAY_COUNT);
  }

  async function playFrames(attempt, framesOnly = false) {
    if (framesOnly) {
      clearInterval(startupTimer);
      unloadNativeVideos(videos);
      needsLoad = true;
    }
    const [id] = CLIPS[current];
    const [left, right] = SPEEDS[speed];
    const paths = [left, right, 'source'].map(role => 'assets/h3/' + id + '-' + role + '.mp4');
    framePlayback ??= new ClipFramePlayback(videos, paths);
    framePlayback.onLoop = current < AUTOPLAY_COUNT ? advance : undefined;
    framePlayback.loopsBeforeAdvance = framesOnly ? 1 : 2;
    stage.setAttribute('aria-busy', 'true');
    try {
      await framePlayback.play();
    } catch {
      // Leave the still previews visible if the animation cannot be loaded.
    } finally {
      if (attempt === playAttempt) stage.removeAttribute('aria-busy');
    }
  }

  function run(requested = false) {
    const attempt = ++playAttempt;
    clearInterval(startupTimer);
    stage.removeAttribute('aria-busy');
    const shouldPlay = visible && !paused;
    if (mediaAutoplayBlocked) {
      if (shouldPlay) playFrames(attempt, true);
      else framePlayback?.pause();
      return;
    }
    for (const video of videos) {
      video.muted = true;
      video.autoplay = shouldPlay;
    }
    if (needsLoad && (visible || requested)) {
      const [id] = CLIPS[current];
      const [left, right] = SPEEDS[speed];
      naive.src = `assets/h3/${id}-${left}.mp4?v=2`;
      ours.src = `assets/h3/${id}-${right}.mp4?v=2`;
      source.src = `assets/h3/${id}-source.mp4?v=2`;
      needsLoad = false;
    }
    if (!shouldPlay) {
      pauseVideos();
      framePlayback?.pause();
      return;
    }
    // Let early MP4s loop while the rest of the comparison starts.
    naive.loop = ours.loop = true;
    if (framePlayback) playFrames(attempt);
    startupTimer = watchVideoStartup(videos, () => {
      if (attempt === playAttempt) playFrames(attempt);
    }, () => {
      if (attempt !== playAttempt) return;
      framePlayback?.destroy();
      framePlayback = undefined;
      naive.loop = ours.loop = current >= AUTOPLAY_COUNT;
      stage.removeAttribute('aria-busy');
    }, Boolean(framePlayback));
    Promise.all(videos.map(video => video.play())).catch(error => {
      if (attempt !== playAttempt) return;
      if (error.name === 'NotAllowedError') mediaAutoplayBlocked = true;
      playFrames(attempt, true);
    });
  }
  CLIPS.forEach(([id, text], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', text.replace(/<[^>]+>/g, ''));
    const thumbnail = document.createElement('img');
    thumbnail.alt = '';
    thumbnail.width = 224;
    thumbnail.height = 128;
    thumbnail.loading = i < AUTOPLAY_COUNT ? 'eager' : 'lazy';
    thumbnail.src = `assets/h3/${id}-thumb.webp`;
    b.append(thumbnail);
    b.onclick = () => show(i, true);
    thumbs.append(b);
  });
  function show(i, requested = false) {
    framePlayback?.destroy();
    framePlayback = undefined;
    current = i;
    const [id, text] = CLIPS[i];
    const [, , fill] = SPEEDS[speed];
    speedup.textContent = `${speed}×`;
    speedBox.style.setProperty('--fill', fill);
    speedBox.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.speed === speed));
    source.poster = `assets/h3/${id}-source-poster.webp`;
    naive.poster = `assets/h3/${id}-naive-poster.webp`;
    ours.poster = `assets/h3/${id}-thumb.webp`;
    caption.innerHTML = `<b>Edit instruction</b>${text}`;
    [...thumbs.children].forEach((b, k) => {
      b.classList.toggle('on', k === i);
      b.setAttribute('aria-pressed', String(k === i));
    });
    needsLoad = true;
    paused = false;
    run(requested);
  }
  ours.onended = () => {
    if (!framePlayback && visible && !paused && current < AUTOPLAY_COUNT) advance();
  };

  const sweepRadius = .32, sweepTime = 1400, returnTime = 1000;
  let position = .5, sweepOffset = 0, release = null, lastFrame = performance.now();
  function setX(fraction) {
    position = Math.max(0, Math.min(1, fraction));
    stage.style.setProperty('--x', `${position * 100}%`);
  }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function releaseDivider() {
    pointer = null;
    if (!moved || still) return;
    const now = performance.now();
    // Resume from the nearest point on the sweep instead of pulling to its current position.
    const phase = Math.asin(Math.max(-1, Math.min(1, (position - .5) / sweepRadius)));
    const movingLeft = Math.cos(now / sweepTime + sweepOffset) < 0;
    sweepOffset = (movingLeft ? Math.PI - phase : phase) - now / sweepTime;
    release = {position, time: now};
  }
  function frame(now) {
    if (visible) {
      if (pointer === null && !still) {
        let target = .5 + sweepRadius * Math.sin(now / sweepTime + sweepOffset);
        if (release) {
          const progress = Math.max(0, Math.min(1, (now - release.time) / returnTime));
          const eased = progress * progress * (3 - 2 * progress);
          target = release.position + (target - release.position) * eased;
          if (progress === 1) release = null;
        }
        const blend = 1 - Math.exp(-Math.min(50, now - lastFrame) / 180);
        setX(position + (target - position) * blend);
      }
      if (!framePlayback && !naive.paused && !ours.paused && !naive.seeking && naive.readyState >= 3 && ours.readyState >= 3 &&
          Math.abs(naive.currentTime - ours.currentTime) > .06) naive.currentTime = ours.currentTime;
    }
    lastFrame = now;
    requestAnimationFrame(frame);
  }
  stage.onpointerdown = e => {
    if (pointer !== null || e.button !== 0) return;
    pointer = e.pointerId;
    moved = false;
    stage.setPointerCapture(pointer);
  };
  stage.onpointermove = e => {
    if (e.pointerId !== pointer) return;
    moved = true;
    const r = stage.getBoundingClientRect();
    setX((e.clientX - r.left) / r.width);
  };
  stage.onpointerup = e => {
    if (e.pointerId !== pointer) return;
    releaseDivider();
    if (moved) return;
    paused = !paused;
    run(true);
  };
  stage.onpointercancel = stage.onlostpointercapture = e => {
    if (e.pointerId === pointer) releaseDivider();
  };
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(root.querySelector('.wipe-hero'));
  show(0);
  requestAnimationFrame(frame);
})();
