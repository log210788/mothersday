/* -------------------------------------------------------------------
   Mother's Day Landing Page - JavaScript Engine
   ------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Components
  initParticleCanvas();
  initVideoPlayer();
  initInteractiveLetter();
  initReasonsGrid();
  initWishWall();
  initAudioMelody();
  initMagicLauncher();
  initShareButton();
});

/* -------------------------------------------------------------------
   1. Particle Canvas Engine (Floating Petals & Hearts)
   ------------------------------------------------------------------- */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = 35;
  const symbols = ['🌸', '💖', '✨', '🌺', '💕'];

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height + height;
      this.size = Math.random() * 16 + 10;
      this.speedY = Math.random() * 1.2 + 0.6;
      this.speedX = Math.sin(Math.random() * Math.PI) * 0.8;
      this.symbol = symbols[Math.floor(Math.random() * symbols.length)];
      this.opacity = Math.random() * 0.6 + 0.3;
      this.rotation = Math.random() * 360;
      this.rotSpeed = (Math.random() - 0.5) * 1.5;
    }

    update() {
      this.y -= this.speedY;
      this.x += Math.sin(this.y * 0.01) * 0.8 + this.speedX;
      this.rotation += this.rotSpeed;

      if (this.y < -30) {
        this.reset();
        this.y = height + 20;
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.font = `${this.size}px serif`;
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillText(this.symbol, -this.size / 2, this.size / 2);
      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    const p = new Particle();
    p.y = Math.random() * height; // initial spread
    particles.push(p);
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();

  // Export burst generator for interactive clicks
  window.spawnHeartBurst = function (originX, originY) {
    for (let i = 0; i < 15; i++) {
      const burstP = new Particle();
      burstP.x = originX;
      burstP.y = originY;
      burstP.speedY = (Math.random() - 0.5) * 4 - 2;
      burstP.speedX = (Math.random() - 0.5) * 6;
      particles.push(burstP);
      // Remove burst particles after 3s
      setTimeout(() => {
        const idx = particles.indexOf(burstP);
        if (idx > -1) particles.splice(idx, 1);
      }, 3000);
    }
  };
}

/* -------------------------------------------------------------------
   2. Video Player Controller
   ------------------------------------------------------------------- */
function initVideoPlayer() {
  const video = document.getElementById('main-video');
  const overlayPlayBtn = document.getElementById('overlay-play-btn');
  const ctrlPlayPause = document.getElementById('ctrl-play-pause');
  const ctrlMute = document.getElementById('ctrl-mute');
  const ctrlFullscreen = document.getElementById('ctrl-fullscreen');
  const progressBarContainer = document.getElementById('progress-bar-container');
  const progressFilled = document.getElementById('progress-filled');
  const timeDisplay = document.getElementById('time-display');
  const btnReplay = document.getElementById('btn-replay-video');
  const playerWrapper = document.getElementById('player-wrapper');

  if (!video) return;

  function togglePlay() {
    if (video.paused || video.ended) {
      video.play().catch(e => console.log('Autoplay deferred:', e));
    } else {
      video.pause();
    }
  }

  function updatePlayIcons() {
    const isPaused = video.paused;
    if (isPaused) {
      overlayPlayBtn.classList.remove('is-playing');
      ctrlPlayPause.innerHTML = '<i class="fa-solid fa-play"></i>';
    } else {
      overlayPlayBtn.classList.add('is-playing');
      ctrlPlayPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
    }
  }

  function formatTime(seconds) {
    const min = Math.floor(seconds / 60) || 0;
    const sec = Math.floor(seconds % 60) || 0;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  function updateProgress() {
    if (!video.duration) return;
    const percent = (video.currentTime / video.duration) * 100;
    progressFilled.style.width = `${percent}%`;
    timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
  }

  function setProgress(e) {
    const rect = progressBarContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    video.currentTime = pos * video.duration;
  }

  // Event Listeners for Video
  video.addEventListener('click', togglePlay);
  overlayPlayBtn.addEventListener('click', togglePlay);
  ctrlPlayPause.addEventListener('click', togglePlay);

  video.addEventListener('play', updatePlayIcons);
  video.addEventListener('pause', updatePlayIcons);
  video.addEventListener('timeupdate', updateProgress);

  ctrlMute.addEventListener('click', () => {
    video.muted = !video.muted;
    ctrlMute.innerHTML = video.muted
      ? '<i class="fa-solid fa-volume-xmark"></i>'
      : '<i class="fa-solid fa-volume-high"></i>';
  });

  ctrlFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      playerWrapper.requestFullscreen().catch(err => alert(err.message));
    } else {
      document.exitFullscreen();
    }
  });

  progressBarContainer.addEventListener('click', setProgress);

  if (btnReplay) {
    btnReplay.addEventListener('click', () => {
      video.currentTime = 0;
      video.play();
    });
  }
}

/* -------------------------------------------------------------------
   3. Interactive Letter Name Synchronizer
   ------------------------------------------------------------------- */
function initInteractiveLetter() {
  const nameInput = document.getElementById('name-input');
  const nameDisplay = document.getElementById('mom-name-display');

  if (nameInput && nameDisplay) {
    nameInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      nameDisplay.textContent = val || 'Mom';
    });
  }
}

/* -------------------------------------------------------------------
   4. Reasons Cards Click Animation
   ------------------------------------------------------------------- */
function initReasonsGrid() {
  const cards = document.querySelectorAll('.reason-card');
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      const rect = card.getBoundingClientRect();
      const clickX = e.clientX || (rect.left + rect.width / 2);
      const clickY = e.clientY || (rect.top + rect.height / 2);

      if (window.spawnHeartBurst) {
        window.spawnHeartBurst(clickX, clickY);
      }
    });
  });
}

/* -------------------------------------------------------------------
   5. Interactive Wish Wall
   ------------------------------------------------------------------- */
function initWishWall() {
  const wishInput = document.getElementById('wish-input');
  const btnAddWish = document.getElementById('btn-add-wish');
  const container = document.getElementById('wishes-container');

  if (!btnAddWish || !wishInput || !container) return;

  function postWish() {
    const text = wishInput.value.trim();
    if (!text) return;

    const chip = document.createElement('div');
    chip.className = 'wish-chip';
    chip.innerHTML = `<i class="fa-solid fa-quote-left"></i><span>${escapeHtml(text)}</span>`;

    container.prepend(chip);
    wishInput.value = '';

    if (window.spawnHeartBurst) {
      const rect = btnAddWish.getBoundingClientRect();
      window.spawnHeartBurst(rect.left, rect.top);
    }
  }

  btnAddWish.addEventListener('click', postWish);
  wishInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') postWish();
  });

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
}

/* -------------------------------------------------------------------
   6. Web Audio Synthesizer (Gentle Melody Toggle)
   ------------------------------------------------------------------- */
let audioCtx = null;
let isPlayingMelody = false;
let melodyInterval = null;

function initAudioMelody() {
  const btnAudio = document.getElementById('btn-audio-toggle');
  if (!btnAudio) return;

  const notes = [261.63, 329.63, 392.00, 523.25, 440.00, 349.23]; // C E G C A F notes
  let noteIndex = 0;

  function playTone(freq) {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 1.2);
  }

  btnAudio.addEventListener('click', () => {
    isPlayingMelody = !isPlayingMelody;

    if (isPlayingMelody) {
      btnAudio.style.background = '#ff6b8b';
      btnAudio.style.color = '#fff';
      noteIndex = 0;
      playTone(notes[noteIndex]);
      melodyInterval = setInterval(() => {
        noteIndex = (noteIndex + 1) % notes.length;
        playTone(notes[noteIndex]);
      }, 700);
    } else {
      btnAudio.style.background = '';
      btnAudio.style.color = '';
      if (melodyInterval) clearInterval(melodyInterval);
    }
  });
}

/* -------------------------------------------------------------------
   7. Hug / Heart Launcher
   ------------------------------------------------------------------- */
function initMagicLauncher() {
  const btnHug = document.getElementById('btn-hug-launcher');
  if (!btnHug) return;

  btnHug.addEventListener('click', () => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        if (window.spawnHeartBurst) {
          window.spawnHeartBurst(Math.random() * width, Math.random() * (height * 0.7));
        }
      }, i * 250);
    }
  });
}

/* -------------------------------------------------------------------
   8. Share Button
   ------------------------------------------------------------------- */
function initShareButton() {
  const btnShare = document.getElementById('btn-share-tribute');
  if (!btnShare) return;

  btnShare.addEventListener('click', () => {
    if (navigator.share) {
      navigator.share({
        title: "Happy Mother's Day!",
        text: "Check out this special Mother's Day video tribute page!",
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        const origText = btnShare.querySelector('span').textContent;
        btnShare.querySelector('span').textContent = 'Link Copied!';
        setTimeout(() => {
          btnShare.querySelector('span').textContent = origText;
        }, 2000);
      });
    }
  });
}
