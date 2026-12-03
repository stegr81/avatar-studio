import { backgroundCategories, backgrounds } from "./backgrounds.mjs";
import { foregrounds, headwear, headwearColours, shirtGraphics } from "./accessories.mjs";
import { periodHair, periodOutfits } from "./periods.mjs";
import { animeFaces, animeHair, animeHairLabels, animeOutfitLabels, animeOutfits } from "./anime.mjs";
import { ageRange } from "./age.mjs";
import { sitcomEyes, sitcomFaces, sitcomHair, sitcomMouths, sitcomOutfits } from "./sitcom.mjs";
import { comicEyes, comicFaces, comicHair, comicMouths, comicOutfits } from "./comic.mjs";

// Option IDs describe traits so future style packs can redraw the same choices.
export const sexes = {
  female: { label: "Female" },
  male: { label: "Male" },
};

export const faces = {
  oval: {
    label: "Oval",
    hatFit: { female: { crown: 81, halfWidth: 74.5 }, male: { crown: 74, halfWidth: 79.5 } },
    art: "M200 81c-49 0-77 29-77 73v24c0 47 32 83 77 83s77-36 77-83v-24c0-44-28-73-77-73Z",
    maleArt: "M200 74c-50 0-81 30-81 77v30c0 26 9 49 25 64 14 14 32 22 56 22s42-8 56-22c16-15 25-38 25-64v-30c0-47-31-77-81-77Z",
  },
  round: {
    label: "Round",
    hatFit: { female: { crown: 88, halfWidth: 80 }, male: { crown: 79, halfWidth: 83 } },
    art: "M200 88c-51 0-88 31-88 85 0 53 37 79 88 79s88-26 88-79c0-54-37-85-88-85Z",
    maleArt: "M200 79c-55 0-88 35-88 87v16c0 50 37 77 88 77s88-27 88-77v-16c0-52-33-87-88-87Z",
  },
  square: {
    label: "Square",
    hatFit: { female: { crown: 82, halfWidth: 76 }, male: { crown: 78, halfWidth: 80.5 } },
    art: "M200 82c-48 0-78 25-78 70v47c0 37 22 61 59 63h38c37-2 59-26 59-63v-47c0-45-30-70-78-70Z",
    maleArt: "M200 78c-51 0-82 26-82 73v48c0 21 7 37 21 50 13 12 28 19 50 20h22c22-1 37-8 50-20 14-13 21-29 21-50v-48c0-47-31-73-82-73Z",
  },
  heart: {
    label: "Heart",
    hatFit: { female: { crown: 79, halfWidth: 82 }, male: { crown: 74, halfWidth: 85 } },
    art: "M200 79c-52 0-85 30-85 78 0 36 15 58 42 79 17 13 28 27 43 27s26-14 43-27c27-21 42-43 42-79 0-48-33-78-85-78Z",
    maleArt: "M200 74c-53 0-87 32-87 78 0 42 16 64 42 84 17 13 27 32 45 32s28-19 45-32c26-20 42-42 42-84 0-46-34-78-87-78Z",
  },
  long: {
    label: "Long",
    hatFit: { female: { crown: 73, halfWidth: 69 }, male: { crown: 66, halfWidth: 71 } },
    art: "M200 73c-45 0-71 34-72 87l-1 31c0 28 10 51 37 76 11 10 24 15 36 15s25-5 36-15c27-25 37-48 37-76l-1-31c-1-53-27-87-72-87Z",
    maleArt: "M200 66c-46 0-73 36-73 89v50c0 30 12 50 33 65 12 8 24 13 40 13s28-5 40-13c21-15 33-35 33-65v-50c0-53-27-89-73-89Z",
  },
  diamond: {
    label: "Diamond",
    hatFit: { female: { crown: 76, halfWidth: 72.5 }, male: { crown: 73, halfWidth: 75.5 } },
    art: "M200 76c-43 0-68 29-75 69-4 22-15 30-15 43 0 23 28 38 51 56 15 12 26 27 39 27s24-15 39-27c23-18 51-33 51-56 0-13-11-21-15-43-7-40-32-69-75-69Z",
    maleArt: "M200 73c-46 0-71 28-77 67-4 23-15 35-15 48 0 25 28 41 50 59 15 12 27 28 42 28s27-16 42-28c22-18 50-34 50-59 0-13-11-25-15-48-6-39-31-67-77-67Z",
  },
};

export const skins = {
  porcelain: { label: "Porcelain", fill: "#f8d9c4", shade: "#d88c7c" },
  peach: { label: "Peach", fill: "#edb898", shade: "#bb6b60" },
  honey: { label: "Honey", fill: "#d99a6e", shade: "#a65847" },
  caramel: { label: "Caramel", fill: "#b9754e", shade: "#884739" },
  chestnut: { label: "Chestnut", fill: "#91563f", shade: "#65382e" },
  espresso: { label: "Espresso", fill: "#653d36", shade: "#482925" },
};

export const hairColours = {
  plum: { label: "Dark plum", fill: "#3b263e" },
  black: { label: "Soft black", fill: "#292534" },
  brown: { label: "Dark brown", fill: "#623b32" },
  copper: { label: "Copper", fill: "#ab4f38" },
  gold: { label: "Golden blond", fill: "#e7ae5e" },
  lilac: { label: "Lilac", fill: "#a47add" },
  grey: { label: "Grey", fill: "#8b8994" },
};

const everydayHair = {
  bob: {
    label: "Side-swept bob",
    back: "M107 124c-3-50 34-89 88-89 62 0 98 39 98 101v62c0 31 10 40 16 49-21 17-58 20-80 6h-58c-26 13-63 8-80-8 11-11 16-30 16-52Z",
    front: "M109 167c-10-15-12-40-7-63 8-40 44-66 74-67 18-12 43-13 66-3 39 15 57 49 56 83-1 24-6 43-15 58l-12-22c-27-14-47-32-60-59-16 32-56 52-93 58l-4 21Z",
    detail: "M117 114c5-34 32-55 58-59m55-7c19 6 36 22 43 42",
  },
  crop: {
    label: "Swept crop",
    front: "M116 174c-9-11-11-30-11-47 0-28 0-48 16-65 9-10 25-15 38-13 23-18 59-25 92-9 19 8 30 24 31 39 17 10 20 36 15 57-3 14-8 27-15 38l-10-3-4-42c-28-5-52-18-69-38-18 23-47 35-70 37l-4 43Z",
    detail: "M144 83c24-27 59-38 91-27m-103 43 10-10",
  },
  curls: {
    label: "Cloud curls",
    front: "M116 174c-17-1-27-14-23-27-11-8-12-23-4-32-6-15 1-30 15-35 1-15 13-25 28-24 6-14 20-20 35-15 11-13 26-16 41-8 14-9 31-4 39 8 16-3 30 5 34 20 15 2 24 13 23 26 12 6 16 21 10 31 7 13 2 27-9 33 2 15-9 25-21 24l-9-22c-11 1-21-5-23-16-12 3-24-4-26-14-10 9-24 9-35 1-9 10-22 13-34 8-6 11-17 14-28 11l-8 30Z",
    detail: "M111 107c4-6 11-9 19-6m13-27c4-8 14-12 22-8m34-12c6-4 14-4 20 1m37 20c9-2 17 3 20 11",
  },
  bun: {
    label: "Top bun",
    back: "M161 65c-9-19 2-42 21-48l8-8 6 5c21-2 41 14 42 32 1 7-1 15-5 21Z",
    front: "M117 175c-9-19-13-37-11-52 1-25 12-47 32-60 16-10 37-16 62-16 30 0 56 9 72 25 19 17 26 40 22 64-2 16-7 29-13 39l-10-2-3-23c-13-6-22-20-25-39-14 7-34 11-51 11s-38-4-52-11c-2 14-6 25-12 36l-3 24Z",
    detail: "M127 112c7-23 29-40 53-45m39-1c18 3 33 11 42 22",
  },
  buzz: { label: "Buzz cut" },
  sidePart: {
    label: "Side part",
    front: "M114 171c-8-21-12-41-9-60 3-20 12-34 27-44-2-11 0-23 8-33 14 12 38 13 64 9 41-7 71 6 84 30 17 13 18 55-7 98l-9-5 1-33c-18-8-31-19-37-36-28 28-63 39-106 32l-4 37Z",
    detail: "M145 69c23 10 46 6 68 1 15-3 29-3 40 1m-88 21c20 2 41-4 58-8m23 10c12 7 24 17 30 29",
  },
  shortCoils: {
    label: "Short coils",
    front: "M114 168c-9-12-14-29-12-49-6-11 0-23 9-28-1-13 9-22 20-23 5-13 19-18 30-12 8-12 22-16 35-9 10-8 25-7 34 2 13-5 26 2 30 13 14-1 24 8 25 20 11 5 17 17 13 29 3 21-2 40-12 56l-12-2-3-31c-13 3-23-1-28-11-13 5-28 3-37-5-11 7-24 7-35 0-9 8-22 11-37 7l-6 40Z",
    detail: "M121 105q9-14 18-4m12-22q10-10 20-1m17-11q10-6 21 1m17 6q12-5 20 6m13 12q11-1 16 9m-124 10q8-6 16-2m49-5q8-5 16 0",
  },
  waves: {
    label: "Long waves",
    back: "M100 113c3-52 48-82 100-82s96 30 100 82c3 25-5 50-1 73 4 20 18 34 18 53 0 18-10 31 1 54-27 22-64 17-94 3h-48c-30 14-67 19-94-3 10-23 0-36 0-54 0-19 14-33 18-53 4-23-4-48 0-73Z",
    front: "M112 231c-15-30-18-69-14-105 6-57 40-96 101-96 57 0 95 38 103 94 5 36 1 80-15 110l-12-8c9-30 7-55-5-78-25-6-50-27-71-63-20 36-46 57-69 63-12 25-14 51-5 78Z",
    detail: "M108 278c-1-15 7-23 7-38m177 38c1-15-7-23-7-38M120 126c8-34 27-61 61-71m38 0c34 10 53 37 61 71",
  },
  bald: { label: "Bald" },
};

const animeOnlyHair = Object.fromEntries(Object.entries(animeHairLabels).map(([id, label]) => [id, { ...animeHair[id], label }]));
export const hair = { ...everydayHair, ...periodHair, ...animeOnlyHair };

export function hairstylesFor(outfit) {
  return periodOutfits[outfit]?.hairstyles ?? Object.keys(everydayHair);
}

const moustache = `<path d="M200 210c-8-4-16-2-23 2-5 3-10 5-17 4 5 9 15 10 25 7l15-4 15 4c10 3 20 2 25-7-7 1-12-1-17-4-7-4-15-6-23-2Z"/>`;

export const facialHair = {
  none: { label: "Clean-shaven", art: "" },
  moustache: { label: "Moustache", art: moustache },
  stubble: {
    label: "Stubble",
    art: `<path d="M136 192q8 22 29 37m-27-25q12 24 32 35m-25-18q14 19 33 26m-20-12q18 16 35 19m14 0q17-3 35-19m-20 12q19-7 33-26m-25 18q20-11 32-35m-27 25q21-15 29-37m-83 56q19 5 38 0m-48-33q13-5 20-4m18 0q7-1 20 4" fill="none" stroke="currentColor" stroke-opacity=".85" stroke-width="3.2" stroke-dasharray=".4 5.2"/>`,
  },
  goatee: {
    label: "Goatee",
    art: `${moustache}<path d="M176 232c3 12 10 16 24 16s21-4 24-16c4 18-6 33-24 35-18-2-28-17-24-35Z"/>`,
  },
  short: {
    label: "Short beard",
    art: `<path fill-rule="evenodd" d="M128 179c4 22 16 39 35 43 9-1 13-13 25-14 4 0 8 1 12 3 4-2 8-3 12-3 12 1 16 13 25 14 19-4 31-21 35-43 9 24-2 53-20 71-14 16-30 23-52 23s-38-7-52-23c-18-18-29-47-20-71Zm45 48c2-7 10-9 27-9s25 2 27 9c5 13-6 24-13 24-5 0-8-5-14-5s-9 5-14 5c-7 0-18-11-13-24Z"/>`,
  },
  full: {
    label: "Full beard",
    art: `${moustache}<path d="M129 178c7 19 18 28 32 37 7 4 12 12 18 20 5 7 11 10 21 10s16-3 21-10c6-8 11-16 18-20 14-9 25-18 32-37 9 23 3 48-7 69-14 27-38 44-64 47-26-3-50-20-64-47-10-21-16-46-7-69Z"/><path d="M155 250c7 13 15 22 26 27m64-27c-7 13-15 22-26 27" fill="none" stroke="#fff" stroke-opacity=".23" stroke-width="2.3"/>`,
  },
};

export const eyes = {
  bright: {
    label: "Bright",
    art: `<g fill="currentColor" stroke="none"><ellipse cx="164" cy="173" rx="8.4" ry="9.2"/><ellipse cx="236" cy="173" rx="8.4" ry="9.2"/></g>
      <path d="M162 170h.1m72 0h.1" stroke="#fff8ef" stroke-width="2.6"/>`,
  },
  happy: { label: "Happy", art: `<path d="M146 174c10-16 26-16 36-2m36 0c10-14 26-14 36 2M147 169l-4-4m110 4 4-4"/>` },
  calm: {
    label: "Calm",
    art: `<path fill="#fff8ef" d="M144 170c11-5 27-6 38 0-4 7-11 11-19 11-7 0-14-4-19-11Zm74 0c11-6 27-5 38 0-5 7-12 11-19 11-8 0-15-4-19-11Z"/>
      <path fill="currentColor" stroke="none" d="M157 168h13c0 6-3 10-6 10s-7-4-7-10Zm73 0h13c0 6-4 10-7 10s-6-4-6-10Z"/>`,
  },
  wide: {
    label: "Wide",
    art: `<ellipse cx="164" cy="171" rx="15" ry="13" fill="#fff8ef"/><ellipse cx="236" cy="171" rx="15" ry="13" fill="#fff8ef"/>
      <circle cx="165" cy="171" r="6.5" fill="currentColor" stroke="none"/><circle cx="235" cy="171" r="6.5" fill="currentColor" stroke="none"/>`,
  },
};

export const mouths = {
  grin: { label: "Grin", art: `<path fill="#613a44" stroke="none" d="M174 221c4-2 10 1 26 1s22-3 26-1c0 14-10 24-26 24s-26-10-26-24Z"/>
    <path fill="#fff5e9" stroke="none" d="M177 222q23 4 46 0-1 5-5 8h-36q-4-3-5-8Z"/><path fill="#dc8292" stroke="none" d="M188 239q12-7 24 0-5 4-12 4t-12-4Z"/>` },
  smile: { label: "Smile", art: `<path d="M181 224c8 13 29 14 39 0m-24 12h8"/><path d="m178 224 5-3m34 0 5 3" stroke-width="1.8"/>` },
  neutral: { label: "Neutral", art: `<path d="M185 228c10-3 20-3 30 0m-20 8h10"/>` },
  surprised: { label: "Surprised", art: `<path fill="#5c303d" d="M191 228c0-5 4-9 9-9s9 4 9 9-4 10-9 10-9-5-9-10Z"/><path d="M196 234c2-2 6-2 8 0" stroke="#ec9b9c" stroke-width="2.2"/>` },
  smirk: { label: "Smirk", art: `<path d="M180 227c10 5 28 5 40-5m-4 0q4-3 7 0"/><path d="M198 238q6 0 9-2" opacity=".48"/>` },
};

const eyeOptions = { ...eyes, deadpan: { label: "Deadpan" }, sideEye: { label: "Side-eye" } };
const mouthOptions = { ...mouths, awkwardGrin: { label: "Awkward grin" } };

export const glasses = {
  none: { label: "None", art: "" },
  round: { label: "Round", art: `<path d="M123 162l13 6m128 0 13-6m-91 5c8-7 20-7 28 0"/><circle cx="161" cy="174" r="23"/><circle cx="239" cy="174" r="23"/>` },
  square: { label: "Square", art: `<path d="M122 162l13 5m130 0 13-5m-89 5c6-6 16-6 22 0m-70-11h39c5 0 9 4 9 9l-3 19c-1 5-5 8-9 8h-30c-5 0-9-3-10-8l-4-18c-1-5 3-10 8-10Zm79 0h39c5 0 9 5 8 10l-4 18c-1 5-5 8-10 8h-30c-4 0-8-3-9-8l-3-19c0-5 4-9 9-9Z"/>` },
};

export const outfitColours = {
  teal: { label: "Teal", fill: "#3a9285" },
  violet: { label: "Violet", fill: "#9771e2" },
  paprika: { label: "Paprika", fill: "#df7359" },
  yellow: { label: "Marigold", fill: "#e4ad48" },
  navy: { label: "Navy", fill: "#4b648e" },
  rose: { label: "Rose", fill: "#d680a1" },
};

const hoodieBody = `<path fill="var(--fabric)" d="M160 276c-5-10-12-12-20-5-10 8-17 20-17 28 0 12 35 26 77 31 42-5 77-19 77-31 0-8-7-20-17-28-8-7-15-5-20 5-7 11-22 25-40 25s-33-14-40-25Z"/>`;

const everydayOutfits = {
  jacket: {
    label: "Jacket",
    art: `<path fill="#fcdfb1" d="M153 276c11 19 28 30 47 30s36-11 47-30l18 22-13 108H148l-13-108Z"/>
      <path d="M150 279c13 33 26 74 31 127m69-127c-13 33-26 74-31 127" stroke-width="2.6"/>
      <path fill="var(--fabric)" d="m153 275-25 12-10 34 21-3-11 22 42 66h11c-4-50-16-93-28-131Zm94 0 25 12 10 34-21-3 11 22-42 66h-11c4-50 16-93 28-131Z"/>
      <path d="m276 345 16-5m-168 5-16-5" opacity=".45"/>`,
  },
  tee: {
    label: "T-shirt",
    art: `<path fill="var(--fabric)" d="M163 277c9 18 22 27 37 27s28-9 37-27l12 4c-9 23-27 36-49 36s-40-13-49-36Z"/>
      <path d="m111 331 9 76m169-76-9 76" opacity=".45"/>`,
  },
  hoodie: {
    label: "Hoodie",
    art: `${hoodieBody}<path d="M176 325v24m48-24v24m-48-5v7m48-7v7"/>`,
  },
  collared: {
    label: "Collared shirt",
    art: `<path d="M200 313v93"/><path fill="var(--fabric)" d="m161 271-22 13 16 42 29-22Zm78 0 22 13-16 42-29-22Z"/>
      <circle cx="209" cy="337" r="2"/><circle cx="209" cy="357" r="2"/><circle cx="209" cy="377" r="2"/>`,
  },
};

everydayOutfits.graphicTee = { ...everydayOutfits.tee, label: "Graphic T-shirt", graphic: true };
everydayOutfits.graphicHoodie = { label: "Graphic hoodie", graphic: true, art: `${hoodieBody}<path d="M176 325v15m48-15v15"/>` };
const animeOnlyOutfits = Object.fromEntries(Object.entries(animeOutfitLabels).map(([id, label]) => [id, { label, animeOnly: true }]));
const clothingOptions = { ...everydayOutfits, ...animeOnlyOutfits, ...sitcomOutfits, ...comicOutfits };
export const outfits = { ...clothingOptions, ...periodOutfits };

export const stylePacks = {
  pixel: { label: "Pixel Art" },
  everyday: { label: "Everyday" },
  period: { label: "Period costumes" },
  anime: { label: "Anime" },
  sitcom: { label: "Animated Sitcom" },
  comic: { label: "Comic Strip" },
};

export function availableParts(avatar) {
  if (avatar.style === "comic") return {
    face: Object.keys(comicFaces),
    hair: comicHair,
    outfit: Object.keys(comicOutfits),
    eyes: Object.keys(comicEyes),
    mouth: Object.keys(comicMouths),
  };
  if (avatar.style === "sitcom") return {
    face: Object.keys(sitcomFaces),
    hair: Object.keys(sitcomHair),
    outfit: Object.keys(sitcomOutfits),
    eyes: Object.keys(sitcomEyes),
    mouth: Object.keys(sitcomMouths),
  };
  return {
    face: Object.keys(avatar.style === "anime" ? animeFaces : faces),
    hair: avatar.style === "anime" ? Object.keys(animeHair) : hairstylesFor(avatar.style === "period" ? avatar.costume : avatar.outfit),
    outfit: Object.keys(avatar.style === "anime" ? animeOutfits : everydayOutfits),
    eyes: Object.keys(eyes),
    mouth: Object.keys(mouths),
  };
}

export const defaultAvatar = Object.freeze({
  age: ageRange.neutral,
  style: "pixel",
  costume: "tudor",
  sex: "female",
  face: "oval",
  skin: "honey",
  hair: "bob",
  hairColour: "plum",
  facialHair: "none",
  headwear: "none",
  headwearColour: "navy",
  eyes: "bright",
  mouth: "grin",
  glasses: "round",
  outfit: "jacket",
  outfitColour: "teal",
  graphic: "hola",
  foreground: "none",
  background: "transparent",
});

export const sections = [
  {
    key: "style", label: "Style", icon: "m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2Zm7 13 1 2 2 1-2 1-1 2-1-2-2-1 2-1Z",
    groups: [
      { key: "style", label: "Style pack", options: stylePacks },
      { key: "costume", label: "Period costume", options: periodOutfits },
    ],
  },
  {
    key: "face", label: "Face", icon: "M8 4h8a4 4 0 0 1 4 4v5a8 8 0 0 1-16 0V8a4 4 0 0 1 4-4Zm1 7h.01m5.99 0h.01M9 15c1.5 1.5 4.5 1.5 6 0",
    groups: [
      { key: "sex", label: "Sex", options: sexes, textOnly: true },
      { key: "face", label: "Face shape", options: faces },
      { key: "skin", label: "Skin tone", options: skins, swatches: true },
    ],
  },
  {
    key: "hair", label: "Hair", icon: "M5 19a4 4 0 0 1-2-3.5c0-1.5.6-2.5 1.5-3.5C3.5 7.5 7 4 12 4s8.5 3.5 7.5 8c.9 1 1.5 2 1.5 3.5a4 4 0 0 1-2 3.5M7 15c2.7-1 4.4-3 5-5 1 2.2 2.7 4 5 5",
    groups: [
      { key: "hair", label: "Hairstyle", options: hair },
      { key: "hairColour", label: "Hair colour", options: hairColours, swatches: true },
      { key: "facialHair", label: "Facial hair", options: facialHair },
      { key: "headwear", label: "Headwear", options: headwear },
      { key: "headwearColour", label: "Headwear colour", options: headwearColours, swatches: true },
    ],
  },
  {
    key: "eyes", label: "Eyes", icon: "M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    groups: [{ key: "eyes", label: "Eye shape", options: eyeOptions }, { key: "glasses", label: "Glasses", options: glasses }],
  },
  {
    key: "mouth", label: "Mouth", icon: "M4 10c2.5 1 5.2 1.5 8 1.5s5.5-.5 8-1.5c-.5 5-3.4 8-8 8s-7.5-3-8-8Z",
    groups: [{ key: "mouth", label: "Expression", options: mouthOptions }],
  },
  {
    key: "outfit", label: "Outfit", icon: "m7 4-5 3 2 5 3-1v9h10v-9l3 1 2-5-5-3a5 5 0 0 1-10 0Z",
    groups: [
      { key: "outfit", label: "Clothing", options: clothingOptions },
      { key: "outfitColour", label: "Clothing colour", options: outfitColours, swatches: true },
      { key: "graphic", label: "Shirt graphic", options: shirtGraphics },
      { key: "foreground", label: "Foreground", options: foregrounds },
    ],
  },
  {
    key: "background", label: "Background", icon: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm-2 12 6-6 5 5 2-2 5 5m-5-10h.01",
    groups: [{ key: "background", label: "Background", options: backgrounds, categories: backgroundCategories }],
  },
];

export const choiceGroups = sections.flatMap(section => section.groups);
