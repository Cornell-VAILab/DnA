// Synchronized, silent playback for browsers that block or stall native video.
let mediaAutoplayBlocked = false;
let clipFrameIndexRequest;
const clipFrameWidth = 384;
const clipFrameHeight = 216;

function getClipFrameIndex() {
  if (!clipFrameIndexRequest) {
    clipFrameIndexRequest = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'assets/clip-frames/index.js?v=2';
      script.onload = () => resolve(window.clipFrameIndex);
      script.onerror = () => {
        script.remove();
        reject(new Error('Could not load the clip frame index'));
      };
      document.head.append(script);
    }).catch(error => {
      clipFrameIndexRequest = undefined;
      throw error;
    });
  }
  return clipFrameIndexRequest;
}

function watchVideoStartup(videos, onStall, onPlaying, previewing = false) {
  const positions = videos.map(video => video.currentTime);
  const deadline = performance.now() + 5000;
  let aligned = false;
  const timer = setInterval(() => {
    if (videos.every((video, i) => !video.paused && !video.seeking &&
        video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA && Math.abs(video.currentTime - positions[i]) >= .04)) {
      // A slow clip can start well after the others. Give the comparison a common clock before showing it.
      if (previewing && !aligned) {
        aligned = true;
        const time = Math.min(...videos.map(video => video.currentTime));
        if (videos.some(video => video.currentTime - time > .15)) {
          videos.forEach((video, i) => {
            if (video.currentTime - time > .04) video.currentTime = time;
            positions[i] = time;
          });
          return;
        }
      }
      clearInterval(timer);
      onPlaying();
    } else if (!previewing && performance.now() >= deadline) {
      previewing = true;
      onStall();
    }
  }, 150);
  return timer;
}

function unloadNativeVideos(videos) {
  for (const video of videos) {
    video.autoplay = false;
    video.pause();
    if (video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
  }
}

class ClipFramePlayback {
  constructor(videos, paths) {
    this.paths = paths;
    this.frame = 0;
    this.canvases = videos.map(video => {
      const canvas = document.createElement('canvas');
      canvas.width = clipFrameWidth;
      canvas.height = clipFrameHeight;
      canvas.hidden = true;
      canvas.classList.add('clip-frames');
      if (video.classList.contains('wipe-ours')) canvas.classList.add('wipe-ours');
      canvas.setAttribute('aria-hidden', 'true');
      video.after(canvas);
      return canvas;
    });
  }

  async load() {
    const index = await getClipFrameIndex();
    return Promise.all(this.paths.map(path => {
      const [name, count] = index[path] || [];
      if (!name) throw new Error('No frame preview for ' + path);
      return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve({image, count});
        image.onerror = () => reject(new Error('Could not load the frame preview for ' + path));
        image.src = 'assets/clip-frames/' + name + '.webp';
      });
    }));
  }

  async play() {
    this.active = true;
    this.loading ??= this.load().catch(error => {
      this.loading = undefined;
      throw error;
    });
    const clips = await this.loading;
    if (!this.active || this.timer) return;
    const length = Math.min(...clips.map(clip => clip.count));
    const interval = 125;
    const start = performance.now() - this.frame * interval;
    const draw = () => {
      const next = Math.floor((performance.now() - start) / interval);
      if (this.onLoop && next >= length * this.loopsBeforeAdvance) {
        this.pause();
        this.onLoop();
        return;
      }
      this.frame = next % length;
      const x = this.frame % 8 * clipFrameWidth;
      const y = Math.floor(this.frame / 8) * clipFrameHeight;
      clips.forEach(({image}, i) => {
        const canvas = this.canvases[i];
        canvas.getContext('2d').drawImage(image, x, y, clipFrameWidth, clipFrameHeight, 0, 0, clipFrameWidth, clipFrameHeight);
        canvas.hidden = false;
      });
      this.timer = setTimeout(draw, Math.max(1, start + (next + 1) * interval - performance.now()));
    };
    draw();
  }

  pause() {
    this.active = false;
    clearTimeout(this.timer);
    this.timer = 0;
  }

  destroy() {
    this.pause();
    this.canvases.forEach(canvas => canvas.remove());
  }
}
