---
title: "Star Stepper"
summary: "A motion-based rehabilitation game for stroke gait recovery: players walk and lift their legs in real space to gather stars and rebuild constellations, tracked by markerless motion capture."
role: "UI/UX design and game flow; UI programming and level progression"
team: "Journey"
tags: ["Unity", "C#", "Captury", "Game Development", "Game Design", "UI/UX Design"]
links:
  - { label: "Project trailer", url: "https://youtu.be/4IgBYnKe_J8" }
cover: ./star-stepper/cover.png
coverAlt: "Star Stepper title screen: the logo and a star-shaped Start button over a pink and purple planet ring"
featureImage: ./star-stepper/hero.png
featureImageAlt: "Star Stepper title screen: the logo, a star-shaped Start button and How to Play over a pastel space scene"
featured: true
order: 2
---
## Project overview


Star Stepper is an interactive rehabilitation experience designed to promote stroke gait recovery through engaging and relaxing gameplay.

- **Objective:** Blend gentle exploration, guided exercise, and visual feedback to motivate consistent physical therapy.
- **Concept:** By utilizing real-world movements, players rebuild shattered constellations, subsequently rebuilding their own physical strength, coordination, and confidence.
- **Target audience:** Stroke patients in their sixties and seventies.
- **Technology:** The platform utilizes a PC integrated with a Captury motion-capture system within a laboratory setting. This allows the application to accurately record physical movement data using sensors and transmit progress directly to a therapy clinician.

I led UI/UX design and game flow, programmed the interactive UI behaviors, and developed the structured level progression.

## Core mechanics and features

**Gameplay:** A spatial puzzle where the player controls a glowing comet, navigating through celestial environments.

**Core gameplay loop:** The user explores the space, collects scattered stars, and places them on matching color orbs to form animal-based constellations across six levels.

The user experience is tied to three specific physical gait exercises tracked by the motion sensors:

- **Gait walk:** Player moves in the real world, causing the in-game comet to move in the corresponding direction.
- **Leg lift:** To change the direction or rotate the comet, the player must lift their leg outwards and away from their body.
- **Foot lift:** To grab an isolated star or to place a grabbed star, the player must lift their foot and knee upward toward their body.

<div class="gallery cols-3 light medium">
<figure>

![Outline figure standing, illustrating the gait walk](./star-stepper/gait-walk.png)

<figcaption>Gait walk</figcaption>
</figure>
<figure>

![Outline figure lifting one leg out to the side](./star-stepper/leg-lift.png)

<figcaption>Leg lift</figcaption>
</figure>
<figure>

![Outline figure lifting a foot and knee](./star-stepper/foot-lift.png)

<figcaption>Foot lift</figcaption>
</figure>
</div>

When two stars are placed in proximity, a constellation laser connects them, providing instant positive reinforcement. Once all stars are placed, the full constellation illuminates to reveal an animal figure.

The user experience flow was carefully structured to ensure clarity and avoid overwhelming the patients.

<figure class="medium">

![Flowchart of the game: opening screen, tutorial, start game, level select, gameplay with star counter, level finished screen and exit](./star-stepper/ux-flow.svg)

<figcaption>User experience flow</figcaption>
</figure>


## Development and iteration

The pre-production phase began with extensive ideation to determine the visual and thematic identity of the game. We prioritized a space-themed environment inspired by minimal, aesthetically soothing games like Monument Valley.

The team's artists then iterated on the two characters: the player, a glowing comet inspired by Super Mario Galaxy's Lumas and Japanese star candies (Konpeito), and a guide who anchors the player.

## Technical implementation

The project was developed in Unity, utilizing Blender and ZBrush for 3D modeling, and the Captury movement system for motion tracking. The technical architecture is built as two major classes:

- **Custom player controller:** This system translates physical foot heights read by the Captury sensors into digital tank controls. Small foot raises propel the player forward, while high foot raises dictate rotation. The interact key is state-dependent, executing three actions (pick up, drop, and place) based on the player's proximity to specific colliders.
- **Star script, destination, and manager:** To streamline level design, a paired object system was created consisting of a Star object and a Destination point. The Star Manager dynamically generates constellation lines: it evaluates designer-inputted relationships between stars and instantiates a LineRenderer object between their positions.

Custom Shader Graphs in Unity were used to craft the ethereal, glowing aesthetics of both the player character's particle trail and the slow-moving lasers that connect the constellation points.

## UI/UX and art direction

We built an isometric, flat-shaded aesthetic featuring minimal lighting, complex cell shading, and a low-contrast pastel color palette. This approach ensured the visuals are serene and easily digestible for an older demographic, avoiding the harshness of high-contrast or hyper-realistic graphics.

<div class="gallery cols-3">
<figure>

![Pastel planet with pink and orange rings](./star-stepper/art-1.png)

</figure>
<figure>

![Pastel planet with glowing yellow rings](./star-stepper/art-2.png)

</figure>
<figure>

![Close-up of a planet ring sweeping across a dark purple sky](./star-stepper/art-3.png)

</figure>
</div>

The user interface was purposefully designed to be non-intrusive. During gameplay, UI elements are restricted solely to a subtle star counter and an exit button.

<figure class="small">

![Gameplay screen with a constellation in progress and a small star counter reading 0/7 in the corner](./star-stepper/ui-hud.png)

<figcaption>In-game UI: the star counter</figcaption>
</figure>

To maintain thematic consistency, UI shapes mirror the geometric design of the comet character.

<figure>

![The character model, the Star Stepper logo and level select buttons, all built from the same star shape](./star-stepper/ui-shapes.png)

<figcaption>UI shapes echo the comet</figcaption>
</figure>


The font Rajdhani was selected for its clean, geometric strokes and rounded terminals, which provide a gentle, sci-fi undertone. We built the UI to incorporate hover-responsive button designs: when a player hovers over a selection, the button subtly enlarges, providing clear visual feedback.

<figure class="small">

![Rajdhani type specimen in Light, Regular, Medium, Semibold and Bold](./star-stepper/ui-font.png)

<figcaption>Rajdhani</figcaption>
</figure>

<div class="gallery cols-2 small">
<figure>

![Star-shaped Start button at rest](./star-stepper/ui-button.png)

<figcaption>Button at rest</figcaption>
</figure>
<figure>

![Star-shaped Start button enlarged with the cursor over it](./star-stepper/ui-button-hover.png)

<figcaption>On hover</figcaption>
</figure>
</div>

## Challenges and solutions

- **Dynamic line rendering rotation:** Initially, we attempted to use Sprite Renderers to generate the lines between stars. Manipulating the rotation and scale of 2D sprites proved unreliable, so we pivoted entirely to Unity's LineRenderer component, which accurately and consistently drew connections between points regardless of their orientation.
- **Cognitive overload in gameplay:** Early playtests revealed that having the guide character present during active gameplay cluttered the screen and distracted players from their physical exercises. Having the same background for all levels also proved monotonous and confused users. The points indicating destinations were too small, the star counter was unclear, and the level selection screen needed improvements. We addressed each of these issues in the next iteration.

<div class="gallery cols-2">
<figure>

![Annotated early build: same dark background for every level, tiny destination points and an unclear star counter](./star-stepper/playtest-1.png)

<figcaption>Gameplay before</figcaption>
</figure>
<figure>

![Annotated revised build: bigger destination points, unique background colours, guide removed and a clear star counter](./star-stepper/playtest-2.png)

<figcaption>Gameplay after</figcaption>
</figure>
<figure>

![Annotated early level select with a plain rectangular label box and an unclear guide silhouette](./star-stepper/playtest-3.png)

<figcaption>Level select before</figcaption>
</figure>
<figure>

![Annotated revised level select with an outlined speech bubble and the guide moved for clarity](./star-stepper/playtest-4.png)

<figcaption>Level select after</figcaption>
</figure>
</div>

## Key takeaways

Developing Star Stepper provided profound insights into how technology can be used to assist in physical health and rehabilitation. The project showed the necessity of prioritizing accessibility and cognitive load management when designing for specific demographics. We noted that visual simplicity often yields the most effective user experience. By creating simplified, dynamic prefabs, we gave our design and art the capacity to rapidly generate and implement level content without requiring repeated programming.
