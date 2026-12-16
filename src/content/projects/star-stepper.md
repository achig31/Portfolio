---
title: "Star Stepper"
summary: "A motion-based rehabilitation game for stroke gait recovery: players walk and lift their legs in real space to gather stars and rebuild constellations, tracked by markerless motion capture."
role: "UI/UX design and game flow; UI programming and level progression"
tags: ["Unity", "C#", "Captury", "Game Development", "UI/UX Design"]
links:
  - { label: "Project trailer", url: "https://youtu.be/4IgBYnKe_J8" }
# cover: ./star-stepper/cover.png
# coverAlt: ""
# featureImage: ./star-stepper/feature.png
# featureImageAlt: ""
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

When two stars are placed in proximity, a constellation laser connects them, providing instant positive reinforcement. Once all stars are placed, the full constellation illuminates to reveal an animal figure.

The user experience flow was carefully structured to ensure clarity and avoid overwhelming the patients.

## Development and iteration

The pre-production phase began with extensive ideation to determine the visual and thematic identity of the game. We prioritized a space-themed environment inspired by minimal, aesthetically soothing games like Monument Valley.

**Player character.** The player character underwent significant iteration to strike a balance between visual presentation and approachability. We started with a crude, sketchy photobash of a comet to solidify the space theme. Then, the design evolved into a clean-lined silhouette to stand out against pastel backgrounds. However, finding the simple silhouette lacking in reliability, we drew inspiration from Super Mario Galaxy's Lumas and Japanese star candies (Konpeito). The final design became a glowing, vaguely anthropomorphized star with distinct facial features.

To simulate the comet trail, we designed various options and implemented the chosen one in the game engine.

**Guide character.** The guide character was also heavily iterated to serve as an anchor for the player.

## Technical implementation

The project was developed in Unity, utilizing Blender and ZBrush for 3D modeling, and the Captury movement system for motion tracking. The technical architecture is built as two major classes:

- **Custom player controller.** This system translates physical foot heights read by the Captury sensors into digital tank controls. Small foot raises propel the player forward, while high foot raises dictate rotation. The interact key is state-dependent, executing three actions (pick up, drop, and place) based on the player's proximity to specific colliders.
- **Star script, destination, and manager.** To streamline level design, a paired object system was created consisting of a Star object and a Destination point. The Star Manager dynamically generates constellation lines: it evaluates designer-inputted relationships between stars and instantiates a LineRenderer object between their positions.

Custom Shader Graphs in Unity were used to craft the ethereal, glowing aesthetics of both the player character's particle trail and the slow-moving lasers that connect the constellation points.

## UI/UX and art direction

We built an isometric, flat-shaded aesthetic featuring minimal lighting, complex cell shading, and a low-contrast pastel color palette. This approach ensured the visuals are serene and easily digestible for an older demographic, avoiding the harshness of high-contrast or hyper-realistic graphics.

The user interface was purposefully designed to be non-intrusive. During gameplay, UI elements are restricted solely to a subtle star counter and an exit button. To maintain thematic consistency, UI shapes mirror the geometric design of the comet character.

The font Rajdhani was selected for its clean, geometric strokes and rounded terminals, which provide a gentle, sci-fi undertone. We built the UI to incorporate hover-responsive button designs: when a player hovers over a selection, the button subtly enlarges, providing clear visual feedback.

## Challenges and solutions

- **Translating 2D concepts to 3D models.** The stylized nature of the comet character proved exceedingly difficult to replicate using standard poly-modeling in Blender. The solution was to move the workflow into ZBrush. By creating a polymesh sphere and using symmetry sculpting and the flatten brush, we captured the organic, candy-like aesthetic of the 2D concept art.
- **Dynamic line rendering rotation.** Initially, we attempted to use Sprite Renderers to generate the lines between stars. Manipulating the rotation and scale of 2D sprites proved unreliable, so we pivoted entirely to Unity's LineRenderer component, which accurately and consistently drew connections between points regardless of their orientation.
- **Cognitive overload in gameplay.** Early playtests revealed that having the guide character present during active gameplay cluttered the screen and distracted players from their physical exercises. Having the same background for all levels also proved monotonous and confused users. The points indicating destinations were too small, the star counter was unclear, and the level selection screen needed improvements. We addressed each of these issues in the next iteration.

## Key takeaways

Developing Star Stepper provided profound insights into the intersection of entertainment technology and physical rehabilitation. The project showed the necessity of prioritizing accessibility and cognitive load management when designing for specific demographics. We noted that visual simplicity often yields the most effective user experience. Engineering the paired Star–Destination system also showed the importance of a well-planned, full-fledged development pipeline: by creating simplified, dynamic prefabs, we gave our design and art the capacity to rapidly generate and implement level content without requiring repeated programming.
