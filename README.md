# Welcome to My Tetris

---

## Task

The problem is to recreate the classic Tetris game logic from scratch. The primary challenge lies in managing a real-time game loop where multiple events happen simultaneously: pieces falling at a constant rate, user inputs for rotation and movement, and the detection of completed horizontal lines.

Key technical hurdles include:

* **Collision Detection:** Ensuring pieces stop when they hit the floor or other blocks.
* **Rotation Logic:** Calculating the new coordinates of a shape without it clipping through walls.
* **State Management:** Keeping track of the 20x10 grid and updating it every millisecond.

## Description

I solved this by breaking the game down into a modular architecture:

* **The Matrix:** I represented the game board as a 2-D array. Each cell stores a value representing either an empty space or a specific block color.
* **The Game Loop:** I implemented a loop that handles timing. It calculates the "delta time" to ensure the game runs at the same speed regardless of the computer's processor power.
* **Movement Validation:** Before any move (left, right, or rotate) is finalized, the program "shadow-tests" the move. If the new position overlaps with an existing block or a boundary, the move is rejected.
* **Line Clearing:** After a piece lands, the program scans the array. If a row is entirely filled with non-zero values, that row is deleted, and all rows above it are shifted down.

## Installation

To compile the project, ensure you have `gcc` and `make` installed. Run the following command in your terminal:

```bash
make

```

To clean up object files after compilation:

```bash
make clean

```

## Usage

Run the executable from your terminal:

```bash
./my_tetris

```

**Controls:**

* **Left/Right Arrows:** Move the piece horizontally.
* **Up Arrow:** Rotate the piece 90 degrees.
* **Down Arrow:** Soft drop (increase falling speed).
* **Spacebar:** Hard drop (instantly place the piece).
* **Q:** Quit the game.

### The Core Team

**Malik** — Software Engineering Student

<span><i>Made at <a href='[https://qwasar.io](https://qwasar.io)'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='[https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png](https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png)' width='20px' /></span>