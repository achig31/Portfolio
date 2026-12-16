---
title: "Chef Bananas"
summary: "A rhythm arcade game on a custom-built arcade cabinet: chase the Gorilla Mafia through an auto-scrolling world and hit the colored button as each banana lands on the beat."
year: "2026"
role: "Programmer, project manager and game designer"
tags: ["Unity", "C#", "Game Development", "Arcade"]
cover: ./chef-bananas/cover.png
coverAlt: "Chef Bananas logo over a bunch of bananas on a yellow checkered background"
featureImage: ./chef-bananas/feature.png
featureImageAlt: "A monkey chef with a spatula and a gorilla in a cap and sunglasses carrying a sack, beside the Chef Bananas logo"
featured: true
order: 1
links:
  - { label: "Play on itch.io", url: "https://team-monkey-buisness.itch.io/chef-bananas" }
  - { label: "Gameplay video", url: "https://www.youtube.com/watch?v=Qm_5dAQKPZo" }
  - { label: "Technical write-up", url: "https://github.com/achig31/ChefBananas-Portfolio" }
---
## Overview

The Gorilla Mafia wanted your money. You said no, so he stole your gourmet bananas. As Chef Bananas, you chase him through an auto-side-scrolling world while he throws bananas back to the beat. Hit the matching red, blue, green or yellow button as each one lands: a perfect hit scores highest, while early, late or wrong hits cost points.

The game was built for a physical arcade cabinet by a five-person team. I was the programmer, project manager and game designer; teammates handled art, sound design and fabrication of the cabinet.

## What I built

**MIDI-driven note charts.** Getting bananas to land precisely on the beat took four tries: hand-typed note times, notes generated from the BPM, and a JSON chart were all too slow or error-prone to edit. The final system reads a MIDI track the sound designer authors alongside the music, converts each note to seconds (tempo changes included) and stores the result in a chart asset that rebuilds with one Inspector button. This let the sound designer and me work in parallel, and it's the part I'm proudest of.

**Beat sync.** A Conductor uses Unity's audio clock as the single source of time. Each banana is thrown a fixed travel time before its note and follows an arc driven by song time, not frame time, so lag never pulls it off the beat.

**Scoring.** Results are ranked as banana ripeness: Golden, Ripe, Unripe (mostly early) or Rotten (mostly late), with tunable thresholds.

**Arcade integration.** Cabinet buttons map to the four lanes, every menu is button-driven with no mouse, the cursor is hidden, and a quit button hands control back to the arcade launcher.

**Game flow and polish.** Cutscenes, scene transitions, game over and score screens; parallax scrolling background; art, animation and sound hook-up in Unity. I also designed the title screen, the score screen and the cutscene dialogue.

## Leading the team

As project manager I kept art, audio, code and the cabinet build moving toward one shippable game, and set up workflows like the MIDI pipeline so each discipline could iterate without waiting on the others.
