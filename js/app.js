/**
 * Netflix Clone - Main Application Orchestrator
 */

document.addEventListener("DOMContentLoaded", () => {
  App.init();
});

const App = {
  currentTab: "home",
  activeProfile: "user",
  currentHeroIndex: 0,
  heroInterval: null,
  heroVideoTimeout: null,
  isHeroMuted: true,
  currentGenreFilter: "All",
  currentSortBy: "suggested",

  init() {
    this.activeProfile = StorageManager.getProfile();
    this.isHeroMuted = StorageManager.isMuted();

    // Initialize Submodules
    TitleModal.init();
    VideoPlayer.init();

    // Setup Components
    this.initNavbar();
    this.initHeroBillboard();
    this.renderCategoryRows();
    this.initSearch();
    this.initProfileSwitcher();
    this.initNotifications();
    this.initShortcutsModal();
    this.bindGlobalEvents();
  },

  /* ==========================================================================
     Navbar & Scroll Transparency
     ========================================================================== */
  initNavbar() {
    const navbar = document.getElementById("netflixNavbar");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });

    // Nav Links (Tabs)
    document.querySelectorAll(".nav-item").forEach(item => {
      item.addEventListener("click", (e) => {
        const tab = e.currentTarget.dataset.tab;
        this.switchTab(tab);
      });
    });

    // Brand Logo Click
    const brandLogo = document.getElementById("brandLogoHome");
    if (brandLogo) {
      brandLogo.addEventListener("click", (e) => {
        e.preventDefault();
        this.switchTab("home");
      });
    }
  },

  switchTab(tab) {
    this.currentTab = tab;
    this.currentGenreFilter = "All";
    this.currentSortBy = "suggested";

    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.toggle("active", item.dataset.tab === tab);
    });

    const billboard = document.getElementById("heroBillboard");
    const mainBrowse = document.getElementById("mainBrowseContent");
    const categoryView = document.getElementById("categoryViewSection");
    const searchSection = document.getElementById("searchResultsSection");

    // Hide search results if switching tabs
    searchSection.style.display = "none";

    if (tab === "home") {
      billboard.style.display = "flex";
      mainBrowse.style.display = "block";
      categoryView.style.display = "none";
      this.renderCategoryRows();
      this.renderHeroSpotlight(HERO_SPOTLIGHTS[this.currentHeroIndex]);
    } else if (tab === "mylist") {
      billboard.style.display = "none";
      mainBrowse.style.display = "none";
      categoryView.style.display = "block";
      this.renderMyListView();
    } else {
      billboard.style.display = "none";
      mainBrowse.style.display = "none";
      categoryView.style.display = "block";
      this.renderFilteredView(tab);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  /* ==========================================================================
     Hero Billboard
     ========================================================================== */
  initHeroBillboard() {
    const heroMovie = HERO_SPOTLIGHTS[0];
    this.renderHeroSpotlight(heroMovie);

    // Hero buttons
    const playBtn = document.getElementById("heroPlayBtn");
    const infoBtn = document.getElementById("heroMoreInfoBtn");
    const soundBtn = document.getElementById("heroSoundBtn");

    playBtn.addEventListener("click", () => {
      const current = HERO_SPOTLIGHTS[this.currentHeroIndex];
      VideoPlayer.open(current);
    });

    infoBtn.addEventListener("click", () => {
      const current = HERO_SPOTLIGHTS[this.currentHeroIndex];
      TitleModal.open(current.id);
    });

    soundBtn.addEventListener("click", () => {
      this.isHeroMuted = !this.isHeroMuted;
      StorageManager.setMuted(this.isHeroMuted);
      const vid = document.querySelector("#billboardMedia video");
      if (vid) vid.muted = this.isHeroMuted;
      this.updateHeroSoundUI();
    });

    // Auto rotate hero spotlight every 25 seconds
    this.heroInterval = setInterval(() => {
      if (this.currentTab === "home") {
        this.currentHeroIndex = (this.currentHeroIndex + 1) % HERO_SPOTLIGHTS.length;
        this.renderHeroSpotlight(HERO_SPOTLIGHTS[this.currentHeroIndex]);
      }
    }, 25000);
  },

  renderHeroSpotlight(movie) {
    if (!movie) return;
    const mediaEl = document.getElementById("billboardMedia");
    const titleEl = document.getElementById("heroTitle");
    const taglineEl = document.getElementById("heroTagline");
    const descEl = document.getElementById("heroDesc");
    const ageBadgeEl = document.getElementById("heroAgeBadge");

    // Backdrop Image first
    mediaEl.innerHTML = `
      <img class="billboard-bg-img" src="${movie.backdrop}" alt="${movie.title}">
    `;

    titleEl.textContent = movie.title;
    taglineEl.textContent = movie.tagline || "";
    descEl.textContent = movie.description;
    ageBadgeEl.textContent = movie.ageRating;

    this.updateHeroSoundUI();

    // After 1.5s delay, smoothly fade into muted video ambient preview
    clearTimeout(this.heroVideoTimeout);
    this.heroVideoTimeout = setTimeout(() => {
      if (this.currentTab === "home") {
        mediaEl.innerHTML = `
          <video class="billboard-bg-video" autoplay loop ${this.isHeroMuted ? 'muted' : ''} playsinline poster="${movie.backdrop}">
            <source src="${movie.videoUrl}" type="video/mp4">
          </video>
        `;
      }
    }, 1800);
  },

  updateHeroSoundUI() {
    const soundBtn = document.getElementById("heroSoundBtn");
    soundBtn.innerHTML = this.isHeroMuted
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;
  },

  /* ==========================================================================
     Category Rows & Carousels Rendering
     ========================================================================== */
  renderCategoryRows() {
    const container = document.getElementById("rowsContainer");
    container.innerHTML = "";

    // Filter database if Kids profile active
    const dataset = this.activeProfile === "kids"
      ? NETFLIX_DATA.filter(m => m.ageRating === "7+" || m.category.includes("kids"))
      : NETFLIX_DATA;

    ROW_CATEGORIES.forEach(cat => {
      // Continue Watching Row
      if (cat.isContinueWatching) {
        const cwList = StorageManager.getContinueWatching();
        if (cwList.length > 0) {
          const cwRowEl = document.createElement("div");
          cwRowEl.className = "category-row continue-watching-row";
          cwRowEl.innerHTML = `
            <div class="row-header">
              <h2 class="row-title">Continue Watching for ${this.activeProfile === 'kids' ? 'Kids' : 'Alex'}</h2>
            </div>
            <div class="carousel-wrapper">
              <button class="slider-handle prev" aria-label="Previous">‹</button>
              <div class="carousel-track">
                ${cwList.map(cw => {
                  const m = NETFLIX_DATA.find(item => item.id === cw.movieId);
                  if (!m) return "";
                  return `
                    <div class="continue-card" data-id="${m.id}">
                      <img src="${m.backdrop || m.poster}" alt="${m.title}" loading="lazy">
                      ${cw.episodeTitle ? `<span class="continue-card-sublabel">${cw.episodeTitle}</span>` : ''}
                      <div class="continue-hover-play">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                      </div>
                      <div class="continue-card-progress-bar">
                        <div class="continue-card-progress-fill" style="width: ${cw.progress}%"></div>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
              <button class="slider-handle next" aria-label="Next">›</button>
            </div>
          `;
          container.appendChild(cwRowEl);
          this.attachContinueWatchingEvents(cwRowEl);
        }
        return;
      }

      let items = dataset.filter(cat.filter);
      if (items.length === 0) return;

      if (cat.isTop10Row) {
        items = [...items].sort((a, b) => a.isTop10 - b.isTop10).slice(0, 10);
      }

      const rowEl = document.createElement("div");
      rowEl.className = `category-row ${cat.isOriginalsRow ? 'tall-row' : ''} ${cat.isTop10Row ? 'top10-row' : ''}`;
      rowEl.dataset.categoryId = cat.id;

      rowEl.innerHTML = `
        <div class="row-header">
          <h2 class="row-title">${cat.title}</h2>
          <div class="row-explore-hint">
            <span>Explore All</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
          </div>
        </div>
        <div class="carousel-wrapper">
          <button class="slider-handle prev" aria-label="Previous">‹</button>
          <div class="carousel-track" id="track-${cat.id}">
            ${items.map((item, idx) => cat.isTop10Row ? this.renderTop10CardHtml(item, idx + 1) : this.renderMovieCardHtml(item, cat.isOriginalsRow)).join("")}
          </div>
          <button class="slider-handle next" aria-label="Next">›</button>
        </div>
      `;

      container.appendChild(rowEl);
      this.attachRowEvents(rowEl);
    });
  },

  attachContinueWatchingEvents(rowEl) {
    const track = rowEl.querySelector(".carousel-track");
    const prevBtn = rowEl.querySelector(".slider-handle.prev");
    const nextBtn = rowEl.querySelector(".slider-handle.next");

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" }));
      nextBtn.addEventListener("click", () => track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" }));
    }

    rowEl.querySelectorAll(".continue-card").forEach(card => {
      const movieId = card.dataset.id;
      const movie = NETFLIX_DATA.find(m => m.id === movieId);
      card.addEventListener("click", () => {
        VideoPlayer.open(movie);
      });
    });
  },

  renderMovieCardHtml(movie, isTall = false) {
    const isInList = StorageManager.isInMyList(movie.id);
    const isLiked = StorageManager.getLikes()[movie.id] === 1;
    const thumbImg = isTall ? (movie.poster || movie.backdrop) : (movie.backdrop || movie.poster);

    return `
      <div class="movie-card" data-id="${movie.id}">
        <img class="movie-card-thumb" src="${thumbImg}" alt="${movie.title}" loading="lazy">
        <div class="card-hover-overlay">
          <div class="card-actions-row">
            <div class="card-action-btns-left">
              <button class="round-icon-btn btn-play-mini" title="Play">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </button>
              <button class="round-icon-btn btn-list-mini ${isInList ? 'active-action' : ''}" title="${isInList ? 'Remove from My List' : 'Add to My List'}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="${isInList ? 'M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z' : 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'}"/>
                </svg>
              </button>
              <button class="round-icon-btn btn-like-mini ${isLiked ? 'active-action' : ''}" title="I like this">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
                </svg>
              </button>
            </div>
            <button class="round-icon-btn btn-expand-mini" title="More Info">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>
            </button>
          </div>
          <div class="card-meta-row">
            <span class="match-score">${movie.matchScore}% Match</span>
            <span class="card-age-tag">${movie.ageRating}</span>
            <span>${movie.type === "series" ? movie.seasons : movie.duration}</span>
            <span class="quality-badge">HD</span>
          </div>
          <div class="card-genres-row">
            ${movie.genres.slice(0, 3).map((g, i) => `${i > 0 ? '<span class="genre-dot">•</span>' : ''}<span>${g}</span>`).join("")}
          </div>
        </div>
      </div>
    `;
  },

  renderTop10CardHtml(movie, rank) {
    const isInList = StorageManager.isInMyList(movie.id);

    return `
      <div class="top10-card" data-id="${movie.id}">
        <div class="top10-rank-number">${rank}</div>
        <div class="movie-card" data-id="${movie.id}">
          <img class="movie-card-thumb" src="${movie.poster || movie.backdrop}" alt="${movie.title}" loading="lazy">
          <div class="card-hover-overlay">
            <div class="card-actions-row">
              <div class="card-action-btns-left">
                <button class="round-icon-btn btn-play-mini" title="Play">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
                <button class="round-icon-btn btn-list-mini ${isInList ? 'active-action' : ''}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="${isInList ? 'M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z' : 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'}"/>
                  </svg>
                </button>
              </div>
              <button class="round-icon-btn btn-expand-mini">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>
              </button>
            </div>
            <div class="card-meta-row">
              <span class="match-score">${movie.matchScore}% Match</span>
              <span class="card-age-tag">${movie.ageRating}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  attachRowEvents(rowEl) {
    const track = rowEl.querySelector(".carousel-track");
    const prevBtn = rowEl.querySelector(".slider-handle.prev");
    const nextBtn = rowEl.querySelector(".slider-handle.next");

    prevBtn.addEventListener("click", () => {
      const scrollAmount = track.clientWidth * 0.8;
      track.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });

    nextBtn.addEventListener("click", () => {
      const scrollAmount = track.clientWidth * 0.8;
      track.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });

    rowEl.querySelectorAll(".movie-card").forEach(card => {
      const movieId = card.dataset.id;
      const movie = NETFLIX_DATA.find(m => m.id === movieId);

      card.addEventListener("click", (e) => {
        if (e.target.closest(".btn-play-mini")) {
          e.stopPropagation();
          VideoPlayer.open(movie);
          return;
        }

        if (e.target.closest(".btn-list-mini")) {
          e.stopPropagation();
          const btn = e.target.closest(".btn-list-mini");
          const isAdded = StorageManager.toggleMyList(movieId);
          btn.classList.toggle("active-action", isAdded);
          btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="${isAdded ? 'M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z' : 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'}"/></svg>`;
          window.dispatchEvent(new CustomEvent("myListUpdated"));
          return;
        }

        if (e.target.closest(".btn-like-mini")) {
          e.stopPropagation();
          const btn = e.target.closest(".btn-like-mini");
          const status = StorageManager.toggleLike(movieId);
          btn.classList.toggle("active-action", status === 1);
          return;
        }

        TitleModal.open(movieId);
      });
    });
  },

  /* ==========================================================================
     My List View & Category Filters
     ========================================================================== */
  renderMyListView() {
    const categoryView = document.getElementById("categoryViewSection");
    const listIds = StorageManager.getMyList();
    const myMovies = NETFLIX_DATA.filter(m => listIds.includes(m.id));

    if (myMovies.length === 0) {
      categoryView.innerHTML = `
        <h1 class="section-header-title">My List</h1>
        <div class="empty-state">
          <svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
          <h3>Your List is empty</h3>
          <p>Explore movies and TV shows, and click the "+" icon to add them to your watchlist.</p>
        </div>
      `;
    } else {
      categoryView.innerHTML = `
        <h1 class="section-header-title">My List (${myMovies.length})</h1>
        <div class="results-grid">
          ${myMovies.map(m => this.renderMovieCardHtml(m, false)).join("")}
        </div>
      `;
      this.attachGridCardEvents(categoryView);
    }
  },

  renderFilteredView(tab) {
    const categoryView = document.getElementById("categoryViewSection");
    let baseItems = [];
    let title = "";

    if (tab === "tv") {
      baseItems = NETFLIX_DATA.filter(m => m.type === "series");
      title = "TV Shows";
    } else if (tab === "movies") {
      baseItems = NETFLIX_DATA.filter(m => m.type === "movie");
      title = "Movies";
    } else if (tab === "popular") {
      baseItems = NETFLIX_DATA.filter(m => m.isTrending || m.isTop10 !== undefined);
      title = "New & Popular";
    } else if (tab === "languages") {
      baseItems = NETFLIX_DATA;
      title = "Browse by Languages";
    }

    if (this.activeProfile === "kids") {
      baseItems = baseItems.filter(m => m.ageRating === "7+" || m.category.includes("kids"));
    }

    // Filter by selected genre pill
    let items = baseItems;
    if (this.currentGenreFilter !== "All") {
      items = items.filter(m => m.genres.some(g => g.toLowerCase().includes(this.currentGenreFilter.toLowerCase())) || m.category.includes(this.currentGenreFilter.toLowerCase()));
    }

    // Sort items
    if (this.currentSortBy === "year") {
      items = [...items].sort((a, b) => b.releaseYear - a.releaseYear);
    } else if (this.currentSortBy === "match") {
      items = [...items].sort((a, b) => b.matchScore - a.matchScore);
    } else if (this.currentSortBy === "title") {
      items = [...items].sort((a, b) => a.title.localeCompare(b.title));
    }

    categoryView.innerHTML = `
      <div class="category-filter-bar">
        <h1 class="section-header-title" style="margin-bottom: 0;">${title}</h1>
        <div class="sort-select-wrap">
          <span>Sort by</span>
          <select class="sort-dropdown" id="categorySortSelect">
            <option value="suggested" ${this.currentSortBy === 'suggested' ? 'selected' : ''}>Suggestions for you</option>
            <option value="year" ${this.currentSortBy === 'year' ? 'selected' : ''}>Release Year</option>
            <option value="match" ${this.currentSortBy === 'match' ? 'selected' : ''}>Top Match %</option>
            <option value="title" ${this.currentSortBy === 'title' ? 'selected' : ''}>A-Z</option>
          </select>
        </div>
      </div>

      <div class="genre-pills-wrap" style="margin-bottom: 24px;">
        ${GENRE_TAGS.map(genre => `
          <button class="genre-pill ${this.currentGenreFilter === genre ? 'active' : ''}" data-genre="${genre}">
            ${genre}
          </button>
        `).join("")}
      </div>

      <div class="results-grid">
        ${items.length > 0 ? items.map(m => this.renderMovieCardHtml(m, false)).join("") : `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3>No titles found for "${this.currentGenreFilter}"</h3>
            <p>Try selecting another genre pill or resetting your filter.</p>
          </div>
        `}
      </div>
    `;

    // Bind Genre Pills
    categoryView.querySelectorAll(".genre-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        this.currentGenreFilter = pill.dataset.genre;
        this.renderFilteredView(tab);
      });
    });

    // Bind Sort select
    const sortSelect = categoryView.querySelector("#categorySortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        this.currentSortBy = e.target.value;
        this.renderFilteredView(tab);
      });
    }

    this.attachGridCardEvents(categoryView);
  },

  attachGridCardEvents(container) {
    container.querySelectorAll(".movie-card").forEach(card => {
      const movieId = card.dataset.id;
      const movie = NETFLIX_DATA.find(m => m.id === movieId);

      card.addEventListener("click", (e) => {
        if (e.target.closest(".btn-play-mini")) {
          e.stopPropagation();
          VideoPlayer.open(movie);
          return;
        }
        if (e.target.closest(".btn-list-mini")) {
          e.stopPropagation();
          const btn = e.target.closest(".btn-list-mini");
          const isAdded = StorageManager.toggleMyList(movieId);
          btn.classList.toggle("active-action", isAdded);
          btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="${isAdded ? 'M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z' : 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'}"/></svg>`;
          if (this.currentTab === "mylist") this.renderMyListView();
          return;
        }
        if (e.target.closest(".btn-like-mini")) {
          e.stopPropagation();
          const btn = e.target.closest(".btn-like-mini");
          const status = StorageManager.toggleLike(movieId);
          btn.classList.toggle("active-action", status === 1);
          return;
        }
        TitleModal.open(movieId);
      });
    });
  },

  /* ==========================================================================
     Live Search
     ========================================================================== */
  initSearch() {
    const searchWrapper = document.getElementById("searchWrapper");
    const searchBtn = document.getElementById("searchToggleBtn");
    const searchInput = document.getElementById("searchInput");
    const clearBtn = document.getElementById("searchClearBtn");

    const billboard = document.getElementById("heroBillboard");
    const mainBrowse = document.getElementById("mainBrowseContent");
    const categoryView = document.getElementById("categoryViewSection");
    const searchSection = document.getElementById("searchResultsSection");

    searchBtn.addEventListener("click", () => {
      searchWrapper.classList.add("active");
      searchInput.focus();
    });

    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      searchWrapper.classList.toggle("has-text", q.length > 0);

      if (q.length > 0) {
        billboard.style.display = "none";
        mainBrowse.style.display = "none";
        categoryView.style.display = "none";
        searchSection.style.display = "block";

        const matches = NETFLIX_DATA.filter(m => {
          return m.title.toLowerCase().includes(q) ||
            m.description.toLowerCase().includes(q) ||
            m.genres.some(g => g.toLowerCase().includes(q)) ||
            (m.cast && m.cast.some(c => c.toLowerCase().includes(q)));
        });

        this.renderSearchResults(matches, q);
      } else {
        searchSection.style.display = "none";
        if (this.currentTab === "home") {
          billboard.style.display = "flex";
          mainBrowse.style.display = "block";
        } else {
          categoryView.style.display = "block";
        }
      }
    });

    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchWrapper.classList.remove("has-text");
      searchSection.style.display = "none";
      if (this.currentTab === "home") {
        billboard.style.display = "flex";
        mainBrowse.style.display = "block";
      } else {
        categoryView.style.display = "block";
      }
    });

    document.addEventListener("click", (e) => {
      if (!searchWrapper.contains(e.target) && searchInput.value.trim() === "") {
        searchWrapper.classList.remove("active");
      }
    });
  },

  renderSearchResults(matches, query) {
    const searchSection = document.getElementById("searchResultsSection");
    if (matches.length === 0) {
      searchSection.innerHTML = `
        <h1 class="section-header-title">Explore titles related to: "${query}"</h1>
        <div class="empty-state">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <h3>Your search for "${query}" did not have any matches</h3>
          <p>Suggestions: Try different keywords, search by genre or actor names.</p>
        </div>
      `;
    } else {
      searchSection.innerHTML = `
        <h1 class="section-header-title">Explore titles related to: "${query}" (${matches.length})</h1>
        <div class="results-grid">
          ${matches.map(m => this.renderMovieCardHtml(m, false)).join("")}
        </div>
      `;
      this.attachGridCardEvents(searchSection);
    }
  },

  /* ==========================================================================
     Profile Switcher
     ========================================================================== */
  initProfileSwitcher() {
    const trigger = document.getElementById("profileTrigger");
    const menu = document.getElementById("profileMenuDropdown");
    const avatar = document.getElementById("navProfileAvatar");

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      menu.classList.toggle("dropdown-open");
    });

    document.querySelectorAll(".profile-item").forEach(item => {
      item.addEventListener("click", () => {
        const profile = item.dataset.profile;
        if (!profile) return;
        this.activeProfile = profile;
        StorageManager.setProfile(profile);

        const img = item.querySelector(".profile-item-avatar");
        if (img) avatar.src = img.src;

        document.querySelectorAll(".profile-item").forEach(p => {
          p.classList.toggle("active-profile", p.dataset.profile === profile);
        });

        menu.classList.remove("dropdown-open");

        if (this.currentTab === "home") {
          this.renderCategoryRows();
        } else {
          this.switchTab(this.currentTab);
        }
      });
    });

    const kidsLink = document.getElementById("kidsNavLink");
    if (kidsLink) {
      kidsLink.addEventListener("click", () => {
        const target = this.activeProfile === "kids" ? "user" : "kids";
        const profileItem = document.querySelector(`.profile-item[data-profile="${target}"]`);
        if (profileItem) profileItem.click();
      });
    }
  },

  /* ==========================================================================
     Notifications
     ========================================================================== */
  initNotifications() {
    const trigger = document.getElementById("notifTrigger");
    const menu = document.getElementById("notifMenuDropdown");

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      menu.classList.toggle("dropdown-open");
    });

    document.querySelectorAll(".notif-item").forEach(item => {
      item.addEventListener("click", () => {
        const movieId = item.dataset.id;
        menu.classList.remove("dropdown-open");
        TitleModal.open(movieId);
      });
    });
  },

  /* ==========================================================================
     Keyboard Shortcuts Modal
     ========================================================================== */
  initShortcutsModal() {
    const backdrop = document.getElementById("shortcutsModalBackdrop");
    const closeBtn = document.getElementById("shortcutsCloseBtn");
    const openBtn = document.getElementById("footerHelpBtn");

    const toggle = (open) => {
      if (backdrop) backdrop.classList.toggle("active", open);
    };

    if (closeBtn) closeBtn.addEventListener("click", () => toggle(false));
    if (openBtn) openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      toggle(true);
    });
    if (backdrop) backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) toggle(false);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "?" && !document.getElementById("videoPlayerOverlay").classList.contains("active") && !document.getElementById("titleModalBackdrop").classList.contains("active")) {
        toggle(true);
      }
    });
  },

  bindGlobalEvents() {
    document.addEventListener("click", () => {
      document.querySelectorAll(".dropdown-menu").forEach(menu => {
        menu.classList.remove("dropdown-open");
      });
    });

    window.addEventListener("myListUpdated", () => {
      const list = StorageManager.getMyList();
      document.querySelectorAll(".movie-card").forEach(card => {
        const id = card.dataset.id;
        const btn = card.querySelector(".btn-list-mini");
        if (btn) {
          const isAdded = list.includes(id);
          btn.classList.toggle("active-action", isAdded);
          btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="${isAdded ? 'M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z' : 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'}"/></svg>`;
        }
      });
    });
  }
};
