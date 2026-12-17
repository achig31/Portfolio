---
title: "Bhaasha Stack"
summary: "A memory-matching language game that helps native English speakers learn the script and pronunciation of the Hindi (Devanagari) alphabet."
role: "Programmer and game designer"
team: "PRSHR-Cooked"
tags: ["Unity", "C#", "Game Development", "Game Design", "Typography"]
links:
  - { label: "Itch", url: "https://nushh.itch.io/bhaasha-stack" }
cover: ./bhaasha-stack/cover.png
coverAlt: "Bhaasha Stack title lettering in 3D truck-art style over faded Devanagari letters"
featureImage: ./bhaasha-stack/title.png
featureImageAlt: "Bhaasha Stack title screen: 3D truck-art lettering over faded Devanagari letters, framed in pink and yellow"
order: 4
---
## Project overview

**Purpose:** The game is designed to help native English speakers learn the script and pronunciations of the Hindi (Devanagari) alphabet.

**Mechanism:** We designed the game to mirror the popular game *Concentration*, providing pairs of cards with similar identities to match letters between Hindi and English scripts to create connections.

## Gameplay and mechanics

- **Objective:** To win, players must match all cards.
- **Process:** Players click on 12 face-down cards, two at a time.
- **Match:** A match occurs if flipped cards are letters from different scripts (English and Devanagari) but have the same identity, also indicated by matching colors.
- **Mismatch:** Mismatches are letters of the same script, or of different scripts but different identities.

<figure class="medium">

![Tutorial screen "3 The possibilities": two Devanagari and English cards that are not a match, two that are, and a Learn as you go card](./bhaasha-stack/match.png)

<figcaption>Match or mismatch</figcaption>
</figure>

- **Learning:** We implemented a system that teaches pronunciation with a visual depiction of sound.

<figure class="medium">

![Three close-up photos of lips forming sounds, captioned "Pronounce with visual depiction of sound!"](./bhaasha-stack/learning.png)

<figcaption>Pronunciation shown visually</figcaption>
</figure>

- **Archive:** A page where the user can review cards they have matched in completed levels, to familiarize themselves with the Devanagari characters they have encountered.

## Development

The game's development went through many phases.

- The game was first prototyped with hand-drawn physical paper cards and a live demonstration.

<figure class="medium">

![Collage of process photos: players flipping paper cards on a table and hand-drawn letter cards](./bhaasha-stack/paper-prototype.png)

<figcaption>Paper prototype and process photos</figcaption>
</figure>

- The title art went through many vector-form markups before reaching the final "Bhaasha Stack" lettering.
- The letters of the Devanagari script went through many iterations and sketches and were vectorized once we reached a satisfactory design.
- UT's Hindi website played a key role in shaping how we explained pronunciations for non-Hindi speakers, which was our primary roadblock during development.
- The fonts used were Anek Latin (for English characters) and Anek Devanagari (for Hindi characters), with 40 weight variations of each.
- The UI design was first drawn on paper to prototype design ideas.

<figure class="small">

![Pencil wireframe of the game screen: level, time and progress bar, a gameplay card grid, a side menu panel, a pop-up description menu and a matched card section](./bhaasha-stack/ui-sketch.png)

<figcaption>Paper UI sketch</figcaption>
</figure>


## Reflection

We moved from concept to final prototype through feedback and cultural exploration. Feedback was one of the most vital factors in our development: it gave us direction on what worked and what needed refinement.

We drew inspiration from the elements of culture that resonated most with us personally, and that led our visual and thematic choices. The "truck art" aesthetic became a central visual anchor for our design, helping to create something fresh and educational.
