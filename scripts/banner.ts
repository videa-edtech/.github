// The Videa EdTech banner for the GitHub organization profile, a sibling of the
// Vloom docs banners (vloom-docs/scripts/brand/banners.ts): flat brand ground,
// the mark large and faded behind, the white logo top-left and the tagline in
// Albula Pro ExtraBold, converted to paths so it renders the same everywhere.
import * as fontkit from "fontkit";
import { existsSync, writeFileSync } from "node:fs";

const OUT = process.argv[2] ?? `${import.meta.dir}/../profile`;
const HOME = process.env.HOME ?? "";
const ALBULA_FILE = "AlbulaPro-ExtraBold.woff2";

// Albula Pro is licensed and not part of this repo: point ALBULA_DIR at a copy.
const ALBULA_DIRS = [
	process.env.ALBULA_DIR,
	`${HOME}/vloom-workplace/vloom/dashboard/public/libs/fonts/AlbulaPro`,
	`${HOME}/works/vloom-workplace/vloom/dashboard/public/libs/fonts/AlbulaPro`,
	`${HOME}/works/vls/brand/fonts/AlbulaPro`,
	`${HOME}/works/vap/brand/fonts/AlbulaPro`
];

// Sampled from the logo's vertical gradient, cyan at the top to blue at the
// bottom; the ground is the blue low in the mark, where white still reads well.
const CYAN = "#0ad8f7";
const GROUND = "#1259ee";

// Albula's ExtraBold space is wide for a two-line headline.
const SPACE_WIDTH = 0.78;

// The logo in its own pixel grid (480x156, as in videa-edtech-logo.png). The
// mark is traced from that file. The wordmark is Plus Jakarta Sans Bold (OFL),
// fitted to the same file, so its outlines are the typeface's own.
const MARK_V = "M0,9.7Q13.5,16.3 30,18.8L84.4,113.1L122.6,46.9Q96.5,52.1 69,50.5C113.1,44.9 150.3,26.4 172.5,3.3L84.4,155.9Z";
const MARK_SWOOSH = "M44,27.4C90.1,29.6 139.7,15.7 169.4,0.5C142,21.9 97.8,40.8 55.4,47.4Z";
const MARK_WIDTH = 172.5;
const MARK_HEIGHT = 156;

const WORDMARK = [
	"M203.85 111.95L175.02 29.35L191.43 29.35L214.05 97.76L210.83 97.76L233.45 29.35L249.86 29.35L221.14 111.95Z",
	"M257.84 111.95L257.84 51.64L272.37 51.64L272.37 111.95ZM257.84 44.87L257.84 29.35L272.37 29.35L272.37 44.87Z",
	"M313.86 113.28Q305.1 113.28 298.23 109.12Q291.35 104.97 287.36 97.76Q283.37 90.55 283.37 81.79Q283.37 72.92 287.36 65.83Q291.35 58.73 298.28 54.52Q305.21 50.3 313.75 50.3Q320.62 50.3 326 53.02Q331.38 55.74 334.48 60.62L332.26 63.61L332.26 28.02L346.79 28.02L346.79 111.95L333.04 111.95L333.04 100.31L334.59 103.19Q331.49 108.07 325.94 110.67Q320.4 113.28 313.86 113.28ZM315.41 99.98Q320.4 99.98 324.17 97.65Q327.94 95.32 330.1 91.22Q332.26 87.11 332.26 81.79Q332.26 76.58 330.1 72.42Q327.94 68.27 324.17 65.94Q320.4 63.61 315.41 63.61Q310.53 63.61 306.65 65.99Q302.77 68.38 300.61 72.42Q298.45 76.47 298.45 81.79Q298.45 87.11 300.61 91.22Q302.77 95.32 306.65 97.65Q310.53 99.98 315.41 99.98Z",
	"M388.86 113.28Q379.55 113.28 372.57 109.07Q365.58 104.85 361.7 97.65Q357.82 90.44 357.82 81.68Q357.82 72.59 361.76 65.55Q365.69 58.51 372.51 54.41Q379.33 50.3 387.76 50.3Q394.85 50.3 400.23 52.63Q405.61 54.96 409.38 59.06Q413.15 63.17 415.14 68.43Q417.14 73.7 417.14 79.8Q417.14 81.35 416.97 83.01Q416.8 84.68 416.36 85.89L369.79 85.89L369.79 74.81L408.16 74.81L401.28 80.02Q402.28 74.92 400.78 70.93Q399.29 66.94 395.91 64.61Q392.52 62.28 387.76 62.28Q383.21 62.28 379.66 64.55Q376.11 66.82 374.29 71.2Q372.46 75.58 372.9 81.79Q372.46 87.34 374.4 91.6Q376.34 95.87 380.16 98.2Q383.99 100.53 388.98 100.53Q393.97 100.53 397.46 98.42Q400.95 96.32 402.95 92.77L414.7 98.53Q412.92 102.86 409.15 106.18Q405.38 109.51 400.23 111.4Q395.07 113.28 388.86 113.28Z",
	"M446.13 113.28Q439.81 113.28 435.15 111.17Q430.5 109.07 427.95 105.13Q425.4 101.2 425.4 95.98Q425.4 91 427.61 87.06Q429.83 83.12 434.49 80.46Q439.15 77.8 446.24 76.69L465.98 73.48L465.98 84.56L449.01 87.45Q444.69 88.22 442.58 90.22Q440.48 92.21 440.48 95.43Q440.48 98.53 442.86 100.36Q445.24 102.19 448.79 102.19Q453.34 102.19 456.83 100.25Q460.32 98.31 462.26 94.88Q464.2 91.44 464.2 87.34L464.2 71.81Q464.2 67.93 461.15 65.33Q458.1 62.72 453.12 62.72Q448.46 62.72 444.86 65.22Q441.25 67.71 439.59 71.81L427.73 66.05Q429.5 61.28 433.32 57.79Q437.15 54.3 442.36 52.3Q447.57 50.3 453.67 50.3Q461.1 50.3 466.75 53.02Q472.41 55.74 475.57 60.56Q478.73 65.38 478.73 71.81L478.73 111.95L464.98 111.95L464.98 101.64L468.08 101.42Q465.75 105.3 462.54 107.9Q459.32 110.51 455.22 111.89Q451.12 113.28 446.13 113.28Z"
].join("");

const LOGO_WIDTH = 480;
const LOGO_HEIGHT = 156;
const TAGLINE = ["Chuyển đổi số", "Giáo dục toàn diện"];

function albula(): string {
	for (const dir of ALBULA_DIRS) {
		if (dir && existsSync(`${dir}/${ALBULA_FILE}`)) {
			return `${dir}/${ALBULA_FILE}`;
		}
	}

	throw new Error(`${ALBULA_FILE} not found; set ALBULA_DIR to the folder that holds it`);
}

const font = fontkit.openSync(albula()) as any;

function word(text: string, x: number, y: number, size: number, spacing: number): string {
	const normalized = text.normalize("NFC");
	const missing = [...normalized].filter((char) => !font.hasGlyphForCodePoint(char.codePointAt(0)));

	if (missing.length > 0) {
		throw new Error(`Albula Pro has no glyph for: ${missing.join(" ")}`);
	}

	const run = font.layout(normalized);
	const scale = size / font.unitsPerEm;
	const parts: string[] = [];
	let cursor = 0;

	run.glyphs.forEach((glyph: any, i: number) => {
		const pos = run.positions[i];

		parts.push(glyph.path.scale(scale, -scale).translate(x + cursor + pos.xOffset * scale, y - pos.yOffset * scale).toSVG());
		cursor += pos.xAdvance * scale * (glyph.codePoints[0] === 32 ? SPACE_WIDTH : 1) + spacing * size;
	});

	return parts.join(" ");
}

// The mark scaled about its own centre, turned, and set with that centre at (cx, cy).
function markTransform(cx: number, cy: number, scale: number, degrees: number): string {
	return `translate(${cx} ${cy}) rotate(${degrees}) scale(${scale}) translate(${-MARK_WIDTH / 2} ${-MARK_HEIGHT / 2})`;
}

function banner(): string {
	const logoHeight = 72;
	const logoWidth = (LOGO_WIDTH * logoHeight) / LOGO_HEIGHT;
	const lines = TAGLINE
		.map((line, i) => word(line, 98, 246 + i * 77, 68, 0))
		.join(" ");

	return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="400" viewBox="0 0 1280 400" role="img" aria-label="Videa EdTech: ${TAGLINE.join(" ")}">
	<defs>
		<radialGradient id="videa-radial" cx="0.5" cy="0.42" r="0.62" gradientUnits="objectBoundingBox">
			<stop offset="0" stop-color="#c4f5fe"/>
			<stop offset="0.3" stop-color="#7ee9fb"/>
			<stop offset="0.62" stop-color="${CYAN}"/>
			<stop offset="0.95" stop-color="${GROUND}"/>
		</radialGradient>
		<clipPath id="frame">
			<rect width="1280" height="400"/>
		</clipPath>
	</defs>
	<g clip-path="url(#frame)">
		<rect width="1280" height="400" fill="${GROUND}"/>
		<path d="${MARK_V}${MARK_SWOOSH}" transform="${markTransform(1052, 226, 3.8, -12)}" opacity="0.3" fill="url(#videa-radial)"/>
		<svg x="98" y="62" width="${logoWidth.toFixed(2)}" height="${logoHeight}" viewBox="0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}">
			<path fill="#ffffff" d="${MARK_V}${MARK_SWOOSH}"/>
			<path fill="#ffffff" d="${WORDMARK}"/>
		</svg>
		<path fill="#ffffff" d="${lines}"/>
	</g>
</svg>
`;
}

const svg = banner();

writeFileSync(`${OUT}/banner.svg`, svg);
console.log(`banner: ${(svg.length / 1024).toFixed(1)} KB`);
