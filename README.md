# One String

An Indian fighter kite has one string and no steering. Hold to pull, and it flies where it points. Let go, and it turns. That is the whole game: cut every other kite out of the sky.

**[Fly](https://tringytrongy.github.io/one-string/)**

![Paper kites fighting over painted rooftops](media/one-string.gif)

Press and hold anywhere in the sky, or use Space.

## How it works

A [fighter kite](https://en.wikipedia.org/wiki/Fighter_kite) is unstable on purpose. With a tight line the wind bends it into a shape that flies straight. With a slack line it goes flat and starts to turn. So steering is timing.

`src/kite.js` turns that into a small rule. Each kite has a position, an angle and a pull between 0 and 1. Pull makes it faster and stops the turning. No pull lets it turn, about once every two seconds, and sink a little.

The rivals use the same kite and the same single button. Their skill is one function, `steer`, which decides whether to hold right now. When strings cross, a brave one also pulls. The demo flies with the same two rules, in `fight`.

When your string crosses another, each wears by how fast the other one is running. First to zero is cut. The crossing is worked out from the curves as they are drawn, sag included, so the ring sits where you see the strings meet. The first crossing plays in slow motion, to give you time to see what is going on.

## What I measured

| | |
|---|---|
| From a random place and angle to another random place, using only the button | half within 2.4 seconds, 95% within 4.4, slowest of 300: 17 |
| Twelve skies of five rivals, a bot that steers | 60 cuts, 32 losses |

Pressing at random does much worse: it loses more kites than it cuts.

## Limits

- This is a rule that behaves like the description of a fighter kite. It is not a simulation of wind on paper, and I have not checked it with a real one.
- Mine always turns clockwise when slack, so that it can be learnt.
- The wind is the same everywhere and never changes. Kites do not bump into each other. Rivals do not cut each other, only you.
- The wear on the string is a game rule. It covers pulling fast, not cutting by letting line run out.
- Most rivals are shy. When strings cross, they rarely pull on purpose.
- You need to see the kites to play.

Real fighting string is coated with powdered glass and [hurts birds and people](https://en.wikipedia.org/wiki/Manja_(kite)). Please fly with plain cotton.

## Run it

```
node serve.js
npm test
```

Nine tests. Among them: a tight line flies straight, one button reaches any point, holding all the time does not, and steering beats mashing.

Fonts: Kumar One and Mukta Vaani, both under the Open Font License. Code: MIT. Built with Claude Code.
