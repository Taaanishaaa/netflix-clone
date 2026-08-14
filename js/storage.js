/**
 * Netflix Clone - Storage & State Management
 * Handles LocalStorage persistence for My List, Liked titles, Continue Watching, and Audio effects
 */

const STORAGE_KEYS = {
  MY_LIST: "netflix_clone_my_list",
  LIKES: "netflix_clone_likes",
  ACTIVE_PROFILE: "netflix_clone_profile",
  VOLUME_MUTED: "netflix_clone_muted",
  CONTINUE_WATCHING: "netflix_clone_continue_watching",
  SUBTITLES: "netflix_clone_subtitles",
  AUDIO_TRACK: "netflix_clone_audio_track"
};

const StorageManager = {
  /**
   * Retrieve list of saved title IDs
   */
  getMyList() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MY_LIST);
      return data ? JSON.parse(data) : ["stranger-things", "arcane"];
    } catch (e) {
      return ["stranger-things", "arcane"];
    }
  },

  /**
   * Check if a title ID exists in My List
   */
  isInMyList(id) {
    const list = this.getMyList();
    return list.includes(id);
  },

  /**
   * Toggle a title in My List
   */
  toggleMyList(id) {
    let list = this.getMyList();
    let isAdded = false;
    if (list.includes(id)) {
      list = list.filter(item => item !== id);
      isAdded = false;
    } else {
      list.push(id);
      isAdded = true;
    }
    try {
      localStorage.setItem(STORAGE_KEYS.MY_LIST, JSON.stringify(list));
    } catch (e) {}
    return isAdded;
  },

  /**
   * Get ratings/likes mapping { [id]: 1 | -1 }
   */
  getLikes() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LIKES);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  },

  /**
   * Toggle like state for a title (1: Liked, 0: Neutral)
   */
  toggleLike(id) {
    const likes = this.getLikes();
    const current = likes[id] || 0;
    const next = current === 1 ? 0 : 1;
    likes[id] = next;
    try {
      localStorage.setItem(STORAGE_KEYS.LIKES, JSON.stringify(likes));
    } catch (e) {}
    return next;
  },

  /**
   * Get active profile
   */
  getProfile() {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_PROFILE) || "user";
    } catch (e) {
      return "user";
    }
  },

  /**
   * Set active profile ("user" | "kids" | "cinephile")
   */
  setProfile(profileId) {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_PROFILE, profileId);
    } catch (e) {}
  },

  /**
   * Get Continue Watching items
   */
  getContinueWatching() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONTINUE_WATCHING);
      return data ? JSON.parse(data) : CONTINUE_WATCHING;
    } catch (e) {
      return CONTINUE_WATCHING;
    }
  },

  removeContinueWatching(movieId) {
    let list = this.getContinueWatching();
    list = list.filter(item => item.movieId !== movieId);
    try {
      localStorage.setItem(STORAGE_KEYS.CONTINUE_WATCHING, JSON.stringify(list));
    } catch (e) {}
    return list;
  },

  updateContinueWatchingProgress(movieId, progressPercent, timeLeft, episodeTitle) {
    let list = this.getContinueWatching();
    const idx = list.findIndex(i => i.movieId === movieId);
    if (idx >= 0) {
      list[idx].progress = progressPercent;
      list[idx].timeLeft = timeLeft;
      if (episodeTitle) list[idx].episodeTitle = episodeTitle;
    } else {
      list.unshift({
        movieId,
        progress: progressPercent,
        timeLeft,
        episodeTitle
      });
    }
    try {
      localStorage.setItem(STORAGE_KEYS.CONTINUE_WATCHING, JSON.stringify(list));
    } catch (e) {}
  },

  /**
   * Global audio mute setting
   */
  isMuted() {
    try {
      const val = localStorage.getItem(STORAGE_KEYS.VOLUME_MUTED);
      return val === null ? true : val === "true";
    } catch (e) {
      return true;
    }
  },

  setMuted(muted) {
    try {
      localStorage.setItem(STORAGE_KEYS.VOLUME_MUTED, String(muted));
    } catch (e) {}
  },

  /**
   * Synthesizes the iconic Netflix "Ta-Dum" chime using Web Audio API
   */
  playTaDum() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      const now = ctx.currentTime;

      // Note 1: Deep thump / bass "Ta"
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(80, now);
      osc1.frequency.exponentialRampToValueAtTime(40, now + 0.35);

      gain1.gain.setValueAtTime(0.6, now);
      gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.35);

      // Note 2: Majestic resonant cinematic chord "DUMMM"
      const osc2 = ctx.createOscillator();
      const osc3 = ctx.createOscillator();
      const gain2 = ctx.createGain();

      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(110, now + 0.28);
      osc2.frequency.exponentialRampToValueAtTime(55, now + 1.6);

      osc3.type = "sine";
      osc3.frequency.setValueAtTime(220, now + 0.28);
      osc3.frequency.exponentialRampToValueAtTime(110, now + 1.8);

      gain2.gain.setValueAtTime(0.001, now);
      gain2.gain.setValueAtTime(0.7, now + 0.28);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

      osc2.connect(gain2);
      osc3.connect(gain2);
      gain2.connect(ctx.destination);

      osc2.start(now + 0.28);
      osc3.start(now + 0.28);
      osc2.stop(now + 1.8);
      osc3.stop(now + 1.8);
    } catch (e) {
      console.log("AudioContext playback prevented by browser policy until interaction.");
    }
  }
};
