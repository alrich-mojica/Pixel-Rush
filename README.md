# Pixel Rush

A 2D pixel-art endless runner for the browser. Jump over incoming energy blasts, stay grounded under the high ones, grab coins, and survive as long as you can.

Built with **HTML, CSS, and vanilla JavaScript**. No build tools, libraries, or frameworks required.

---

## Overview

Pixel Rush is a single-screen runner. Your character runs across a scrolling pixel-art landscape while energy blasts fly in from the side, some low and some high. Jump at the right moment, or hold your ground. One hit ends the run.

## Features

- 🏃 **One-button gameplay**: tap, click, or press a key to jump.
- ⚡ **Low and high blasts**: jump over the low ones and run under the high ones.
- 🪙 **Collectible coins**: coins appear at two heights and are counted separately from your score.
- 🌄 **Scrolling background**: a looping pixel-art landscape.
- 🔊 **Music and sound effects**: background music plus jump, coin, and game over sounds, each group with its own on/off switch.
- ⏸️ **Pause menu**: opening the menu freezes the game until you press **Back**.
- 🖥️ **Scales to the window**: the game keeps its 2:1 shape on different screen sizes.

## Tech Stack

- **HTML5** for the page structure and audio
- **CSS3** for layout, sprites, and the pixel font
- **Vanilla JavaScript** for movement, jumping, collision, and scoring

## Project Structure

```
Pixel-Rush/
├── game.html                 # entry point
├── game.css                  # layout, sprites, font, menu
├── game.js                   # all game logic
├── player.gif                # running character
├── Background.gif            # energy blast (obstacle)
├── coin.gif                  # coin
├── bg2.jpg                   # scrolling background
├── bg.jpg, bg3.jpg           # alternate backgrounds (not currently used)
├── menu.png, menu1.png       # menu button art (menu1.png not currently used)
├── board.png                 # pause menu panel
├── sound.png, sound1.png     # sound on/off icons
├── SummerPixel22Regular-jE0W7.ttf   # pixel font
└── *.mp3                     # music and sound effects
```

## How It Works

1. Tapping the start screen begins the main loop, **`Dd()`**, which runs every 50 ms.
2. Each tick, `Dd()` adds 1 to the score and moves the background, blasts, and coin.
3. A blast or coin that leaves the screen is recycled to the other side at a random height.
4. **`Cc()`** raises the player during a jump, and **`Ss()`** brings the player back down.
5. **`check()`**, **`check1()`**, and **`check2()`** compare the player's bounding box with each of the three blasts. Any overlap ends the game.
6. Touching a coin adds 1 to the coin count and plays a sound.
7. **`fitScreen()`** resizes the game whenever the window changes.

## Getting Started

### Prerequisites

- Any modern browser

### Run

Keep all the files in the same folder, then open `game.html` in your browser. No server or installation is needed.

## Controls

| Action | Mouse / touch | Keyboard |
| --- | --- | --- |
| Start | Tap anywhere | `Space` or `↑` |
| Jump | Tap the lower half of the game | `Space` or `↑` |
| Retry | Tap the game area | `Space` or `↑` |
| Pause / settings | Menu button (top right) | none |

## About This Project

This project was built in 2023 as a personal project during my 1st year.

Development Note: This project was developed entirely on a mobile phone, implemented independently and without AI-assisted code generation.

## Credits

- Music: *Kaikai Kitan* (Jujutsu Kaisen), lofi hip hop version, [artist / source]
- Sound effects: [sources]
- Sprites, backgrounds, and font: [sources]

## License

No license specified.
