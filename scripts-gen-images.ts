import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";

const OUT = "/home/z/my-project/public/images";

const posters: { file: string; prompt: string }[] = [
  {
    file: "poster-shabgard.png",
    prompt:
      "Cinematic music video film still, lone silhouette figure walking through rainy neon-lit city alley at night, warm gold and deep amber neon reflections on wet asphalt, moody atmosphere, anamorphic lens flare, film grain, high contrast, high quality, detailed",
  },
  {
    file: "poster-ayineh.png",
    prompt:
      "Cinematic music video film still, mysterious person reflected in fragments of shattered mirror, dramatic golden rim lighting on dark black background, symbolic artistic Persian aesthetic, shallow depth of field, film grain, high quality",
  },
  {
    file: "poster-tulu.png",
    prompt:
      "Cinematic music video film still, solitary figure standing in vast empty desert at golden dawn, soft warm haze, minimalist wide composition, muted gold and dust tones, melancholic mood, film grain, high quality, detailed",
  },
  {
    file: "poster-mah.png",
    prompt:
      "Cinematic music video film still, full moon reflection on dark gently rippling water surface at night, deep black and silver-gold tones, minimalist composition, atmospheric haze, film grain, high quality",
  },
  {
    file: "poster-folad.png",
    prompt:
      "Cinematic music video film still, high contrast black and white industrial scene, dramatic hard shadows, sparks of light, steel structure, gritty texture, film noir mood, film grain, high quality, detailed",
  },
  {
    file: "poster-khaneh.png",
    prompt:
      "Cinematic music video film still, empty room with floating dust particles illuminated by a single warm beam of window light, chair silhouette, melancholic quiet mood, warm gold on deep shadow, film grain, high quality",
  },
  {
    file: "portrait-editor.png",
    prompt:
      "Cinematic portrait from behind of a film editor working in dark studio, silhouette facing large glowing monitors showing video editing timeline, warm golden monitor glow, black room, moody cinematic atmosphere, no visible face, high quality, detailed",
  },
];

async function main() {
  const zai = await ZAI.create();
  for (const p of posters) {
    const out = `${OUT}/${p.file}`;
    if (fs.existsSync(out)) {
      console.log("skip", p.file);
      continue;
    }
    try {
      const res = await zai.images.generations.create({
        prompt: p.prompt,
        size: p.file === "portrait-editor.png" ? "864x1152" : "1344x768",
      });
      const b64 = res.data?.[0]?.base64;
      if (!b64) throw new Error("empty response");
      fs.writeFileSync(out, Buffer.from(b64, "base64"));
      console.log("done", p.file);
    } catch (e) {
      console.log("FAIL", p.file, String(e));
    }
  }
  console.log("ALL_IMAGES_DONE");
}

main().catch((e) => {
  console.error("FATAL", e);
  process.exit(1);
});
