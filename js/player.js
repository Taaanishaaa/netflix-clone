/**
 * Netflix Clone - Custom Video Player Controller
 */

const VideoPlayer = {
  overlayEl: null,
  videoEl: null,
  playPauseBtn: null,
  centerActionEl: null,
  timelineTrack: null,
  timelineProgress: null,
  timelineTooltip: null,
  timeDisplay: null,
  volumeBtn: null,
  volumeSlider: null,
  speedBtn: null,
  speedMenu: null,
  audioSubBtn: null,
  audioSubMenu: null,
  pipBtn: null,
  fullscreenBtn: null,
  skipBackBtn: null,
  skipFwdBtn: null,
  nextEpBtn: null,
  backBtn: null,
  titleEl: null,
  subtitleEl: null,

  currentMovie: null,
  currentEpisode: null,
  idleTimer: null,
  isDraggingTimeline: false,

  init() {
    this.overlayEl = document.getElementById("videoPlayerOverlay");
    this.videoEl = document.getElementById("playerVideo");
    this.playPauseBtn = document.getElementById("playerPlayBtn");
    this.centerActionEl = document.getElementById("playerCenterAction");
    this.timelineTrack = document.getElementById("timelineTrack");
    this.timelineProgress = document.getElementById("timelineProgress");
    this.timelineTooltip = document.getElementById("timelineTooltip");
    this.timeDisplay = document.getElementById("playerTimeDisplay");
    this.volumeBtn = document.getElementById("playerVolumeBtn");
    this.volumeSlider = document.getElementById("playerVolumeSlider");
    this.speedBtn = document.getElementById("playerSpeedBtn");
    this.speedMenu = document.getElementById("playerSpeedMenu");
    this.audioSubBtn = document.getElementById("playerAudioSubBtn");
    this.audioSubMenu = document.getElementById("playerAudioSubMenu");
    this.pipBtn = document.getElementById("playerPipBtn");
    this.fullscreenBtn = document.getElementById("playerFullscreenBtn");
    this.skipBackBtn = document.getElementById("playerSkipBackBtn");
    this.skipFwdBtn = document.getElementById("playerSkipFwdBtn");
    this.nextEpBtn = document.getElementById("playerNextEpBtn");
    this.backBtn = document.getElementById("playerBackBtn");
    this.titleEl = document.getElementById("playerMainTitle");
    this.subtitleEl = document.getElementById("playerSubTitle");

    this.bindEvents();
  },

  bindEvents() {
    if (!this.overlayEl || !this.videoEl) return;

    // Play / Pause toggles
    this.playPauseBtn.addEventListener("click", () => this.togglePlay());
    this.videoEl.addEventListener("click", () => this.togglePlay());
    this.videoEl.addEventListener("play", () => this.updatePlayState(true));
    this.videoEl.addEventListener("pause", () => this.updatePlayState(false));

    // Time update & Progress
    this.videoEl.addEventListener("timeupdate", () => this.onTimeUpdate());
    this.videoEl.addEventListener("loadedmetadata", () => this.onMetadataLoaded());

    // Timeline seeking
    const timelineContainer = document.getElementById("timelineContainer");
    timelineContainer.addEventListener("mousemove", (e) => this.onTimelineHover(e));
    timelineContainer.addEventListener("click", (e) => this.onTimelineSeek(e));

    // 10s skips
    this.skipBackBtn.addEventListener("click", () => this.seekRelative(-10));
    this.skipFwdBtn.addEventListener("click", () => this.seekRelative(10));

    // Volume & Mute
    this.volumeBtn.addEventListener("click", () => this.toggleMute());
    this.volumeSlider.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      this.videoEl.volume = val;
      this.videoEl.muted = val === 0;
      this.updateVolumeIcon();
    });

    // Speed Selector
    if (this.speedBtn && this.speedMenu) {
      this.speedBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.audioSubMenu) this.audioSubMenu.classList.remove("open");
        this.speedMenu.classList.toggle("open");
      });

      document.querySelectorAll(".speed-option").forEach(opt => {
        opt.addEventListener("click", (e) => {
          const speed = parseFloat(e.target.dataset.speed);
          this.setPlaybackSpeed(speed);
          this.speedMenu.classList.remove("open");
        });
      });
    }

    // Audio & Subtitles Selector
    if (this.audioSubBtn && this.audioSubMenu) {
      this.audioSubBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.speedMenu) this.speedMenu.classList.remove("open");
        this.audioSubMenu.classList.toggle("open");
      });

      this.audioSubMenu.querySelectorAll(".sub-option").forEach(opt => {
        opt.addEventListener("click", (e) => {
          this.audioSubMenu.querySelectorAll(".sub-option").forEach(o => o.classList.remove("active"));
          e.currentTarget.classList.add("active");
        });
      });

      this.audioSubMenu.querySelectorAll(".audio-option").forEach(opt => {
        opt.addEventListener("click", (e) => {
          this.audioSubMenu.querySelectorAll(".audio-option").forEach(o => o.classList.remove("active"));
          e.currentTarget.classList.add("active");
        });
      });
    }

    // Picture-in-Picture
    if (this.pipBtn) {
      this.pipBtn.addEventListener("click", () => {
        if (document.pictureInPictureElement) {
          document.exitPictureInPicture().catch(() => {});
        } else if (document.pictureInPictureEnabled && this.videoEl) {
          this.videoEl.requestPictureInPicture().catch(() => {});
        }
      });
    }

    // Fullscreen
    this.fullscreenBtn.addEventListener("click", () => this.toggleFullscreen());

    // Next Episode (if series)
    this.nextEpBtn.addEventListener("click", () => this.playNextEpisode());

    // Back to browse
    this.backBtn.addEventListener("click", () => this.close());

    // Idle mouse HUD hiding
    this.overlayEl.addEventListener("mousemove", () => this.resetIdleTimer());
    this.overlayEl.addEventListener("click", () => this.resetIdleTimer());

    // Global keyboard controls
    window.addEventListener("keydown", (e) => {
      if (!this.overlayEl.classList.contains("active")) return;
      if (e.code === "Space") {
        e.preventDefault();
        this.togglePlay();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        this.seekRelative(-10);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        this.seekRelative(10);
      } else if (e.code === "ArrowUp") {
        e.preventDefault();
        this.adjustVolume(0.1);
      } else if (e.code === "ArrowDown") {
        e.preventDefault();
        this.adjustVolume(-0.1);
      } else if (e.code === "KeyF") {
        this.toggleFullscreen();
      } else if (e.code === "KeyM") {
        this.toggleMute();
      } else if (e.code === "Escape") {
        this.close();
      }
    });

    // Close menus on outside click
    document.addEventListener("click", (e) => {
      if (this.speedBtn && !this.speedBtn.contains(e.target) && this.speedMenu && !this.speedMenu.contains(e.target)) {
        this.speedMenu.classList.remove("open");
      }
      if (this.audioSubBtn && !this.audioSubBtn.contains(e.target) && this.audioSubMenu && !this.audioSubMenu.contains(e.target)) {
        this.audioSubMenu.classList.remove("open");
      }
    });
  },

  open(movie, episode = null) {
    if (!movie) return;
    this.currentMovie = movie;
    this.currentEpisode = episode || (movie.episodes ? movie.episodes[0] : null);

    // Play Ta-Dum chime
    StorageManager.playTaDum();

    // Update Titles
    this.titleEl.textContent = movie.title;
    if (this.currentEpisode && movie.type === "series") {
      this.subtitleEl.textContent = `S1:E${this.currentEpisode.ep} ${this.currentEpisode.title}`;
      this.nextEpBtn.style.display = "flex";
    } else {
      this.subtitleEl.textContent = movie.releaseYear ? `${movie.releaseYear} • ${movie.duration}` : "";
      this.nextEpBtn.style.display = "none";
    }

    // Set Video Source
    this.videoEl.src = movie.videoUrl || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
    this.videoEl.currentTime = 0;
    this.overlayEl.classList.add("active");
    document.body.style.overflow = "hidden";

    // Play
    this.videoEl.play().catch(() => {});
    this.resetIdleTimer();
  },

  close() {
    this.videoEl.pause();
    this.videoEl.src = "";
    this.overlayEl.classList.remove("active");
    this.overlayEl.classList.remove("idle-hidden");
    document.body.style.overflow = "";
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  },

  togglePlay() {
    if (this.videoEl.paused) {
      this.videoEl.play();
      this.showCenterRipple("play");
    } else {
      this.videoEl.pause();
      this.showCenterRipple("pause");
    }
  },

  updatePlayState(isPlaying) {
    this.playPauseBtn.innerHTML = isPlaying
      ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`
      : `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
  },

  showCenterRipple(type) {
    if (!this.centerActionEl) return;
    this.centerActionEl.innerHTML = type === "play"
      ? `<div class="center-action-circle"><svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>`
      : `<div class="center-action-circle"><svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></div>`;
    
    this.centerActionEl.classList.add("animate");
    setTimeout(() => {
      this.centerActionEl.classList.remove("animate");
    }, 450);
  },

  onTimeUpdate() {
    if (!this.videoEl.duration) return;
    const progressPercent = (this.videoEl.currentTime / this.videoEl.duration) * 100;
    this.timelineProgress.style.width = `${progressPercent}%`;

    const curr = this.formatTime(this.videoEl.currentTime);
    const dur = this.formatTime(this.videoEl.duration);
    this.timeDisplay.textContent = `${curr} / ${dur}`;

    // Update Continue Watching Progress
    if (this.currentMovie) {
      const remainingSecs = Math.max(0, this.videoEl.duration - this.videoEl.currentTime);
      const remainingMins = Math.ceil(remainingSecs / 60);
      const timeLeft = `${remainingMins}m remaining`;
      const epTitle = this.currentEpisode ? `S1:E${this.currentEpisode.ep} ${this.currentEpisode.title}` : null;
      StorageManager.updateContinueWatchingProgress(this.currentMovie.id, Math.round(progressPercent), timeLeft, epTitle);
    }
  },

  onMetadataLoaded() {
    this.onTimeUpdate();
  },

  onTimelineHover(e) {
    if (!this.videoEl.duration) return;
    const rect = this.timelineTrack.getBoundingClientRect();
    const pos = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = pos / rect.width;
    const targetTime = percent * this.videoEl.duration;

    this.timelineTooltip.style.left = `${pos}px`;
    this.timelineTooltip.textContent = this.formatTime(targetTime);
  },

  onTimelineSeek(e) {
    if (!this.videoEl.duration) return;
    const rect = this.timelineTrack.getBoundingClientRect();
    const pos = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = pos / rect.width;
    this.videoEl.currentTime = percent * this.videoEl.duration;
  },

  seekRelative(seconds) {
    if (!this.videoEl.duration) return;
    this.videoEl.currentTime = Math.max(0, Math.min(this.videoEl.currentTime + seconds, this.videoEl.duration));
  },

  adjustVolume(delta) {
    const newVol = Math.max(0, Math.min(1, this.videoEl.volume + delta));
    this.videoEl.volume = newVol;
    this.videoEl.muted = newVol === 0;
    this.updateVolumeIcon();
  },

  toggleMute() {
    this.videoEl.muted = !this.videoEl.muted;
    this.updateVolumeIcon();
  },

  updateVolumeIcon() {
    const isMuted = this.videoEl.muted || this.videoEl.volume === 0;
    this.volumeBtn.innerHTML = isMuted
      ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`
      : `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;
    this.volumeSlider.value = isMuted ? 0 : this.videoEl.volume;
  },

  setPlaybackSpeed(speed) {
    this.videoEl.playbackRate = speed;
    this.speedBtn.textContent = `${speed}x`;
    document.querySelectorAll(".speed-option").forEach(opt => {
      opt.classList.toggle("active", parseFloat(opt.dataset.speed) === speed);
    });
  },

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      this.overlayEl.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  },

  playNextEpisode() {
    if (!this.currentMovie || !this.currentMovie.episodes || !this.currentEpisode) return;
    const currentIndex = this.currentMovie.episodes.findIndex(ep => ep.ep === this.currentEpisode.ep);
    if (currentIndex >= 0 && currentIndex < this.currentMovie.episodes.length - 1) {
      const nextEp = this.currentMovie.episodes[currentIndex + 1];
      this.open(this.currentMovie, nextEp);
    }
  },

  resetIdleTimer() {
    this.overlayEl.classList.remove("idle-hidden");
    clearTimeout(this.idleTimer);
    if (!this.videoEl.paused) {
      this.idleTimer = setTimeout(() => {
        this.overlayEl.classList.add("idle-hidden");
      }, 3500);
    }
  },

  formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
};
