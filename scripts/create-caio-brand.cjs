const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require(require.resolve("sharp", { paths: [require.resolve("next/package.json")] }));
const directory = path.resolve(__dirname, "../public/images/caio-nunes");

// Sunrise above a roof, with the entryway cut out of the two walls.
function symbol(ink, sun) {
  return `<g fill="${sun}">
    <path d="M54 37 36 7Q54 -1 72 7ZM33 49 8 35Q14 20 29 11L46 40ZM75 49 62 40 79 11Q94 20 100 35Z"/>
    <path fill="${ink}" d="M5 42 26 54 5 67Q1 55 5 42M103 42Q107 55 103 67L82 54Z"/>
    <path fill="${ink}" d="M8 74 54 46 100 74Q91 95 65 104V82a11 11 0 0 0-22 0V104Q17 95 8 74"/>
  </g>`;
}

// Custom lowercase lettering.
function logo(ink) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="108" viewBox="0 0 520 108">
  ${symbol(ink, "#ff743f")}
  <g fill="${ink}" fill-rule="evenodd" transform="translate(0 13)">
    <path d="M167 32 155 36C152 27 138 28 138 41S152 55 155 46L167 50C161 71 124 70 124 41S161 11 167 32"/>
    <path d="M200 20H213V62H200V58C190 69 169 62 169 41S190 13 200 24ZM200 41a9 10 0 1 0-18 0 9 10 0 1 0 18 0"/>
    <circle cx="225" cy="8" r="7.5"/><path d="M218 20H232V62H218Z"/>
    <path d="M281 41a23 22 0 1 1-46 0 23 22 0 1 1 46 0M267 41a9 10 0 1 0-18 0 9 10 0 1 0 18 0"/>
    ${[297, 389].map(x => `<path transform="translate(${x} 0)" d="M0 20H13V25C22 14 41 18 41 36V62H27V39C27 28 14 29 14 40V62H0Z"/>`).join("")}
    <path d="M383 62H370V57C361 68 342 64 342 46V20H356V43C356 54 369 53 369 42V20H383Z"/>
    <path transform="translate(433 0) scale(.78 1)" d="M54 45H17Q20 58 38 50L40 48 54 52C44 70 0 66 0 41S59 7 54 45M17 36H38C37 27 19 27 17 36"/>
    <path transform="translate(477 0) scale(.55 1)" d="M2 49H25C26 56 50 55 46 50C42 44 3 49 3 33C3 15 67 13 68 33H46C45 27 22 27 26 32C30 37 70 33 70 49C70 68 2 69 2 49"/>
  </g>
</svg>`;
}

async function main() {
  for (const [variant, ink] of [["dark", "#102f28"], ["light", "#ffffff"]]) {
    await fs.writeFile(path.join(directory, `logo-${variant}.svg`), logo(ink));
  }
  await fs.writeFile(path.join(directory, "symbol.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">${symbol("#102f28", "#102f28")}</svg>`);
  const mark = await sharp(Buffer.from(logo("#ffffff")), { density: 288 }).resize(920).png().toBuffer();
  await sharp(mark).webp({ lossless: true }).toFile(path.join(directory, "project-cover-mark.webp"));
  await sharp(path.join(directory, "caio-varanda.webp"))
    .resize(1500, 1080, { position: "top" })
    .modulate({ brightness: 0.7 })
    .composite([{ input: mark, gravity: "centre" }])
    .webp({ quality: 92 }).toFile(path.join(directory, "project-cover.webp"));
}
main();
