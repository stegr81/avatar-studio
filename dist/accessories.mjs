export const headwearColours = {
  navy: { label: "Navy", fill: "#465b78", shade: "#2f405b", light: "#8daac3", contrast: "#ffd287" },
  clay: { label: "Terracotta", fill: "#b96756", shade: "#82463e", light: "#edab91", contrast: "#fcf0bb" },
  pine: { label: "Pine green", fill: "#397969", shade: "#27564b", light: "#8cbd9f", contrast: "#ffc6ae" },
  sand: { label: "Sand", fill: "#c6a16c", shade: "#856549", light: "#f3d6a2", contrast: "#4c3856" },
  charcoal: { label: "Charcoal", fill: "#55535e", shade: "#373540", light: "#a7a2aa", contrast: "#f6c883" },
  plum: { label: "Plum", fill: "#82648c", shade: "#5a405f", light: "#c2a5cb", contrast: "#f8dda0" },
  cherry: { label: "Cherry", fill: "#bd5062", shade: "#853745", light: "#f4a293", contrast: "#f8eec5" },
  cream: { label: "Cream", fill: "#f1dfbb", shade: "#b09570", light: "#fff4db", contrast: "#563e5c" },
};

const cuffRibs = Array.from({ length: 13 }, (_, i) => {
  const x = 124 + i * (152 / 12);
  const y = 118 + Math.round(((x - 200) / 23) ** 2);
  return `M${x.toFixed(1)} ${y}v12`;
}).join("");

function knitHat({ fill, shade, light }, pomPom = false) {
  const pom = pomPom ? `<path d="M184 50c-4-3-5-9-2-13-2-5 2-10 6-11 2-5 8-7 12-5 4-2 10 0 12 5 5 1 8 6 6 11 3 4 2 10-2 13-7 7-25 7-32 0Z" fill="${light}"/>
    <path d="M187 42c3 5 10 7 16 6m-3-21 3 8m8 1-3 6" fill="none" stroke="${shade}" stroke-opacity=".36" stroke-width="2"/>` : "";

  return `${pom}<path d="M111 131c-4-27 3-47 18-62 16-16 42-24 71-24s55 8 71 24c15 15 22 35 18 62Z" fill="${fill}"/>
    <path d="M129 115c-1-21 6-39 20-53m16 49c0-24 8-44 21-60m14 59V49m15 61c0-24-6-44-17-60m36 60c0-22-7-42-20-56m56 61c1-20-6-38-19-51" fill="none" stroke="${light}" stroke-width="2" stroke-opacity=".36"/>
    <path d="M111 118c20-8 50-12 89-12s69 4 89 12l1 19c0 7-5 11-11 9-20-6-44-10-79-10s-59 4-79 10c-6 2-11-2-11-9Z" fill="${shade}"/>
    <path d="M114 117c21-7 49-11 86-11s65 4 86 11v16c-25-6-53-9-86-9s-61 3-86 9Z" fill="${fill}"/>
    <path d="${cuffRibs}" fill="none" stroke="${light}" stroke-width="2" stroke-opacity=".62"/>`;
}

export const headwear = {
  none: { label: "None" },
  beanie: { label: "Knit beanie", art: knitHat },
  pomPom: { label: "Pom-pom hat", art: colours => knitHat(colours, true) },
  cap: { label: "Baseball cap", art: ({ fill, shade, light }) => `
    <path d="M111 141v-12c0-43 30-72 78-75 43-3 76 16 91 47 5 10 8 23 8 35l-43 6-56-6-73 13Z" fill="${fill}"/>
    <path d="M113 131c18-5 43-9 69-10 28-1 52-1 68 3 9 2 14 5 17 11l-29 10c-37-6-94-4-126 3Z" fill="${shade}"/>
    <path d="M130 123c3-35 25-60 58-68m-3 64c2-23 9-44 18-62m3 0c28 8 44 30 50 56" fill="none" stroke="${light}" stroke-opacity=".62" stroke-width="2.3"/>
    <ellipse cx="194" cy="54" rx="8" ry="3.6" fill="${shade}"/>
    <circle cx="224" cy="99" r="3" fill="${shade}"/>
    <path d="M174 133c24-9 55-15 90-17 26-1 57 7 57 20 0 9-17 14-43 13l-39-4c-14-2-36-2-53 0-9 1-16-4-12-12Z" fill="${shade}"/>
    <path d="M178 132c27-9 57-15 86-15 24 0 44 5 52 11 9 8-10 12-35 11-33-2-60-3-91 0-7 1-11-2-12-7Z" fill="${fill}"/>
    <path d="M231 130c30-5 56-5 74-1" fill="none" stroke="${light}" stroke-width="2.5" stroke-opacity=".75"/>` },
  bucket: { label: "Bucket hat", art: ({ fill, shade, light }) => `
    <path d="M118 118l12-56c3-12 11-18 23-21 26-5 68-5 94 0 12 3 20 9 23 21l12 56Z" fill="${fill}"/>
    <path d="M124 94c45-7 107-7 152 0l6 23c-57-9-107-9-164 0Z" fill="${shade}"/>
    <path d="M117 107c46-10 120-10 166 0l32 23c7 5 7 12-1 16-9 4-23 4-37 2-27-5-51-12-77-12s-50 7-77 12c-14 2-28 2-37-2-8-4-8-11-1-16Z" fill="${shade}"/>
    <path d="M117 107c46-10 120-10 166 0l32 23c4 3 5 7-1 9-14 4-33 1-55-4-37-10-81-10-118 0-22 5-41 8-55 4-6-2-5-6-1-9Z" fill="${fill}"/>
    <path d="M92 133c38 0 69-14 108-14s70 14 108 14m-175-38q67-9 134 0" fill="none" stroke="${light}" stroke-width="2.3" stroke-opacity=".77"/>` },
  earflap: { label: "Earflap hat", viewBox: "90 17 220 251", art: ({ fill, shade, light, contrast }) => `
    <path d="M185 49c-6-4-7-11-2-15-2-6 2-11 8-11 4-6 14-6 18 0 6 0 10 5 8 11 5 4 4 11-2 15-7 6-23 6-30 0Z" fill="${contrast}"/>
    <path d="M104 161c0-71 36-117 96-117s96 46 96 117v26c0 26-11 42-25 39-10-2-13-14-13-28v-60c-18-4-37-6-58-6s-40 2-58 6v60c0 14-3 26-13 28-14 3-25-13-25-39Z" fill="${fill}"/>
    <path d="M111 131c20-12 50-20 89-20s69 8 89 20l4 21c-24-14-55-22-93-22s-69 8-93 22Z" fill="${shade}"/>
    <path d="m125 133 10-12 12 5m10-3 12-11 12 7m9-1 10-10 10 10m9 1 12-7 12 11m10 3 12-5 10 12" fill="none" stroke="${light}" stroke-width="3.4"/>
    <path d="M112 161v25c0 20 6 32 14 34m162-59v25c0 20-6 32-14 34" fill="none" stroke="${light}" stroke-width="2.8" stroke-opacity=".6"/>
    <path d="M126 224v26m148-26v26" stroke="${shade}" stroke-width="3.4"/><circle cx="126" cy="253" r="7" fill="${light}"/><circle cx="274" cy="253" r="7" fill="${light}"/>` },
  flatCap: { label: "Flat cap", art: ({ fill, shade, light }) => `
    <path d="M107 129c-2-21 8-42 29-55 25-16 65-20 97-12 32 8 51 30 58 49 4 11 2 22-3 30l-45 4-57-7c-34 0-51 3-71 7Z" fill="${fill}"/>
    <path d="M117 124c44-13 100-14 158-9m-115-45c-10 13-12 30-11 48m19-46c24 7 42 18 53 34" fill="none" stroke="${light}" stroke-width="2.4" stroke-opacity=".7"/>
    <path d="M107 132c40-13 104-16 159-12 17 1 32 8 38 16 5 6 0 13-9 14-22 3-57-9-93-9-29 0-62 3-82 9-9 3-15-5-13-18Z" fill="${shade}"/>
    <path d="M202 128c44-4 80 4 92 11" fill="none" stroke="${light}" stroke-width="2.1" stroke-opacity=".56"/>` },
  beret: { label: "Beret", art: ({ fill, shade, light }) => `
    <path d="M110 138c-13-5-21-15-21-29 1-34 44-56 105-57 41-1 85 14 101 36 12 16 13 39-3 53-15 7-32-1-48-4-34-8-78-9-134 1Z" fill="${fill}"/>
    <path d="M100 108c26-22 56-34 100-36 36-2 69 6 90 23" fill="none" stroke="${light}" stroke-width="3.1" stroke-opacity=".51"/>
    <path d="M110 135c21-9 50-15 88-16 42-1 76 6 98 14l-8 15c-27-10-62-15-90-14-33 1-62 5-83 13Z" fill="${shade}"/>
    <path d="M200 54c-1-6-3-9-8-12" fill="none" stroke="${shade}" stroke-width="5"/>` },
  fedora: { label: "Fedora", art: ({ fill, shade, light }) => `
    <path d="M119 119c7-18 7-39 15-57 7-15 20-19 37-14 11 3 19 8 29 8s18-5 29-8c17-5 30-1 37 14 8 18 8 39 15 57Z" fill="${fill}"/>
    <path d="M138 67c13-12 24-13 37-9m50 0c13-4 24-3 37 9" fill="none" stroke="${light}" stroke-width="3" stroke-opacity=".75"/>
    <path d="M122 99q78 13 156 0l4 25H118Z" fill="${shade}"/>
    <path d="M115 107c-24 2-48 7-46 21 4 17 30 24 62 20 27-3 45-12 69-12s42 9 69 12c32 4 58-3 62-20 2-14-22-19-46-21-18 13-46 16-85 16s-67-3-85-16Z" fill="${fill}"/>
    <path d="M74 127c13 7 40 14 68 7m116 0c28 7 55 0 68-7" fill="none" stroke="${shade}" stroke-width="3" stroke-opacity=".7"/>` },
  sunHat: { label: "Wide-brim sun hat", art: ({ fill, shade, light }) => `
    <path d="M120 111c1-36 28-56 80-56s79 20 80 56Z" fill="${fill}"/>
    <path d="M125 95q75 11 150 0l7 25H118Z" fill="${shade}"/>
    <path d="M102 105c-23 0-48 7-52 19-5 14 16 25 52 23 34-2 64-11 98-11s64 9 98 11c36 2 57-9 52-23-4-12-29-19-52-19-29 12-61 16-98 16s-69-4-98-16Z" fill="${fill}"/>
    <path d="M58 130c30 11 72 1 98-3 25-4 63-4 88 0 26 4 68 14 98 3M140 77c11-8 31-14 60-14s49 6 60 14" fill="none" stroke="${light}" stroke-opacity=".85" stroke-width="3"/>
    <path d="M238 115c6-10 19-14 29-11-3 8-9 12-19 14 9 1 14 6 13 13-9-1-18-5-23-10l-5 8c-6 1-9-3-8-8 1-6 7-8 13-6Z" fill="${shade}"/>` },
  ushanka: { label: "Ushanka", viewBox: "85 35 230 202", art: ({ fill, shade, light }) => `
    <path d="M102 148v-17c0-55 41-86 98-86s98 31 98 86v17Z" fill="${fill}"/>
    <path d="M111 118c-9 5-16 19-16 32l4 47c2 18 18 29 30 18 5-5 6-16 6-25v-53Zm178 0c9 5 16 19 16 32l-4 47c-2 18-18 29-30 18-5-5-6-16-6-25v-53Z" fill="${shade}"/>
    <path d="M119 142c-10-6-12-19-8-30-3-11 5-22 17-23 7-9 17-12 28-9 11-7 23-9 35-7 12-3 28-2 39 3 15-1 28 1 36 10 14 2 22 13 20 26 5 10 2 24-7 30Z" fill="${light}"/>
    <path d="M132 111l7-5m14 12 10-7m19-13 8-5m18 27 9-7m23-12 10-4m9 22 8-5m-155 41 5 7m-5 20 5 8m171-35-5 7m5 20-5 8" fill="none" stroke="${fill}" stroke-width="3" opacity=".7"/>` },
  tiara: { label: "Tiara", open: true, viewBox: "104 58 192 79", art: ({ fill, light }) => `
    <path d="M119 111q25-23 44-11l17-21 20-15 20 15 17 21q19-12 44 11l-8 14q-73-19-146 0Z" fill="#e2ac63" stroke="#fff0be" stroke-width="3"/>
    <path d="m200 75 13 18-13 18-13-18Z" fill="${light}" stroke="${fill}" stroke-width="3"/><path d="m156 103 6 7-6 7-6-7Zm88 0 6 7-6 7-6-7Z" fill="${fill}"/>` },
  crown: { label: "Crown", open: true, viewBox: "90 43 220 102", art: ({ fill, light }) => `
    <path d="m105 71 44 26 23-38 28 34 28-34 23 38 44-26-18 61q-77-12-154 0Z" fill="#e2ad58" stroke="#9b6843" stroke-width="3"/>
    <path d="M123 120q77-13 154 0v12q-77-12-154 0Z" fill="#f9d98a"/><path d="m200 98 11 13-11 11-11-11Z" fill="${fill}"/><circle cx="153" cy="115" r="5" fill="${light}"/><circle cx="247" cy="115" r="5" fill="${light}"/>` },
  antlers: { label: "Christmas antlers", open: true, viewBox: "76 15 248 129", art: ({ fill, light }) => `
    <path d="M124 115q34-33 76-33t76 33" fill="none" stroke="${fill}" stroke-width="15"/>
    <path d="M150 89c-9-22-23-30-42-45m25 13-5-31m3 35-34 1m46 12 9-30m98 45c9-22 23-30 42-45m-25 13 5-31m-3 35 34 1m-46 12-9-30" stroke="#a46849" stroke-width="10" fill="none"/>
    <path d="M195 81q-23-19-23 4 0 10 25 2m8-6q23-19 23 4 0 10-25 2" fill="${light}"/><circle cx="200" cy="85" r="7" fill="#e26367"/>` },
  santa: { label: "Santa hat", viewBox: "94 20 245 147", art: ({ fill, shade }) => `
    <path d="M110 133c4-42 26-76 58-91 42-19 88-6 118 19 16 13 24 35 29 53l-20 9c-7-11-15-18-26-21l10 33Z" fill="${fill}"/>
    <path d="M237 48q-7 22 32 54l9 24-23 5c-22-31-30-55-18-83Z" fill="${shade}"/>
    <path d="M109 122c51-16 118-16 164-3 11 3 16 10 13 20-2 9-9 12-16 10-44-13-105-13-154 1-11 3-18-3-19-12-1-7 4-13 12-16Z" fill="#fff2dc"/><circle cx="308" cy="119" r="21" fill="#fff2dc"/>
    <path d="M113 137q79-19 156 0m30-26q3 15 15 13" stroke="#e1c3a9" stroke-width="2.5" fill="none"/>` },
};

const lettering = (first, second = "") => `<rect x="157" y="345" width="86" height="43" rx="16" fill="#fff4db" stroke="none"/>
  <g fill="#34465d" stroke="none" font-family="sans-serif" font-weight="800" text-anchor="middle">
    <text x="200" y="${second ? 363 : 373}" font-size="${second ? 13 : 22}">${first}</text>
    ${second ? `<text x="200" y="379" font-size="13">${second}</text>` : ""}</g>`;

export const shirtGraphics = {
  hola: { label: "Hola!", art: lettering("HOLA!") },
  hello: { label: "Hello!", art: lettering("HELLO!") },
  goodVibes: { label: "Good vibes", art: lettering("GOOD", "VIBES") },
  curious: { label: "Stay curious", art: lettering("STAY", "CURIOUS") },
  mountain: { label: "Mountain badge", art: `<circle cx="200" cy="366" r="23" fill="#ffe4ae" stroke="none"/><path d="m177 380 15-22 8 11 8-16 15 27Z" fill="#3f776b" stroke="none"/><path d="m188 364 4-6 4 6m9-5 3-6 5 8" stroke="#fff2dc" stroke-width="3" fill="none"/>` },
  orbit: { label: "Ringed planet", art: `<circle cx="200" cy="366" r="16" fill="#f3a892" stroke="none"/><ellipse cx="200" cy="366" rx="28" ry="8" transform="rotate(-24 200 366)" stroke="#fff1c8" stroke-width="3" fill="none"/><circle cx="223" cy="350" r="3" fill="#fff1c8" stroke="none"/>` },
  cat: { label: "Cat badge", art: `<path d="M180 374q-4-12 2-24l13 8h10l13-8q6 13 2 24-2 12-20 12t-20-12Z" fill="#fce1ab" stroke="none"/><path d="M189 368h.1m22 0h.1m-14 5 3 3 3-3" stroke="#513c52" stroke-width="3" fill="none"/>` },
};

export const foregrounds = {
  none: { label: "None", art: "" },
  laptop: { label: "Laptop", art: `
    <path d="M59 382h282l23 13H36Z" fill="#3e446d"/>
    <path d="M72 300h256c10 0 15 6 14 14l-14 79H72l-14-79c-1-8 4-14 14-14Z" fill="#717ba9"/>
    <path d="M66 309h268l-1 7H67Z" fill="#9eaad3"/>
    <rect x="36" y="392" width="328" height="12" rx="4" fill="#515b89"/>
    <circle cx="200" cy="350" r="13" fill="#dde4f7"/>
    <path d="m194 350 4 4 8-9" fill="none" stroke="#717ba9" stroke-width="2.8"/>` },
  mug: { label: "Coffee mug", art: `
    <path d="M239 336c22-11 42-2 44 15 3 20-16 34-39 31m3-35c12-6 22-3 23 7 1 9-9 16-22 16" fill="#a8544e" fill-rule="evenodd"/>
    <path d="M153 326h97l-6 57c-1 12-12 21-25 21h-34c-14 0-24-9-25-21Z" fill="#e18773"/>
    <ellipse cx="202" cy="326" rx="48.5" ry="10.5" fill="#f6ae97"/>
    <ellipse cx="202" cy="327" rx="39" ry="6" fill="#493139"/>
    <path d="M193 369c-11-12-1-18 8-11 9-7 19-1 8 11l-8 8Z" fill="#fce1c8"/>` },
  book: { label: "Open book", art: `
    <path d="M81 320c32-8 79-9 119 15 40-24 87-23 119-15l17 84H64Z" fill="#465c67"/>
    <path d="M86 315c34-10 80-7 114 17v66c-35-24-84-25-124-16Zm228 0c-34-10-80-7-114 17v66c35-24 84-25 124-16Z" fill="#f6e7c9"/>
    <path d="M97 331c25-5 57-3 83 9m-86 7c29-5 61-2 86 9m-87 7c29-5 62 0 87 9m123-41c-25-5-57-3-83 9m86 7c-29-5-61-2-86 9m87 7c-29-5-62 0-87 9" fill="none" stroke="#b49d89" stroke-width="2.4"/>` },
  mic: { label: "Microphone", art: `
    <path d="M267 314v60c0 9-7 16-16 16h-9v13h87v-13h-17c-8 0-16-7-16-16v-60Z" fill="#5a637e"/>
    <rect x="250" y="258" width="63" height="101" rx="31" fill="#4a526f"/>
    <rect x="257" y="265" width="49" height="68" rx="24" fill="#9baac7"/>
    <path d="M265 289h33m-37 10h41m-39 10h37m-31 10h26" stroke="#556181" stroke-width="2.7"/>
    <path d="M240 319v15a41.5 41.5 0 0 0 83 0v-15" fill="none" stroke="#7d8bac" stroke-width="5"/>
    <circle cx="281.5" cy="345" r="3.4" fill="#ffc995"/>` },
};
