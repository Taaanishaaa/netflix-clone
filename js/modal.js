/**
 * Netflix Clone - Title Detail Modal Controller
 */

const TitleModal = {
  backdropEl: null,
  closeBtn: null,
  mediaContainer: null,
  titleEl: null,
  playBtn: null,
  myListBtn: null,
  likeBtn: null,
  soundBtn: null,
  matchScoreEl: null,
  releaseYearEl: null,
  ageBadgeEl: null,
  durationEl: null,
  synopsisEl: null,
  castLineEl: null,
  genresLineEl: null,
  creatorLineEl: null,
  episodesSection: null,
  episodesList: null,
  recomSection: null,
  recomGrid: null,

  currentMovie: null,
  isHeaderMuted: true,

  init() {
    this.backdropEl = document.getElementById("titleModalBackdrop");
    this.closeBtn = document.getElementById("modalCloseBtn");
    this.mediaContainer = document.getElementById("modalHeaderMedia");
    this.titleEl = document.getElementById("modalTitle");
    this.playBtn = document.getElementById("modalPlayBtn");
    this.myListBtn = document.getElementById("modalMyListBtn");
    this.likeBtn = document.getElementById("modalLikeBtn");
    this.soundBtn = document.getElementById("modalSoundToggle");
    this.matchScoreEl = document.getElementById("modalMatchScore");
    this.releaseYearEl = document.getElementById("modalReleaseYear");
    this.ageBadgeEl = document.getElementById("modalAgeBadge");
    this.durationEl = document.getElementById("modalDuration");
    this.synopsisEl = document.getElementById("modalSynopsis");
    this.castLineEl = document.getElementById("modalCastLine");
    this.genresLineEl = document.getElementById("modalGenresLine");
    this.creatorLineEl = document.getElementById("modalCreatorLine");
    this.episodesSection = document.getElementById("modalEpisodesSection");
    this.episodesList = document.getElementById("modalEpisodesList");
    this.recomSection = document.getElementById("modalRecomSection");
    this.recomGrid = document.getElementById("modalRecomGrid");

    this.bindEvents();
  },

  bindEvents() {
    if (!this.backdropEl) return;

    // Close on X or Backdrop click
    this.closeBtn.addEventListener("click", () => this.close());
    this.backdropEl.addEventListener("click", (e) => {
      if (e.target === this.backdropEl) this.close();
    });

    // Play action
    this.playBtn.addEventListener("click", () => {
      if (this.currentMovie) {
        this.close();
        VideoPlayer.open(this.currentMovie);
      }
    });

    // My List toggle
    this.myListBtn.addEventListener("click", () => {
      if (!this.currentMovie) return;
      const isAdded = StorageManager.toggleMyList(this.currentMovie.id);
      this.updateMyListButton(isAdded);
      // Refresh any UI lists if needed
      window.dispatchEvent(new CustomEvent("myListUpdated"));
    });

    // Like toggle
    this.likeBtn.addEventListener("click", () => {
      if (!this.currentMovie) return;
      const status = StorageManager.toggleLike(this.currentMovie.id);
      this.updateLikeButton(status === 1);
    });

    // Sound toggle on modal video
    this.soundBtn.addEventListener("click", () => {
      const vid = this.mediaContainer.querySelector("video");
      if (vid) {
        this.isHeaderMuted = !this.isHeaderMuted;
        vid.muted = this.isHeaderMuted;
        this.updateSoundButton();
      }
    });

    // Global Escape key
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.backdropEl.classList.contains("active") && !document.getElementById("videoPlayerOverlay").classList.contains("active")) {
        this.close();
      }
    });
  },

  open(movieId) {
    const movie = NETFLIX_DATA.find(m => m.id === movieId);
    if (!movie) return;
    this.currentMovie = movie;

    // Render Media (Video or Backdrop)
    this.mediaContainer.innerHTML = `
      <video autoplay loop muted playsinline poster="${movie.backdrop}">
        <source src="${movie.videoUrl}" type="video/mp4">
      </video>
      <div class="modal-header-gradient"></div>
    `;
    this.isHeaderMuted = true;
    this.updateSoundButton();

    // Populate Details
    this.titleEl.textContent = movie.title;
    this.matchScoreEl.textContent = `${movie.matchScore}% Match`;
    this.releaseYearEl.textContent = movie.releaseYear;
    this.ageBadgeEl.textContent = movie.ageRating;
    this.durationEl.textContent = movie.type === "series" ? movie.seasons : movie.duration;
    this.synopsisEl.textContent = movie.description;

    // Cast & Genres
    this.castLineEl.innerHTML = movie.cast ? movie.cast.map(actor => `<a>${actor}</a>`).join(", ") : "N/A";
    this.genresLineEl.innerHTML = movie.genres ? movie.genres.map(g => `<a>${g}</a>`).join(", ") : "N/A";
    this.creatorLineEl.innerHTML = movie.creator ? `<a>${movie.creator}</a>` : "N/A";

    // Update List & Like status
    this.updateMyListButton(StorageManager.isInMyList(movie.id));
    const likes = StorageManager.getLikes();
    this.updateLikeButton(likes[movie.id] === 1);

    // Episodes Section (if TV show)
    if (movie.type === "series" && movie.episodes && movie.episodes.length > 0) {
      this.episodesSection.style.display = "block";
      this.episodesList.innerHTML = movie.episodes.map(ep => `
        <div class="episode-item" data-ep="${ep.ep}">
          <div class="episode-num">${ep.ep}</div>
          <div class="episode-thumb-wrap">
            <img src="${ep.thumbnail}" alt="${ep.title}">
            <div class="episode-play-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>
          <div class="episode-info">
            <div class="episode-info-top">
              <h4>${ep.title}</h4>
              <span class="episode-duration">${ep.duration}</span>
            </div>
            <p class="episode-desc">${ep.description}</p>
          </div>
        </div>
      `).join("");

      // Bind episode click to launch directly in player
      this.episodesList.querySelectorAll(".episode-item").forEach(item => {
        item.addEventListener("click", () => {
          const epNum = parseInt(item.dataset.ep, 10);
          const targetEp = movie.episodes.find(e => e.ep === epNum);
          this.close();
          VideoPlayer.open(movie, targetEp);
        });
      });
    } else {
      this.episodesSection.style.display = "none";
    }

    // Recommendations Section ("More Like This")
    const similarTitles = NETFLIX_DATA.filter(m => m.id !== movie.id && (m.category.some(c => movie.category.includes(c)) || m.genres.some(g => movie.genres.includes(g)))).slice(0, 6);

    if (similarTitles.length > 0) {
      this.recomSection.style.display = "block";
      this.recomGrid.innerHTML = similarTitles.map(sim => `
        <div class="recom-card" data-id="${sim.id}">
          <div class="recom-thumb-wrap">
            <img src="${sim.backdrop || sim.poster}" alt="${sim.title}">
            <span class="recom-duration-tag">${sim.type === "series" ? sim.seasons : sim.duration}</span>
          </div>
          <div class="recom-body">
            <div class="recom-meta-row">
              <span class="match-score">${sim.matchScore}% Match</span>
              <span class="card-age-tag">${sim.ageRating}</span>
              <button class="round-icon-btn recom-add-btn" data-id="${sim.id}" title="Add to My List">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="${StorageManager.isInMyList(sim.id) ? 'M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z' : 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'}"/>
                </svg>
              </button>
            </div>
            <p class="recom-desc">${sim.description}</p>
          </div>
        </div>
      `).join("");

      // Bind recommendation clicks
      this.recomGrid.querySelectorAll(".recom-card").forEach(card => {
        card.addEventListener("click", (e) => {
          if (e.target.closest(".recom-add-btn")) {
            e.stopPropagation();
            const btn = e.target.closest(".recom-add-btn");
            const simId = btn.dataset.id;
            const added = StorageManager.toggleMyList(simId);
            btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="${added ? 'M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z' : 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'}"/></svg>`;
            window.dispatchEvent(new CustomEvent("myListUpdated"));
            return;
          }
          const id = card.dataset.id;
          this.open(id);
          this.backdropEl.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    } else {
      this.recomSection.style.display = "none";
    }

    // Show modal
    this.backdropEl.classList.add("active");
    document.body.style.overflow = "hidden";
  },

  close() {
    this.backdropEl.classList.remove("active");
    document.body.style.overflow = "";
    const vid = this.mediaContainer.querySelector("video");
    if (vid) {
      vid.pause();
      vid.src = "";
    }
  },

  updateMyListButton(isAdded) {
    this.myListBtn.innerHTML = isAdded
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`;
    this.myListBtn.title = isAdded ? "Remove from My List" : "Add to My List";
  },

  updateLikeButton(isLiked) {
    this.likeBtn.classList.toggle("active-action", isLiked);
    this.likeBtn.innerHTML = isLiked
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 21h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h-9zm-6 0h4V9H3v12z"/></svg>`;
  },

  updateSoundButton() {
    this.soundBtn.innerHTML = this.isHeaderMuted
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;
  }
};
