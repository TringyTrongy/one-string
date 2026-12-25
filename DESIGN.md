---
name: One String
description: A clear January sky over painted rooftops, flown with one button.
colors:
  ink: "#23123a"
  sky: "#1579c9"
  paper: "#ffffff"
  sun: "#ffd400"
  sky-mid: "#6db9e8"
  sky-horizon: "#d8ecf0"
  my-red: "#d9141e"
  wall-coral: "#e9573f"
  wall-cap: "#ffd9c2"
  bamboo: "#4b2c1a"
  magenta: "#e5007d"
  bottle-green: "#0b6b3a"
  leaf-green: "#0b8f4d"
  orange: "#ff6a13"
  deep-violet: "#5b1a8b"
  violet: "#7a1fa2"
  lit-violet: "#cf9bf5"
  lit-green: "#4fd693"
  lit-red: "#ff7d78"
  lit-pink: "#ff72b8"
typography:
  display:
    fontFamily: "Kumar, serif"
    fontSize: "clamp(3rem, 6.2vw, 6.2rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Kumar, serif"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 1.25
  score:
    fontFamily: "Kumar, serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.15
  advice:
    fontFamily: "Mukta, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Mukta, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Mukta, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  button: "0.4rem"
components:
  button-primary:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.2rem 1.8rem 0"
    height: "3.2rem"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  advice-line:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sun}"
    typography: "{typography.advice}"
    padding: "0.35rem 0.8rem 0.25rem"
  how-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sun}"
    padding: "0.6rem 0.9rem 0.5rem"
  score:
    textColor: "{colors.ink}"
    typography: "{typography.score}"
---

# Design System: One String

## Overview

**Creative North Star: "Shop sign against a January sky"**

One page in two parts. The first is a nearly full-height sky: a blue gradient, specks of far kites, two rows of painted rooftops, a coral wall under the player and paper kites in flat two-colour patterns. The second is a plain ink-coloured column of explanation. The voice is loud, sunny and a bit cocky.

The page is not meant to look like a mobile game menu, a neon arcade or a soft pastel gradient. Words that sit on the sky get a solid ink block behind them or an ink outline around them.

**Key characteristics:**
- Flat fills. Depth comes from a darker side face and a light roof cap, not from shadows.
- Yellow means "read this" or "press this".
- One control: hold or let go.
- The shape of a kite and its string show what the button is doing.

## Colors

A saturated festival palette over one very dark violet. Page colours are custom properties on `:root`; canvas colours are literals in the drawing code.

### Page
- **Ink** (`--ink` #23123a): page background, blocks behind text, button text, text outlines, the ring disc and the underlay of a rubbed string.
- **Sun** (`--sun` #ffd400): headings, links, the live advice line, the button, the focus ring, text selection and the in-sky shout.
- **Paper** (`--paper` #ffffff): body text on ink, the button on hover, your string and your trail.
- **Sky** (`--sky` #1579c9): top of the gradient, browser theme colour and icon background.

### Canvas
- **Sky gradient:** #1579c9 at the top, #6db9e8 at 62%, #d8ecf0 from 90% down.
- **Far rooftops:** #b7a4cf, #a9b9da, #c9b2c6. **Near rooftops:** #f0a35e, #e98a9a, #7fc4b4, #f2d06b, #c98bc0. Side faces are shaded with rgba(60,20,60,.22); roof caps are lit with rgba(255,255,255,.35).
- **Roof details:** windows #3b2a52, a quarter of them lit #f7c948; water tank #20242e.
- **Your wall:** coral #e9573f with cap #ffd9c2.
- **People:** skin #5b3420, hair #1c1020, legs #2a1a3a, shirt in the kite's main colour (yours is red).
- **Bamboo** (#4b2c1a): spine and bow of every kite.

### Kites

| Kite | Main | Second | Pattern | Colour when strings cross |
| --- | --- | --- | --- | --- |
| Yours | #ffffff | #d9141e | split with a two-tone disc | #ffffff |
| Rival 1 | #e5007d | #ffd400 | cross | #ff72b8 |
| Rival 2 | #ffd400 | #0b6b3a | moon | #ffd400 |
| Rival 3 | #0b8f4d | #ffffff | half | #4fd693 |
| Rival 4 | #ff6a13 | #5b1a8b | stripe | #ff6a13 |
| Rival 5 | #7a1fa2 | #ffd400 | eye | #cf9bf5 |
| Rival 6 | #d9141e | #ffffff | moon | #ff7d78 |
| Rival 7 | #ffffff | #e5007d | cross | #9be7ff |

### Named Rules

**The Lit String Rule.** A rival's string is a thin dim line, rgba(30,20,60,.55), until it crosses yours. Then it gets a wide ink underlay and the rival's lit colour, which is chosen to read on ink.

**The Ink Backing Rule.** Yellow and white never sit bare on the sky as small text. They get an ink block or an ink stroke. Yellow on the top sky colour is only about 3.2:1; on ink it is about 12:1.

## Typography

**Display font:** Kumar (Kumar One, self-hosted), falling back to serif. **Body font:** Mukta 400 and 600, self-hosted, falling back to system-ui. Both use `font-display: swap`, and Kumar is preloaded.

Kumar is the painted shop sign: the title, headings, score numbers and the shout. Mukta does everything that has to be read.

### Hierarchy
- **Display:** the title, sun with a 0.09em ink stroke painted under the fill, balanced wrapping. 2.4rem while playing.
- **Headline:** article headings, sun, 2.8rem above and 0.5rem below.
- **Score:** the three numbers.
- **Advice:** the rule and the live line in the header.
- **Body:** article text in a 40rem column. Footer text is 1rem.
- **Label:** score labels, never wrapping.
- **Canvas text:** the shout is Kumar up to 58 units with a 10-unit ink stroke; "You" and "Them" are Mukta 600 at 24 units, at least 16px. A unit is 1/900 of the canvas height.

## Layout

- The sky section is `92svh` tall, at least `18rem`, and clips its overflow. The canvas fills it. Canvas resolution follows the device pixel ratio up to 2.
- Overlays are positioned on the sky: header top left, score bottom centre on your wall, "How it works" bottom right. Side inset is `clamp(1rem, 3vw, 3rem)`.
- Before play the header is a stack: title, rule, advice, button. During play it becomes one wrapping row and the rule is hidden.
- The article is a single centred column, `max-width: 40rem`, with `4rem` below.
- Kites are kept below the header while you play, and also during the demo on a window taller than it is wide. On a wide window the demo may fly beside the words.

### Breakpoints
- **`max-width: 820px`:** sky `88svh`, smaller title, advice, score and link; the link is hidden during play.
- **`max-height: 480px`:** the rule is hidden, the title shrinks to 1.9rem and, during play, the score moves to the top right in an ink block with white text.
- **`forced-colors: active`:** score, header paragraphs, button and link get a 2px `CanvasText` border.

## Elevation & Depth

No shadows. Order comes from drawing order and flat tone: sky, roofs, people, cut kites (faded), your trail, strings, nose line, kites, rings, you, shout. Page overlays sit above the canvas as solid blocks.

## Shapes

Page blocks are square-cornered; only the button is rounded (0.4rem). Kites are a diamond with curved upper edges, a bamboo cross and a small triangle tail. Tightening the string bends the bow, narrows the kite slightly and darkens its right half. Windows are arched. Canvas lines use round caps and joins, except the ring arcs.

## Components

### Header and advice line
The title, a two-sentence rule and one line of advice (white for the rule, sun for the advice), each on a fitted ink block. The header ignores pointer input, so the sky under it stays playable. The advice follows the state: demo invitation, how to turn, "Crossed!", a cut or crash message, or a cleared sky.

### Score on the wall
Three pairs, "You cut", "Cut you" and "Still up", as a description list with ink text and no box, so it reads as paint on the coral wall. Shown only during play. It moves into an ink block on short screens.

### Ring
At each crossing, an ink disc (radius 30 units) with two 9-unit arcs that drain from the bottom upward: yours on the left in white, theirs on the right in their lit colour. A faint full arc shows the starting amount. "You" and "Them" labels and slow motion (0.3 speed) appear only for the first 2.5 seconds of crossed strings.

### Dashed nose line
A white dashed line (5 units wide, dash 3, gap 13) from just past your kite's nose, showing where it would go if you pulled. It fades as you pull. It appears only in the first sky, while playing, until your first cut.

### Strings, trail and shout
Strings are single curves that sag more when slack. Your string is white, 3 units. Your trail is a fading white line that thickens with pull. A cut shows a yellow, ink-edged shout ("Kai po che!" or "Yours is cut") for 1.8 seconds, kept inside the canvas.

### Buttons
One primary button, labelled "Fly" before play and "Next sky" after a cleared sky: sun background, ink Mukta 600 at 1.3rem, at least 3.2rem tall, white on hover.

### Links
Sun, underlined with a 0.18em offset. "How it works" is a link on an ink block.

### Focus
A 4px sun outline at 3px offset. On the canvas it is inset by 6px.

## Motion

All motion is on the canvas; the page has no CSS transitions or animations.

- The game starts by itself as a demo. Pressing the sky or Space takes over.
- Holding tightens the string quickly and letting go releases it a little more slowly; a tight kite flies straight, a slack one turns clockwise.
- A slack kite of yours flutters. Cut kites drift away, tumble and fade within 3 seconds.
- The shout pops from 70% to full size in 0.18 seconds and fades at the end.
- A demo sky with no rivals left restarts after 2.5 seconds.

### Reduced motion
With `prefers-reduced-motion: reduce`, the demo does not run: one still frame is drawn until you start. During play your kite does not flutter and the shout does not scale. Flight, the fade and the slow motion stay, because they are the game.

## Accessibility

- Mouse, touch or Space. Space works while more than half the sky is on screen, unless a button or link has focus. Losing focus or hiding the tab releases the string.
- The canvas is focusable, has `role="application"` and a label that explains the control and says that you need to see the kites to play.
- A visually hidden `role="status"` line announces cuts, crashes and new skies. The visible advice line is not a live region.
- The score is a real description list, and the explanation is ordinary text below the game. A `noscript` line says the game needs JavaScript.
- Kites carry patterns as well as colours, and the ring tells the two sides apart by position and labels.
- Forced colours adds borders to the page overlays.

## Do's and Don'ts

### Do:
- **Do** keep to one control. A new action has to come out of holding and letting go.
- **Do** put text over the sky on an ink block or give it an ink stroke.
- **Do** give any new kite a two-colour pattern, and a lit colour if its main colour is weak on ink.
- **Do** size canvas marks in units of the canvas height.
- **Do** keep the advice line true to what is happening.
- **Do** say what is made up.

### Don't:
- **Don't** add mobile game menus, neon arcade glow or soft pastel gradients.
- **Don't** add drop shadows or panels around the score.
- **Don't** tell two kites or two sides apart by colour alone.
- **Don't** give rivals more than the same kite and the same single button.
- **Don't** let an overlay other than the button or a link take presses meant for the sky.
