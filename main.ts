import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const formula = `LOCK THE LOOK: same hero+voice,clean finish. 1) Milo-9: round face/amber eyes,teal undercut+white streak,brow scar,mustard hoodie #E8A317,navy shorts/red sneakers,4-head body,brass key. Sheet 2048px front/side/back/3-4,6 expressions,4 poses; anchors verbatim; seed 421337; ref/LoRA @0.8; lock wardrobe/props/#0F2A3D,3 bg plates,action cuts. 2) SHOT 4-6s,9:16 1080x1920,24fps: [CHAR Milo-9+anchors][ACTION verb+emotion][CAMERA CU push-in][LIGHT warm left][STYLE flat 2D]. Negative: new face/hair/outfit,extra fingers,warped hands,morph/text/watermark. 3) SOUND: 1 voice,same TTS ID+seed,150wpm; dialogue <=12 words,0.3s head/tail; lip-sync post-lock; ambience/music/SFX on hits; -16 LUFS voice,-28 music,duck -6dB. 4) FINISH: upscale 2x,interpolate 24fps,deflicker/inpaint/stabilize; H.264 16Mbps/AAC 320k. 5) QC face/hair/outfit=sheet,hands clean,voice same,sync <=2f,no flicker/drift. FIX drift:raise ref/same seed;flicker:shorten+deflicker;voice:same-ID rerun;hands:crop/inpaint.`;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
