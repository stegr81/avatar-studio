const pine = (x, y, scale, colour) => `<path transform="translate(${x} ${y}) scale(${scale})" fill="${colour}" d="M0 0 23 42h-9l16 27H16l21 31H4v14h-8v-14h-33l21-31h-14l16-27h-9Z"/>`;
const sparkle = (x, y, size, fill = "#fff6d4") => `<path transform="translate(${x} ${y}) scale(${size})" fill="${fill}" d="M0-1Q.15-.15 1 0 .15.15 0 1-.15.15-1 0-.15-.15 0-1Z"/>`;

function colosseumArch(x, y, scale) {
  return `<path transform="translate(${x} ${y}) scale(${scale})" d="M0 35V12a11 12 0 0 1 22 0v23Z"/>`;
}

export const backgroundCategories = [
  { label: "Presets", options: {
    transparent: { label: "Transparent" },
    lavender: { label: "Lavender", colours: ["#e1d3ff"] },
    mint: { label: "Mint", colours: ["#c7efdf"] },
    peach: { label: "Peach", colours: ["#ffd6bf"] },
    gradient: { label: "Sunrise gradient", colours: ["#bba5fa", "#ffd6bb"] },
    dots: { label: "Confetti dots", colours: ["#f1e8ff"], art: id => `
      <defs><pattern id="dots-${id}" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="2" fill="#b497e4"/><circle cx="18" cy="18" r="1.6" fill="#dca2bc"/>
      </pattern></defs><path d="M0 0h400v400H0Z" fill="url(#dots-${id})"/>` },
  } },
  { label: "Scenes", options: {
    city: { label: "City skyline", colours: ["#8e83c8", "#ffd0ac"], art: () => `
      <circle cx="321" cy="98" r="41" fill="#ffe7b1"/>
      <path d="M0 113h109m183 21h108M19 133h49" stroke="#fae1de" stroke-width="3" stroke-linecap="round" opacity=".66"/>
      <path fill="#9986b0" d="M0 235h22v-37h28v34h23v-70h38v32h15v-27h23v66h24v-40h51v31h28v-59h33v45h24v-28h43v31h23v-48h25v235H0Z"/>
      <path fill="#51496e" d="M0 263h16v-88h39v88h18v-51h42v75h24v-54h43v58h36v-56h46v32h33v-89h15v-19h34v19h13v75h19v-40h22v187H0Z"/>
      <path stroke="#f6cca1" stroke-width="3" d="M26 191h7m7 0h7m-21 13h7m7 0h7m-21 13h7m7 0h7m-21 13h7m7 0h7m37-2h8m7 0h8m-23 14h8m7 0h8m200-47h9m7 0h9m7 0h9m-41 15h9m7 0h9m7 0h9m-41 15h9m7 0h9m7 0h9m-41 15h9m7 0h9m7 0h9m30-11h8m-8 13h8"/>
      <path fill="#847291" d="M0 341c88-14 131-11 200-7 67 4 132 6 200-8v74H0Z"/>
      <path d="M0 359c63-9 117-11 173-8m72 4c59 2 100-1 155-10" stroke="#ba9aac" stroke-width="3" fill="none"/>` },
    beach: { label: "Beach", colours: ["#91d9f4", "#ffe7b5"], art: () => `
      <circle cx="322" cy="82" r="42" fill="#fff5cb"/>
      <path d="M22 106h79m-62 10h86m184 5h73" stroke="#f7ffff" stroke-width="4" opacity=".77" stroke-linecap="round"/>
      <path fill="#55bbc2" d="M0 183h400v217H0Z"/>
      <path fill="#85d7cb" d="M0 244c96-27 176 9 246-4 59-11 86-24 154-25v185H0Z"/>
      <path fill="#ffe0a6" d="M0 299c76-26 155-10 234-23 61-10 104-38 166-37v161H0Z"/>
      <path d="M0 299c76-26 155-10 234-23 61-10 104-38 166-37" fill="none" stroke="#f9fbdf" stroke-width="6"/>
      <path d="M7 215h78m228-9h67M23 268c37-7 67-6 99-4m211 8 41-11" stroke="#f4ffff" opacity=".66" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M24 365c11-48 26-91 53-123h10c-26 37-34 79-39 123Z" fill="#aa7554"/>
      <path d="M82 244c-14-25-52-39-73-21 27 2 38 10 52 24-26-6-44 7-56 29 27-14 39-17 61-17l17-11c21 1 42 12 59 29-6-26-23-42-52-39 14-11 29-15 49-12-21-18-46-12-57 18Z" fill="#3e8d77"/>
      <path d="m319 343 29-7 19 5m-293 34 30-4m231 11h28" stroke="#d4a671" stroke-width="3" fill="none" stroke-linecap="round"/>` },
    forest: { label: "Forest", colours: ["#90c8b0", "#e9edbc"], art: () => `
      <circle cx="80" cy="78" r="39" fill="#ffedb7"/>
      <path d="M0 209 71 135l49 60 79-114 66 105 46-60 89 79v195H0Z" fill="#81a895"/>
      <path d="M0 255c67-35 125-44 194-12 70-51 144-46 206-19v176H0Z" fill="#648f78"/>
      ${pine(15, 160, 1.3, "#407862")}${pine(98, 184, .86, "#4e8a70")}${pine(346, 148, 1.4, "#3d715e")}${pine(394, 190, 1.2, "#4e8a70")}
      <path d="M0 309c68-8 134 7 185 10 77 4 149-17 215-10v91H0Z" fill="#779d72"/>
      ${pine(43, 218, 1.18, "#275f54")}${pine(372, 218, 1.28, "#285e52")}
      <path d="M165 400c13-32 72-54 54-76 20 11 24 22 8 36l-12 11c-8 9-8 18 6 29Z" fill="#d9c59a"/>
      <path d="m10 370 6-8 6 8m54 16 5-6 5 6m217-21 6-7 6 7m55 14 6-8 6 8" fill="none" stroke="#cccf9a" stroke-width="2.5" stroke-linecap="round"/>` },
    winter: { label: "Winter hills", colours: ["#8cadd9", "#e9f4ff"], art: () => `
      <circle cx="316" cy="90" r="38" fill="#fff1d7"/>
      <path d="m0 223 84-113 66 93 70-112 74 108 37-66 69 84v183H0Z" fill="#8da9ca"/>
      <path d="m54 150 30-40 34 48-23-8-12 12-10-12Zm135-9 31-50 35 51-19-5-14 11-13-12Zm118 33 24-41 29 43-19-6-12 7-8-10Z" fill="#f6fbff"/>
      <path d="M0 255c70-33 137-30 207-6 60-27 131-30 193-9v160H0Z" fill="#e7f3fd"/>
      ${pine(56, 200, 1.03, "#56859c")}${pine(22, 235, .72, "#6f9fb0")}${pine(350, 184, 1.18, "#4b7a93")}${pine(392, 226, .89, "#6798aa")}
      <path d="M0 326c81 14 125 9 196-3 76-13 136-17 204 2v75H0Z" fill="#f7fbff"/>
      <path d="M8 347c28 4 54 4 79 2m215 11c26-4 53-5 83 0" stroke="#c7deef" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M36 64h.1m39 15h.1m44-33h.1m171 99h.1m69-97h.1m27 85h.1m-352 64h.1m332 84h.1" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` },
    stars: { label: "Starry night", colours: ["#24224e", "#57448b"], art: () => `
      <path d="M352 51a36 36 0 1 0 3 62 34 34 0 0 1-3-62Z" fill="#ffe9b0"/>
      <path d="M-20 225C87 117 237 158 427 40v50C301 180 161 169-20 274Z" fill="#c298eb" opacity=".14"/>
      ${sparkle(58, 68, 10)}${sparkle(102, 119, 6, "#ded2ff")}${sparkle(155, 49, 6)}${sparkle(252, 65, 9, "#ded2ff")}${sparkle(366, 149, 8)}${sparkle(43, 182, 8)}${sparkle(373, 243, 6, "#ded2ff")}${sparkle(86, 228, 5)}
      <path d="M20 111h.1m16 20h.1m48-89h.1m118 37h.1m42-36h.1m45 83h.1m86-86h.1m10 141h.1m-53 19h.1M29 231h.1m76 24h.1m245 14h.1" stroke="#efe5ff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M0 321 61 268l45 34 69-57 69 61 57-42 99 52v84H0Z" fill="#3a325f"/>
      <path d="M0 352c74-19 153-10 216 0 62 9 122 7 184-10v58H0Z" fill="#2d294e"/>` },
  } },
  { label: "Christmas", options: {
    christmas: { label: "Christmas village", colours: ["#322a59", "#936780"], art: () => `
      <circle cx="332" cy="72" r="35" fill="#fce5ae"/>
      ${sparkle(59, 62, 11)}${sparkle(109, 98, 5)}${sparkle(284, 59, 7)}${sparkle(375, 121, 8)}
      <path d="M0 56q200 78 400 0" fill="none" stroke="#9a6c8c" stroke-width="2.5"/>
      ${[24, 61, 99, 140, 180, 220, 260, 299, 338, 376].map((x, i) => `<circle cx="${x}" cy="${95 - Math.round(((x - 200) / 32) ** 2)}" r="4.5" fill="${["#ffd083", "#ed8c98", "#a4e0c0"][i % 3]}"/>`).join("")}
      <path d="M0 255q91-35 201-6t199-16v167H0Z" fill="#a697bc"/>
      <path d="M0 320q105-47 200-9t200-13v102H0Z" fill="#f1e5ef"/>
      ${pine(50, 133, 1.55, "#286666")}${pine(344, 127, 1.7, "#2d6669")}
      <path d="M49 130l5 11 12 1-9 8 3 12-11-7-10 7 3-12-9-8 12-1Zm294-7 5 11 12 1-9 8 3 12-11-7-10 7 3-12-9-8 12-1Z" fill="#ffcf7d"/>
      <path d="M31 214q21 12 40 0m-53 30q32 15 67 1m236-32q24 12 47 0m-60 30q37 18 74 1" fill="none" stroke="#ffd589" stroke-width="4" stroke-linecap="round"/>
      <path d="M12 297h74v44H12Zm302 9h75v40h-75Z" fill="#a05c68"/><path d="m6 298 42-28 43 28Zm302 8 43-30 43 30Z" fill="#fdf2e6"/>
      <path d="M26 309h12v13H26Zm31 0h12v13H57Zm273 10h12v13h-12Zm29 0h12v13h-12Z" fill="#ffd175"/>
      <path d="M25 114h.1m54 26h.1m29 52h.1m268-26h.1m-54 19h.1m-259 93h.1m242-9h.1m68-69h.1" stroke="#fff5e7" stroke-width="4" stroke-linecap="round"/>` },
  } },
  { label: "Landmarks", options: {
    giza: { label: "Pyramids of Giza", colours: ["#e9a278", "#ffdfa2"], art: () => `
      <circle cx="77" cy="97" r="42" fill="#ffedac"/>
      <path d="M0 225c93-14 138-6 200-5 67 1 124-11 200 2v178H0Z" fill="#e4ab6f"/>
      <path d="m208 274 104-137 88 137Z" fill="#e9bb7c"/><path d="m312 137 88 137h-68Z" fill="#bb835c"/>
      <path d="m-23 297 128-174 114 174Z" fill="#f5ce8c"/><path d="m105 123 114 174h-91Z" fill="#cd9060"/>
      <path d="m73 168 35 1m-49 17 52 1m-69 21 72 1m-86 20 89 1m-108 26 112 1m155-72 42 1m-59 22 62 1m-83 25 87 1m-105 23 108 1" fill="none" stroke="#a67253" stroke-opacity=".36" stroke-width="2"/>
      <path d="M0 306c70-18 120-13 192-1 67 11 136 7 208-12v107H0Z" fill="#efb777"/>
      <path d="M0 359c67 4 132-16 201-18 75-3 123 17 199 15v44H0Z" fill="#f6cb87"/>
      <path d="M18 333c31-7 56-10 83-9m201 45c25 2 54 6 82 4" stroke="#d79b66" stroke-width="3" fill="none" stroke-linecap="round"/>` },
    colosseum: { label: "Colosseum", colours: ["#9a90cd", "#f6ba9f"], art: () => `
      <circle cx="327" cy="77" r="40" fill="#ffdeb1"/>
      <path d="M0 272c73-21 139-26 218-7 67-21 128-21 182-8v143H0Z" fill="#9f9295"/>
      <path d="M0 185c70-38 149-55 244-47l8 29 25 7 10 23 32 8 12 22c25 3 48 10 69 22v102H0Z" fill="#cc9779"/>
      <path d="M0 194c85-43 167-50 248-44m-248 86c91-29 182-36 288-26M0 279c122-20 251-22 400 0M0 321c113-10 254-12 400 1" fill="none" stroke="#edc6a6" stroke-width="8"/>
      <g fill="#77585e">
        ${[15, 48, 81, 114, 147, 180, 213].map((x, i) => colosseumArch(x, 195 - Math.min(i, 5) * 3, .72)).join("")}
        ${[13, 48, 83, 118, 153, 188, 223, 258, 293, 328, 363].map(x => colosseumArch(x, 245 + Math.abs(190 - x) * .06, .82)).join("")}
        ${[12, 49, 86, 123, 160, 197, 234, 271, 308, 345, 382].map(x => colosseumArch(x, 290 + Math.abs(190 - x) * .045, .9)).join("")}
      </g>
      <path d="M0 350c83-10 144-7 204-3 65 4 124 3 196-4v57H0Z" fill="#c4a38f"/>
      <path d="M15 375h62m250-6h50" stroke="#a88876" stroke-width="3"/>` },
    taj: { label: "Taj Mahal", colours: ["#b49acf", "#ffdcc8"], art: () => `
      <circle cx="325" cy="79" r="39" fill="#ffe9c8"/>
      <path d="M0 294c41-27 83-36 140-26h124c58-10 100 0 136 22v110H0Z" fill="#91aa98"/>
      <g transform="translate(-50 53) scale(.82)">
        <g fill="#fff0db" stroke="#bc94a3" stroke-width="2.5" stroke-linejoin="round">
          <path d="M91 292V211h49v-22h120v22h49v81Zm38-105c-11-26 6-46 33-64 17-11 30-23 38-38 8 15 21 27 38 38 27 18 44 38 33 64Z"/>
          <path d="M99 209c-4-12 3-20 17-29 14 9 21 17 17 29Zm168 0c-4-12 3-20 17-29 14 9 21 17 17 29Z"/>
          <path d="M84 289h232v15H84Z"/>
        </g>
        <path d="M178 289v-44c0-13 10-23 22-32 12 9 22 19 22 32v44Zm-70 0v-37c0-6 4-11 8-15 4 4 8 9 8 15v37Zm168 0v-37c0-6 4-11 8-15 4 4 8 9 8 15v37Z" fill="#b38ba4"/>
        <path d="M200 85V73" stroke="#bc94a3" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g fill="#fff0db" stroke="#bc94a3" stroke-width="2.5" stroke-linejoin="round">
        <path d="M16 302l5-128h18l5 128Zm293-25 5-101h14l5 101Zm38 26 5-142h18l5 142Z"/>
        <path d="M17 173c0-9 6-14 13-20 7 6 13 11 13 20Zm294 2c0-7 5-11 10-16 6 5 10 9 10 16Zm37-15c0-9 6-14 13-20 7 6 13 11 13 20Z"/>
      </g>
      <path d="M17 206h26m-28 42h30m265-37h22m16-18h26m-28 47h30" stroke="#bc94a3" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 316h400v84H0Z" fill="#a6b4a0"/><path d="M110 319h48l43 81H68Z" fill="#c3d6dc"/>
      <path d="M21 340h100m156 0h103m-372 31h86m211 0h89" stroke="#e3d4b8" stroke-width="4" stroke-linecap="round"/>` },
  } },
];

export const backgrounds = Object.assign({}, ...backgroundCategories.map(({ options }) => options));

export function backgroundArt(option, id) {
  const { colours, art } = backgrounds[option];
  if (!colours) return "";

  const [top, bottom] = colours;
  const gradient = bottom ? `<defs><linearGradient id="sky-${id}" x2="0" y2="1">
    <stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>
  </linearGradient></defs>` : "";
  const fill = bottom ? `url(#sky-${id})` : top;

  return `${gradient}<path fill="${fill}" d="M0 0h400v400H0Z"/>${art ? art(id) : ""}`;
}
