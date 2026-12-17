---
title: "Chef Bananas"
summary: "A rhythm arcade game on a custom-built arcade cabinet: chase the Gorilla Mafia through an auto-scrolling world and hit the colored button as each banana lands on the beat."
year: "2026"
role: "Programmer, project manager and game designer"
team: "Monkey Business"
tags: ["Unity", "C#", "Game Development", "Game Design", "Arcade"]
cover: ./chef-bananas/cover.png
coverAlt: "Chef Bananas logo over a bunch of bananas on a yellow checkered background"
featureImage: ./chef-bananas/feature.png
featureImageAlt: "A monkey chef with a spatula and a gorilla in a cap and sunglasses carrying a sack, beside the Chef Bananas logo"
featured: true
order: 1
links:
  - { label: "Full technical write-up", url: "https://github.com/achig31/ChefBananas-Portfolio" }
  - { label: "Gameplay video", url: "https://www.youtube.com/watch?v=Qm_5dAQKPZo" }
  - { label: "Itch", url: "https://team-monkey-buisness.itch.io/chef-bananas" }
---
## Overview

The Gorilla Mafia wanted your money. You said no, so he stole your gourmet bananas. As Chef Bananas, you chase him through an auto-side-scrolling world while he throws bananas back to the beat. Hit the matching red, blue, green or yellow button as each one lands: a perfect hit scores highest, while early, late or wrong hits cost points.

<figure>

![Gameplay: Chef Bananas runs through a jungle past a building while bananas fly in and a PERFECT hit appears above the four colored lane buttons](./chef-bananas/gif-2.gif)

<figcaption>Gameplay</figcaption>
</figure>

## What I built

**MIDI-driven note charts:** Getting bananas to land precisely on the beat took four tries: hand-typed note times, notes generated from the BPM, and a JSON chart were all too slow or error-prone to edit. The final system reads a MIDI track the sound designer authors alongside the music, converts each note to seconds (tempo changes included) and stores the result in a chart asset that rebuilds with one Inspector button. This let the sound designer and me work in parallel, and it's the part I'm proudest of.

**Arcade integration:** Cabinet buttons map to the four lanes, every menu is button-driven with no mouse, the cursor is hidden, and a quit button hands control back to the arcade launcher.

**Game flow and polish:** Cutscenes, scene transitions, game over and score screens; parallax scrolling background; art, animation and sound hook-up in Unity. I also designed the title screen, the score screen and the cutscene dialogue.

<figure class="medium">

![Opening cutscene: the gorilla in a cap points at Chef Bananas outside the restaurant, then shouts that he is stealing the bananas](./chef-bananas/gif-1.gif)

<figcaption>Opening cutscene</figcaption>
</figure>

## How the timing works

**One clock:** Frame time can drift away from the audio, so the Conductor schedules the song on Unity's audio clock (`dspTime`), and every system reads the song's position from it.

```csharp
songStartDspTime = AudioSettings.dspTime + startDelay;
musicSource.PlayScheduled(songStartDspTime);
SongTime = (float)(smoothDsp - songStartDspTime);
```

**MIDI ticks to seconds:** MIDI stores notes in ticks, small fractions of a beat. The reader collects every note-on event in the sound designer's track and converts each tick to seconds through the tempo map, so tempo changes stay exact.

**Throw early, land on the beat:** Each banana takes a fixed `travelTime` to fly from the gorilla's hand to the hit point, so the spawner throws it that many seconds before its note. In flight, its position comes from its progress `p` (0 when thrown, 1 at the hit point): a straight line plus an arc of `4p(1 − p)`, which is zero at both ends and peaks halfway. Because `p` is computed from song time, a dropped frame can't push a banana off the beat.

```csharp
float p = 1f - (HitTime - conductor.SongTime) / travelTime;
Vector3 pos = Vector3.LerpUnclamped(startPos, hitPos, p);
pos.y += arcHeight * 4f * p * (1f - p);   // arc that peaks halfway
```

## Designing the score rankings

Instead of a letter grade, each song ends with a banana "ripeness" rank, which keeps the result in the game's theme. The rank weighs how many bananas were hit, how many of those were Perfect, and whether mistakes leaned early or late.

| Condition | Rank |
|---|---|
| Hit rate ≥ 90% and ≥ 50% Perfect | Golden Banana |
| Hit rate ≥ 85% | Ripe Banana |
| Hit rate < 85%, more early than late | Unripe Banana |
| Hit rate < 85%, more late than early | Rotten Banana |

The two lower ranks follow the theme and still give useful feedback: hitting too early "picks the banana too soon" (Unripe), hitting too late "leaves it too long" (Rotten). Golden needs both a high hit rate and plenty of Perfects, so it rewards precision rather than just pressing on time. All thresholds are exposed in the Unity Inspector, so the ranks could be rebalanced after playtesting without touching code.

<figure class="medium">

![Score screen on a yellow checkered background: 6450, Golden Banana, "You caught the gorilla! Every last banana is back home", with Restart and Quit buttons](./chef-bananas/gif-3.gif)

<figcaption>Score screen</figcaption>
</figure>

## Leading the team

Work was organized on a kanban-style Notion board and planned in sprints. Every task listed who it was assigned to and who needed to review it, so progress was visible to everyone and nothing was marked done without a second pair of eyes.

Alongside the board, I kept an eye on the overall process so art, audio, code and the cabinet build stayed on the same page and moved toward one shippable game. Workflows like the MIDI pipeline helped with that, letting each discipline iterate without waiting on the others.

## Showcase

Showcased at Audio Pixel Collider 2026.

<div class="gallery cols-5">
<figure>

![The Chef Bananas title screen on the arcade cabinet in a dark room](./chef-bananas/shot-1.png)

</figure>
<figure>

![A player at the cabinet during the opening cutscene](./chef-bananas/shot-2.png)

</figure>
<figure>

![A player's hands on the cabinet buttons during gameplay](./chef-bananas/shot-3.png)

</figure>
<figure>

![A player concentrating at the cabinet while others watch](./chef-bananas/shot-4.png)

</figure>
<figure>

![Close-up of a player pressing the cabinet buttons as an EARLY hit shows on screen](./chef-bananas/shot-5.png)

</figure>
</div>
