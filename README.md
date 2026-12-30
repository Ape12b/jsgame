# JavaScript Text-Based RPG — navigation prototype

A small JavaScript learning project based on the Dragon Repeller setup. It illustrates DOM event handling, location state, and updating visible text from button actions. Store, cave, and dragon-lair navigation are implemented; combat, inventories, and trading are still placeholders. The displayed stats are initial values, not simulation results.

## Try it locally

Clone the repository and open `index.html` in a browser. Choose a location, then use **Return to town**. Keyboard users can tab to the buttons; the status paragraph announces location changes.

Run the dependency-free interaction regression test with Node.js:

```sh
node --test navigation.test.mjs
```

The test exercises the actual script with a small DOM stub; a real-browser visual/accessibility check is still recommended before publishing a playable game.

## Next step

Define a separate game-state model, then test valid state transitions before wiring combat or trading into the DOM. Keep the educational origin clear rather than presenting the current prototype as a finished original RPG.
