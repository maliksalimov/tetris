# Tetris

> A modern, browser-based implementation of the classic Tetris game — built with vanilla JavaScript, HTML5 Canvas, and a lightweight Node.js static server.

![Language](https://img.shields.io/badge/language-JavaScript-yellow?style=flat-square)
![Runtime](https://img.shields.io/badge/runtime-Node.js-green?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
- [Controls](#controls)
- [Project Structure](#project-structure)
- [Credits](#credits)
- [License](#license)

---

## Overview

This project is a fully client-side Tetris clone that runs in any modern web browser. All game logic is handled by a single JavaScript file rendered on an HTML5 Canvas element. A minimal Node.js HTTP server is included purely for local static file serving — no frameworks, no build tools, no dependencies.

---

## Features

- 🎮 **Classic Tetris mechanics** — all seven Tetrimino shapes, wall kicks, and level progression
- 🔊 **Spatial audio** — distinct sound effects for movement, rotation, hard drop, line clear, and game over
- 🎵 **Background music** — the iconic Korobeiniki theme, looped seamlessly
- 🗂️ **Hold & Next piece panels** — full queue visibility for strategic play
- 📊 **Live stats** — real-time Score, Level, and Lines tracking
- ⏸️ **Game controls** — pause, restart, and quit at any time
- 📱 **On-screen buttons** — touch-friendly UI controls alongside keyboard shortcuts
- 🏗️ **Zero dependencies** — pure HTML, CSS, and JavaScript; Node.js only used for serving files

---

## Getting Started

### Prerequisites

| Requirement | Version |
|-------------|---------|
| [Node.js](https://nodejs.org/) | v14.0.0 or higher |

No `npm install` is required. The server uses only Node.js built-in modules (`http`, `fs`, `path`).

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd tetris
   ```

2. **Start the local server**
   ```bash
   node html_server.js
   ```

3. **Open in your browser**

   Navigate to [http://localhost:8080](http://localhost:8080)

---

## Usage

Once the server is running:

- The game loads immediately at `http://localhost:8080`.
- All game logic executes entirely in the browser — the server only fulfills file requests.
- To stop the server, press `Ctrl + C` in your terminal.

---

## Controls

| Action         | Keyboard Shortcut   | On-Screen Button |
|----------------|---------------------|------------------|
| Move Left      | `←` Arrow           | Left (←)         |
| Move Right     | `→` Arrow           | Right (→)        |
| Rotate         | `↑` Arrow           | Rotate (↑)       |
| Soft Drop      | `↓` Arrow           | Down (↓)         |
| Hard Drop      | `Space`             | Drop (Space)     |
| Hold Piece     | `C`                 | Hold (C)         |
| Pause / Quit   | `Q`                 | —                |

---

## Project Structure

```
tetris/
├── index.html          # Application entry point and game layout
├── my_tetris.js        # Core game engine (Canvas rendering, logic, audio)
├── styles.css          # UI styling and layout
├── html_server.js      # Minimal Node.js static file server (port 8080)
├── audio/              # Game sound assets
│   ├── korobeiniki.mp3 # Background music
│   ├── move.mp3        # Piece movement sound
│   ├── rotate.mp3      # Piece rotation sound
│   ├── drop.mp3        # Hard drop sound
│   ├── clear.mp3       # Line clear sound
│   └── gameover.mp3    # Game over sound
└── README.md           # Project documentation
```

---

## Credits

| Role | Details |
|------|---------|
| **Author** | Malik Salimov |
| **Original Game Design** | Alexey Pajitnov (1985) |
| **Tetris Logo Design** | Roger Dean |
| **Institution** | [Qwasar SV — Software Engineering School](https://qwasar.io) |

> Tetris © 1985–2026 Tetris Holding. Tetris logos, Tetris theme song, and Tetriminos are trademarks of Tetris Holding. The Tetris trade dress is owned by Tetris Holding. Licensed to The Tetris Company. All Rights Reserved.

---

## License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for full details.