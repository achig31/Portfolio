---
title: "Riddle Me This"
summary: "A lighthearted 2D pixel top-down RPG: a knight enters a strange town, fights slime monsters, escapes an illusionary maze and solves riddles to save it."
tags: ["Unity", "C#", "Game Development"]
links: []
cover: ./riddle-me-this/cover.jpg
coverAlt: "Pixel-art town: a knight on a dirt path with slime monsters nearby"
order: 7
design: { mainImage: false }   # no main image at the top of the page
---
<figure class="medium">
<video src="../../media/riddle-me-this/gameplay.mp4" poster="../../media/riddle-me-this/gameplay.jpg" controls muted playsinline preload="metadata" aria-label="Riddle Me This gameplay"></video>
<figcaption>Gameplay</figcaption>
</figure>

<div class="gallery cols-3">
<figure>

![The knight in town as a dialogue box reads: Prophecy says, a hero will enter and say the magic words](./riddle-me-this/dialogue.jpg)

<figcaption>Dialogue</figcaption>
</figure>
<figure>

![The knight on a town path with slime monsters nearby](./riddle-me-this/town.jpg)

<figcaption>Combat</figcaption>
</figure>
<figure>

![A riddle panel with the clue "sTand not afrAid In Limbo" and a text field to enter the answer](./riddle-me-this/riddle.jpg)

<figcaption>Riddles</figcaption>
</figure>
</div>

## Systems created

**Player movement:** The player moves using input-based directional controls, with velocity applied through a Rigidbody for physics-based movement. Movement is constrained within set boundaries, and the character flips direction when moving left or right. The script also handles interactions with nearby objects and supports restoring player position, camera state, and health from a specific spawn point.

**Camera movement:** The camera tracks the player smoothly using a dead zone: it only moves when the player goes beyond a set offset, to avoid jittery motion. Its movement is also constrained within defined boundaries that mark the end of the map.

**Dialog system:** The dialog system uses Scriptable Objects to store reusable dialogue data. One main controller manages the flow by queuing lines and displaying them through the UI, along with continuing and ending the interaction.

**Puzzle system:** The puzzle system also uses Scriptable Objects to store riddle data (question, answer, and revealed text), which makes it easy to create and reuse different puzzles without changing any code. A controller and UI manager handle displaying the puzzle, taking player input, and checking answers. After building the dialogue system, I found that this structure is very flexible and scalable, allowing new puzzles to be added quickly while keeping logic and data cleanly separated.

**Scene transitions:** The scene transition system triggers when the player enters a collider, loading a new scene asynchronously. It stores the player's spawn position for the next level, so it looks like the player is walking along one long path. It also stores the player's health so that it does not reset when entering a new scene, ensuring continuity.

**User interface:** The UI mainly includes the player's health bar, the dialog system and the puzzle system, which includes a panel and an input field so the player can type in their answers.

**Juice:** Additional features were added to enhance gameplay:

- **Particle systems** on puzzle props, for aesthetics and as affordance design so the player knows to interact with them.
- **Time stop:** the game freezes for a brief moment when the player attacks an enemy, which gives hits a big sense of impact.
- **Sprite flash:** during combat, the enemy turns white for a second on impact, indicating a hit.

## Asset credits

Sprites:

- "Tiny Swords" by Pixel Frog — [itch.io](https://pixelfrog-assets.itch.io/tiny-swords)
- "Pixel Art Top Down – Basic" by Cainos — [itch.io](https://cainos.itch.io/pixel-art-top-down-basic)
- "Just Pixel Slimes" by CheckpointCafe.Dev — [itch.io](https://checkpointcafe.itch.io/justpixelslimes)
- "PIPOYA FREE RPG World Tileset" by Pipoya — [itch.io](https://pipoya.itch.io/pipoya-free-rpg-world-tileset-32x32-40x40-48x48)

Background music: "Village Consort" by Kevin MacLeod ([incompetech.com](http://incompetech.com/)).
