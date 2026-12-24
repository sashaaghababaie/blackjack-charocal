// Static export has no image optimizer, so the srcset sizes are generated here.
// Sources live in public/, output goes to public/images/.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";
import images from "../images.config.json" with { type: "json" };

await mkdir("public/images", { recursive: true });

for (const { name, widths } of Object.values(images)) {
  for (const width of widths) {
    await sharp(`public/${name}.webp`)
      .resize({ width })
      .webp({ quality: 80 })
      .toFile(`public/images/${name}-${width}.webp`);
  }
}

await sharp("public/logo.webp")
  .resize({ width: 256, height: 256, fit: "contain", background: "#0000" })
  .png()
  .toFile("app/icon.png");
