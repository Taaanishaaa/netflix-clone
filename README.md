# 🍿 Netflix Clone

A modern, responsive, pixel-perfect **Netflix Web Application** built with pure HTML5, Vanilla CSS3, and JavaScript.

![Netflix Clone Preview](https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80)

---

## ✨ Features

- 🌟 **Cinematic Hero Billboard**: Dynamic rotating blockbusters with ambient trailer video preview, title typography, "N Series" & "#1 Today" badges, trailer sound toggle, and "Play" / "More Info" action triggers.
- ⏳ **Continue Watching Row**: Interactive progress bars with automatic progress saving in `localStorage`.
- 🍿 **Categorized Horizontal Carousels**:
  - *Trending Now*
  - *Top 10 Movies & TV Shows Today* (featuring oversized 1–10 ranking numbers)
  - *Only on Netflix* (tall poster format)
  - *Sci-Fi & Mind-Bending Worlds*
  - *High-Octane Action & Thrillers*
  - *Critically Acclaimed Dramas*
  - *Anime & Animation Masterpieces*
  - *Comedies & Feel-Good Picks*
- 🔍 **Netflix Hover Peek Effect**: Smooth card expansion on hover with instant preview actions (Play, Add to My List, Like/Dislike, and Expand Details).
- 🏷️ **Genre Filter Pills & Sorting**: Filter by *Action, Sci-Fi, Drama, Anime, Comedy, Kids, Thriller* and sort by *Release Year, Top Match %, A-Z*.
- 🔎 **Real-Time Live Search**: Expandable search input with real-time filtering across titles, genres, descriptions, and actors.
- 📋 **Personalized Watchlist ("My List")**: Add/remove movies with instant UI sync and `localStorage` persistence.
- 📺 **Interactive Title Details Modal**: Trailer video header, synopsis, match score (% match), 4K Ultra HD & Spatial Audio badges, interactive **Episodes List** with one-click direct playback, and **More Like This** recommendation grid.
- 🎥 **Custom Fullscreen Video Player**:
  - Web Audio synthesized "Ta-Dum" cinematic chime
  - Interactive scrub bar with hover timestamp tooltip
  - Play/Pause, 10s skip/rewind, volume slider
  - Subtitles & Audio tracks selector (*English 5.1, Spanish, French, English [CC]*)
  - Picture-in-Picture (PiP) support
  - Playback speed switcher (0.75x–2.0x)
  - Fullscreen mode toggle (`F` key)
  - Auto-hiding HUD controls on mouse inactivity
- 👤 **Multi-Profile Switcher & Kids Mode**: Switch between profiles (**Alex**, **Kids**, **Movie Buff**) with Kids Mode automatically filtering the library to family-friendly content.
- ⌨️ **Keyboard Shortcuts Help**: Press `?` anywhere to view keyboard shortcuts (*Space, F, M, Arrow Keys, Esc*).

---

## 🛠️ Tech Stack

- **HTML5**: Semantic document structure & accessible elements
- **CSS3**: Vanilla CSS with custom properties, Glassmorphism, animations & responsive media queries
- **JavaScript (ES6+)**: Modular architecture, LocalStorage API, Web Audio API, Fullscreen API, Picture-in-Picture API

---

## 🚀 Quick Start

1. Clone this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/netflix-clone.git
   ```
2. Open the project folder:
   ```bash
   cd netflix-clone
   ```
3. Open `index.html` directly in your browser or run a simple local web server:
   ```bash
   # Using Python
   python -m http.server 3000

   # Or using Node
   npx serve .
   ```
4. Visit `http://localhost:3000` in your web browser.

---

## 📄 License

This project is licensed under the MIT License - feel free to use it for personal or educational purposes.
