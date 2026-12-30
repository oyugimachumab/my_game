// Copies Hedge Hop Golf into the website so it plays at
// benjaminmachuma.com/games/hedge-hop-golf/
//
// Run it after you change the game:   npm run site
// Then commit and push the website repo to publish it.

const fs = require("fs");
const path = require("path");

const SITE = path.resolve(__dirname, "..", "benjaminmachuma_website");
const DEST = path.join(SITE, "games", "hedge-hop-golf");

// Only the files the game needs (the big PNGs stay here as source art)
const FILES = [
  "index.html",
  "style.css",
  "levels.js",
  "fx.js",
  "game.js",
  "golf-background.webp",
  "stump-tiles.webp",
  "bush-tiles.webp",
  "cover.webp",
  "share.jpg"
];

if (!fs.existsSync(SITE)) {
  console.error("Can't find the website folder at " + SITE);
  process.exit(1);
}

fs.mkdirSync(DEST, { recursive: true });
for (const file of FILES) {
  fs.copyFileSync(path.join(__dirname, "public", file), path.join(DEST, file));
  console.log("copied " + file);
}
console.log("\nDone. The game is in " + DEST);
