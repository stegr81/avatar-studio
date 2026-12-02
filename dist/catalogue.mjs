import { backgroundCategories, backgrounds } from "./backgrounds.mjs";

// Option IDs describe traits so future style packs can redraw the same choices.
export const sexes = {
  female: { label: "Female" },
  male: { label: "Male" },
};

export const faces = {
  oval: {
    label: "Oval",
    art: "M200 81C153 81 124 111 124 151v32c0 45 34 79 76 79s76-34 76-79v-32c0-40-29-70-76-70Z",
    maleArt: "M200 74c-51 0-81 30-81 78v36c0 24 8 43 28 62 13 12 28 18 43 19h20c15-1 30-7 43-19 20-19 28-38 28-62v-36c0-48-30-78-81-78Z",
  },
  round: {
    label: "Round",
    art: "M200 88c-51 0-88 31-88 85 0 53 37 79 88 79s88-26 88-79c0-54-37-85-88-85Z",
    maleArt: "M200 79c-55 0-88 35-88 87v16c0 50 37 77 88 77s88-27 88-77v-16c0-52-33-87-88-87Z",
  },
  square: {
    label: "Square",
    art: "M200 82c-49 0-78 26-78 71v51c0 30 19 54 50 57h56c31-3 50-27 50-57v-51c0-45-29-71-78-71Z",
    maleArt: "M200 78c-52 0-83 28-83 73l2 59c1 12 6 23 15 31l21 19c7 6 17 10 28 10h34c11 0 21-4 28-10l21-19c9-8 14-19 15-31l2-59c0-45-31-73-83-73Z",
  },
  heart: {
    label: "Heart",
    art: "M200 79c-54 0-87 33-87 80 0 36 18 54 44 68l24 25c6 7 13 12 19 12s13-5 19-12l24-25c26-14 44-32 44-68 0-47-33-80-87-80Z",
    maleArt: "M200 74c-55 0-88 32-88 80v15c0 31 18 54 46 70l24 23c6 6 12 8 18 8s12-2 18-8l24-23c28-16 46-39 46-70v-15c0-48-33-80-88-80Z",
  },
  long: {
    label: "Long",
    art: "M200 73c-45 0-71 34-72 87l-1 31c0 28 10 51 37 76 11 10 24 15 36 15s25-5 36-15c27-25 37-48 37-76l-1-31c-1-53-27-87-72-87Z",
    maleArt: "M200 66c-46 0-73 36-73 89v50c0 30 12 50 33 65 12 8 24 13 40 13s28-5 40-13c21-15 33-35 33-65v-50c0-53-27-89-73-89Z",
  },
  diamond: {
    label: "Diamond",
    art: "M200 76c-43 0-66 30-74 65-2 10-7 22-15 34-5 9-3 17 4 26 11 13 24 23 39 32l31 31c5 6 11 9 15 9s10-3 15-9l31-31c15-9 28-19 39-32 7-9 9-17 4-26-8-12-13-24-15-34-8-35-31-65-74-65Z",
    maleArt: "M200 74c-44 0-68 28-75 66-2 12-8 25-17 38-5 9-4 16 4 26 12 16 28 27 42 36l31 30c5 4 11 6 15 6s10-2 15-6l31-30c14-9 30-20 42-36 8-10 9-17 4-26-9-13-15-26-17-38-7-38-31-66-75-66Z",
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
};

export const hair = {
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
  buzz: {
    label: "Buzz cut",
    front: "M118 172c-9-18-14-36-10-56 8-44 45-73 92-73s84 29 92 73c4 20-1 38-10 56l-9-4-2-33c-24-7-43-20-62-35-22 19-48 28-80 31l-2 37Z",
    detail: "m132 102 3-5m8-8 4-4m10-7 5-3m10-4 6-2m11-1 6-1m12 0 6 1m11 1 5 2m11 4 5 3m10 6 4 4m7 8 3 5",
  },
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
    art: `${moustache}<path d="M129 184c9 21 20 36 37 43 7 3 9 10 15 16 5 5 12 8 19 8s14-3 19-8c6-6 8-13 15-16 17-7 28-22 37-43 4 25-9 51-24 66-13 14-28 20-47 21-19-1-34-7-47-21-15-15-28-41-24-66Z"/>`,
  },
  full: {
    label: "Full beard",
    art: `${moustache}<path d="M129 178c7 19 18 28 32 37 7 4 12 12 18 20 5 7 11 10 21 10s16-3 21-10c6-8 11-16 18-20 14-9 25-18 32-37 9 23 3 48-7 69-14 27-38 44-64 47-26-3-50-20-64-47-10-21-16-46-7-69Z"/><path d="M155 250c7 13 15 22 26 27m64-27c-7 13-15 22-26 27" fill="none" stroke="#fff" stroke-opacity=".23" stroke-width="2.3"/>`,
  },
};

export const eyes = {
  bright: {
    label: "Bright",
    art: `<path fill="#fff8ef" d="M144 172c7-10 24-14 38-4-3 9-11 14-20 14-8 0-14-4-18-10Zm74-4c14-10 31-6 38 4-4 6-10 10-18 10-9 0-17-5-20-14Z"/>
      <ellipse cx="165" cy="171" rx="6.8" ry="8" fill="currentColor" stroke="none"/><ellipse cx="235" cy="171" rx="6.8" ry="8" fill="currentColor" stroke="none"/>`,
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
  grin: { label: "Grin", art: `<path fill="#fff8ef" d="M177 222c14 4 32 4 46 0-3 13-11 20-23 20s-20-7-23-20Z"/><path d="M183 233c11 2 23 2 34 0" stroke-width="1.5" opacity=".35"/>` },
  smile: { label: "Smile", art: `<path d="M181 224c8 13 29 14 39 0m-24 12h8"/><path d="m178 224 5-3m34 0 5 3" stroke-width="1.8"/>` },
  neutral: { label: "Neutral", art: `<path d="M185 228c10-3 20-3 30 0m-20 8h10"/>` },
  surprised: { label: "Surprised", art: `<path fill="#5c303d" d="M191 228c0-5 4-9 9-9s9 4 9 9-4 10-9 10-9-5-9-10Z"/><path d="M196 234c2-2 6-2 8 0" stroke="#ec9b9c" stroke-width="2.2"/>` },
};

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

export const outfits = {
  jacket: {
    label: "Jacket",
    art: `<path fill="#fcdfb1" d="M153 276c11 19 28 30 47 30s36-11 47-30l18 22-17 73h-96l-17-73Z"/>
      <path d="M150 279c9 23 22 52 29 91m71-91c-9 23-22 52-29 91" stroke-width="3"/>
      <path fill="var(--fabric)" d="m153 275-25 12-10 34 21-3-11 22 38 29h13c-5-37-15-67-26-94Zm94 0 25 12 10 34-21-3 11 22-38 29h-13c5-37 15-67 26-94Z"/>
      <path d="m276 345 16-5m-168 5-16-5" opacity=".45"/>`,
  },
  tee: {
    label: "T-shirt",
    art: `<path fill="var(--fabric)" d="M163 277c9 18 22 27 37 27s28-9 37-27l12 4c-9 23-27 36-49 36s-40-13-49-36Z"/>
      <path d="m111 331 5 38m173-38-5 38" opacity=".45"/>`,
  },
  hoodie: {
    label: "Hoodie",
    art: `<path fill="var(--fabric)" d="M160 276c-5-10-12-12-20-5-10 8-17 20-17 28 0 12 35 26 77 31 42-5 77-19 77-31 0-8-7-20-17-28-8-7-15-5-20 5-7 11-22 25-40 25s-33-14-40-25Z"/>
      <path d="M176 325v24m48-24v24m-48-5v7m48-7v7"/>`,
  },
  collared: {
    label: "Collared shirt",
    art: `<path d="M200 313v57"/><path fill="var(--fabric)" d="m161 271-22 13 16 42 29-22Zm78 0 22 13-16 42-29-22Z"/>
      <circle cx="209" cy="337" r="2"/><circle cx="209" cy="353" r="2"/>`,
  },
};

export const defaultAvatar = Object.freeze({
  sex: "female",
  face: "oval",
  skin: "honey",
  hair: "bob",
  hairColour: "plum",
  facialHair: "none",
  eyes: "bright",
  mouth: "grin",
  glasses: "round",
  outfit: "jacket",
  outfitColour: "teal",
  background: "transparent",
});

export const sections = [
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
    ],
  },
  {
    key: "eyes", label: "Eyes", icon: "M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    groups: [{ key: "eyes", label: "Eye shape", options: eyes }, { key: "glasses", label: "Glasses", options: glasses }],
  },
  {
    key: "mouth", label: "Mouth", icon: "M4 10c2.5 1 5.2 1.5 8 1.5s5.5-.5 8-1.5c-.5 5-3.4 8-8 8s-7.5-3-8-8Z",
    groups: [{ key: "mouth", label: "Expression", options: mouths }],
  },
  {
    key: "outfit", label: "Outfit", icon: "m7 4-5 3 2 5 3-1v9h10v-9l3 1 2-5-5-3a5 5 0 0 1-10 0Z",
    groups: [{ key: "outfit", label: "Clothing", options: outfits }, { key: "outfitColour", label: "Clothing colour", options: outfitColours, swatches: true }],
  },
  {
    key: "background", label: "Background", icon: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm-2 12 6-6 5 5 2-2 5 5m-5-10h.01",
    groups: [{ key: "background", label: "Background", options: backgrounds, categories: backgroundCategories }],
  },
];
