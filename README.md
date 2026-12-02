# ♞ Joust — Turn-Based Strategy Game

A browser-based strategy game developed with **JavaScript ES Modules, HTML5 and CSS3**, featuring chess-knight movement mechanics and a progressive board restriction system.

🔗 **Live Demo:** https://joust1.netlify.app/

## 📌 Overview

Joust is a two-player, turn-based strategy game played on an 8×8 board.

Each player controls a knight and must navigate the board using the traditional L-shaped movement pattern of the chess knight.

However, Joust introduces an additional strategic mechanic: **every cell a player leaves becomes permanently blocked for the remainder of the match.**

This mechanic progressively reduces the available movement space, making positioning, anticipation and resource management essential to winning.

The objective is to leave the opponent without any valid moves.

## ✨ Features

- **Two-player gameplay:** Alternating turns between white and black knights.
- **8×8 game board:** A fixed-size board initialized at the beginning of each match.
- **Randomized starting positions:** Both knights are placed in randomly selected, unoccupied cells.
- **Chess-inspired movement:** Valid moves follow the traditional knight movement pattern.
- **Permanent blocked cells:** Previously occupied cells become unavailable after a move.
- **Move validation:** Invalid movements are rejected by the game engine.
- **Legal move highlighting:** Available destinations are visually highlighted.
- **Movement animation:** Knight movements are animated through the Web Animations API.
- **Turn management:** The interface indicates which player is currently active.
- **Automatic victory detection:** The game evaluates whether either player has remaining legal moves.
- **Draw detection:** A draw is declared when neither player has a valid move.

## 🎮 Rules and Gameplay

### 1. Board Initialization

The game initializes an 8×8 matrix containing:

- Empty cells.
- The first player's knight.
- The second player's knight.

The knights are positioned randomly, ensuring that they do not occupy the same cell.

### 2. Knight Movement

Players move according to the traditional chess knight pattern:

- Two cells horizontally and one vertically.
- Two cells vertically and one horizontally.

The destination must be inside the board and cannot contain another piece or a previously blocked cell.

### 3. Permanent Cell Blocking

After a valid move:

1. The knight moves to its destination.
2. Its previous cell becomes permanently blocked.
3. The turn changes to the opponent.
4. The game checks the remaining legal moves.

This mechanic makes every movement strategically significant because the available board space decreases throughout the match.

### 4. Victory Conditions

The game evaluates the available movements of both players after each valid move.

| Condition | Result |
|---|---|
| Player 1 has no legal moves | Player 2 wins |
| Player 2 has no legal moves | Player 1 wins |
| Neither player has legal moves | Draw |
| At least one player can still move | Match continues |

## 🧠 Technical Architecture

One of the project's main technical aspects is the separation of game rules from the presentation layer.

The implementation uses JavaScript ES Modules to organize responsibilities into specialized modules.

### Module Responsibilities

| Module | Responsibility |
|---|---|
| `joust.js` | Core game engine, movement validation, turn management and victory detection |
| `GUI.js` | Interface initialization, board rendering, event handling and animations |
| `celula.js` | Coordinate representation and cell comparison |
| `jogadores.js` | Player identifiers |
| `statusCelula.js` | Board cell states |
| `vencedor.js` | Match outcome definitions |

### Game Engine

The `Joust` class encapsulates the main game logic.

Its responsibilities include:

- Initializing the board matrix.
- Tracking the active player.
- Generating possible knight movements.
- Validating movement requests.
- Updating the board after valid moves.
- Evaluating victory and draw conditions.

The interface communicates with the game engine through methods such as:

```javascript
getBoard()
getTurn()
getWinner()
possibleMoves()
move()
```

This organization keeps the core rules independent from the visual representation of the board.

## 🛠️ Technology Stack

| Technology | Application |
|---|---|
| JavaScript ES6+ | Game logic and modular architecture |
| ES Modules | Separation of responsibilities and code organization |
| HTML5 | Board structure and interface elements |
| CSS3 | Board styling, visual states and animations |
| DOM API | Dynamic rendering and event handling |
| Web Animations API | Animated knight movement |

## 📂 Project Structure

```text
Joust/
├── images/
│   ├── cavalo_branco1.png
│   └── cavalo_preto2.png
├── GUI.js
├── celula.js
├── jogadores.js
├── index.html
├── joust.js
├── statusCelula.js
├── style.css
└── vencedor.js
```

## 🚀 Getting Started

### Prerequisites

- A modern browser with ES Modules support.
- Git (optional).
- A local development server.

### Installation

Clone the repository:

```bash
git clone https://github.com/GlaucoPrime/Joust.git
```

Navigate to the project directory:

```bash
cd Joust
```

Start a local server using Visual Studio Code Live Server or another static development server.

Open the application through the local server URL.

> **Note:** Because the project uses JavaScript ES Modules, opening the HTML file directly through `file://` may prevent modules from loading correctly. Use a local HTTP server.

## 🔍 Technical Highlights

The project explores several important programming concepts:

- Object-oriented programming with JavaScript classes.
- Modular architecture using ES Modules.
- Two-dimensional arrays and matrix manipulation.
- Coordinate-based movement algorithms.
- Validation of game rules and state transitions.
- Event-driven programming.
- Dynamic DOM manipulation.
- Separation between game logic and interface.
- Automatic evaluation of terminal game states.

## 🔮 Potential Improvements

Possible future enhancements include:

- Automated unit tests for movement validation and victory conditions.
- Improved accessibility and keyboard navigation.
- A restart and match history system.
- More advanced animations and visual feedback.
- Difficulty modes with an AI opponent.
- Configurable board dimensions.
- Improved handling of initial positions with no available moves.

## 👨‍💻 Author

**Glauco Vinícius Barbosa Telino**

Systems Analysis and Development student at IFPE, interested in software engineering, algorithms and interactive applications.

- GitHub: https://github.com/GlaucoPrime
- LinkedIn: https://linkedin.com/in/glauco-telino

---

*Joust was developed as a practical exploration of algorithmic thinking, modular JavaScript architecture and turn-based game mechanics.*
