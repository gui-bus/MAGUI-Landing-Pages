// Run with node scripts/home-previews.cjs after replacing a desktop screenshot.
const { mkdirSync } = require("node:fs");
const { join } = require("node:path");
const sharp = require(require.resolve("sharp", { paths: [require.resolve("next")] }));
const root = join(__dirname, "../public/utils/home-projects");

async function generate() {
  mkdirSync(join(root, "previews"), { recursive: true });
  for (const name of ["arco", "powervet", "parque-una", "blog", "prime", "viverde"]) {
    const source = join(__dirname, "../assets/originals/utils/home-projects", name + (name === "prime" ? ".png" : ".webp"));
    for (const width of [400, 640, 1280]) {
      await sharp(source).resize({ width, withoutEnlargement: true })
        .webp({ quality: width === 400 ? 77 : 84 })
        .toFile(join(root, "previews", name + "-" + width + ".webp"));
    }
  }
  for (const name of ["vitta", "haven", "flow"]) {
    await sharp(join(root, name + "-mobile.webp")).resize(240)
      .webp({ quality: 80 }).toFile(join(root, "previews", name + "-240.webp"));
  }
  const covers = require("../src/components/home/portrait-covers.json");
  for (const [slug, { directory, photo, preview }] of Object.entries(covers)) {
    if (!preview) continue;
    await sharp(join(root, slug + "-mobile.webp")).resize(320)
      .webp({ quality: 82 }).toFile(join(root, "previews", slug + "-phone.webp"));
    await sharp(join(root, "../../images", directory, photo))
      .resize({ width: 900, height: 1050, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 81 }).toFile(join(root, "previews", slug + "-cover.webp"));
  }
}

generate().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
