const ink = "#29212d";

export const sitcomFaces = {
  oval: {
    female: "M200 76c-48 0-81 28-81 79v30c0 43 28 69 61 80 15 6 29 5 44-1 35-13 58-43 58-82v-27c0-51-33-79-82-79Z",
    male: "M200 74c-50 0-81 30-81 78v33c0 50 26 85 76 88 48 3 88-28 88-82v-41c0-47-34-76-83-76Z",
    crown: 75, halfWidth: 81,
  },
  round: {
    female: "M200 87c-49 0-79 21-87 65-4 20-10 26-10 43 0 38 40 63 97 63 56 0 97-24 97-62 0-18-6-24-10-44-8-44-38-65-87-65Z",
    male: "M200 84c-49 0-82 22-88 66-4 21-13 27-13 47 0 42 40 68 101 68 60 0 101-26 101-68 0-20-9-26-13-47-6-44-39-66-88-66Z",
    crown: 85, halfWidth: 87,
  },
  square: {
    female: "M199 82c-60 0-81 26-81 67l-2 55c-1 36 21 58 56 61l54 1c36-1 61-26 61-60l-4-56c0-42-25-68-84-68Z",
    male: "M199 81c-59 0-82 27-82 68l-7 60c-4 35 19 62 53 64l68 1c36-1 59-25 59-62l-7-61c0-43-25-70-84-70Z",
    crown: 81, halfWidth: 83,
  },
  long: {
    female: "M200 65c-46 0-76 34-76 84l1 48c0 34 20 55 41 69 12 9 23 14 34 14 30 0 76-40 76-79v-52c0-50-30-84-76-84Z",
    male: "M200 63c-48 0-76 33-76 83v55c0 49 35 86 75 86 44 0 77-41 77-86v-55c0-50-29-83-76-83Z",
    crown: 64, halfWidth: 76,
  },
};

export const sitcomHair = {
  bob: {
    back: "M99 125C100 67 139 40 196 40c68 0 107 38 107 96v75c0 19 8 34 16 45-30 11-60 13-89-1l-67 2c-28 15-53 13-80-1 12-11 16-30 16-51Z",
    front: "M111 175c-13-15-17-39-14-62 6-50 39-73 88-78 38-16 85 2 106 36 19 30 18 70 6 97l-17-10c-36-8-66-28-85-53-16 26-41 41-75 48l-4 22Z",
    detail: "M192 88c11-10 25-15 42-15",
  },
  sidePart: {
    front: "M114 171c-17-15-22-57-12-83 8-20 22-31 43-38 26-28 65-31 96-16l-12 13c32-3 59 16 67 41 7 24 8 55-6 83h-10l-2-35c-19-4-40-18-50-34-25 31-60 44-106 41l-1 28Z",
    detail: "M228 102c8-15 21-23 37-25M140 105c23-1 44-11 57-26",
  },
  curls: {
    front: "M117 173c-20 3-34-13-28-30-16-11-17-32-3-44-5-20 11-37 31-36 4-20 26-29 44-22 12-15 35-18 49-5 20-9 39-2 46 13 20-2 38 12 38 31 18 9 23 29 13 45 9 19-4 42-25 46l-9-26c-16 4-34-4-38-17-16 10-40 8-51-4-10 11-31 16-46 8-1 11-8 18-16 18Z",
    detail: "M112 101c5-12 22-16 33-9m28-16c5-12 21-14 30-4m36 24c8-9 22-9 30 2",
  },
  bun: {
    back: "M155 68c-13-23-2-48 23-55 14-4 29-2 38 7 24-2 42 18 32 43l-9 13Z",
    front: "M115 175c-20-25-20-60-11-81 13-31 50-52 95-52 47 0 79 20 95 49 11 23 9 59-8 83l-10-4-1-32c-20-1-53-12-75-33-22 22-50 30-76 32l-1 33Z",
    detail: "M151 103c17-9 31-20 41-36m57 39c-14-10-24-22-27-34",
  },
  buzz: {},
  bald: {},
};

const eyeWhites = '<ellipse cx="162" cy="172" rx="21" ry="20"/><ellipse cx="238" cy="172" rx="21" ry="20"/>';
function pupils(x, y, radius = 4.5) {
  return `<g fill="currentColor" stroke="none"><circle cx="${162 + x}" cy="${y}" r="${radius}"/><circle cx="${238 + x}" cy="${y}" r="${radius}"/></g>`;
}

export const sitcomEyes = {
  bright: `<g fill="#fff7ec">${eyeWhites}</g>${pupils(3, 172, 5.5)}`,
  happy: '<path d="M143 177c5-21 30-23 38-3m38 0c8-20 33-18 38 3"/>',
  calm: `<path fill="#fff7ec" d="M141 169q8-6 41 0c-1 23-39 24-41 0Zm77 0q8-6 41 0c-1 24-39 23-41 0Z"/>${pupils(1, 175)}`,
  wide: `<g fill="#fff7ec"><ellipse cx="162" cy="171" rx="21" ry="25"/><ellipse cx="238" cy="171" rx="21" ry="25"/></g>${pupils(0, 170, 4)}`,
  deadpan: `<path fill="#fff7ec" d="M141 172h42c-1 23-40 23-42 0Zm76 0h42c-2 23-41 23-42 0Z"/>${pupils(3, 177)}`,
  sideEye: `<path fill="#fff7ec" d="M141 168q12-9 41-6c4 29-37 38-41 6Zm76-5q17-6 41 6c-6 26-44 21-41-6Z"/>${pupils(11, 174)}`,
};

export const sitcomMouths = {
  grin: '<path fill="#502e39" d="M172 217c15 7 43 8 57-2 0 19-10 29-27 30-17 0-28-8-30-28Z"/><path fill="#fff7ec" d="M173 217q28 11 55-2l-5 13q-24 6-49-2Z"/>',
  smile: '<path d="M175 225q23 27 51-4m-54 5 7-4m44-3 6 4"/>',
  neutral: '<path d="M179 230q19-5 43-1"/>',
  surprised: '<path fill="#502e39" d="M190 231c0-18 25-22 25-3 0 16-25 20-25 3Z"/><path d="M196 236q6-4 12-3" stroke="#df8d9b"/>',
  smirk: '<path d="M174 229q24 8 48-9m-4-3q6-1 10 4m-32 17 12-1"/>',
  awkwardGrin: '<path fill="#fff7ec" d="M175 228c7-9 38-14 48-9l3 10c-17 9-36 10-51 6Z"/><path d="m178 230 45-7m-32 0 1 11m15-15 2 12" stroke-width="1.8"/>',
};

export const sitcomOutfits = {
  sitcomPolo: {
    label: "Polo shirt",
    art: '<path d="m158 277-20 14 19 38 32-21m53-31 20 14-19 38-32-21" fill="#fff3da"/><path d="M200 313v41m-7 0h14m58 5h25"/><circle cx="206" cy="328" r="2"/><circle cx="206" cy="342" r="2"/>',
  },
  sitcomCardigan: {
    label: "Cardigan",
    art: '<path d="M161 276q39 34 78 0l-10 130h-58Z" fill="#f6d8ab"/><path d="m155 276 44 113 47-113m-91 0-12 9 53 121m50-130 13 9-56 121m-88-53 31 3m110 0 31-3"/><circle cx="215" cy="390" r="2.5"/>',
  },
  sitcomBowling: {
    label: "Bowling shirt",
    art: '<path d="m158 278-30 9 18 33 36-17m60-25 30 9-18 33-36-17" fill="#ffe2a6"/><path d="M200 306v100"/><path d="M234 330h20v76h-20z" fill="#ffe2a6"/><path d="M269 338h26v14l-13 8-13-8Z" fill="#fff3da"/><path d="m276 347 5-5 6 5-6 5Z" fill="#e37c65" stroke-width="2"/>',
  },
};

export function sitcomOutline(art, width = 3.6) {
  return `<g color="${ink}" fill="none" stroke="${ink}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${art}</g>`;
}

export function sitcomHead(path, skin) {
  return sitcomOutline(`<path fill="${skin.fill}" d="M119 172c-19-12-32 2-25 19 5 11 16 14 28 12m159-31c19-12 32 2 25 19-5 11-16 14-28 12"/>
    <path stroke="${skin.shade}" stroke-width="2.5" d="M102 183q6-6 14 5m182-5q-6-6-14 5"/>
    <path fill="${skin.fill}" d="${path}"/>`, 4.3);
}

export function sitcomBackHair(style, colour) {
  return style.back ? sitcomOutline(`<path fill="${colour}" d="${style.back}"/>`, 4.3) : "";
}

export function sitcomFringe(option, colour, scalp, id, scalpTransform) {
  if (option === "buzz") {
    const fit = scalpTransform ? ` transform="${scalpTransform}"` : "";
    return `<defs><clipPath id="sitcom-buzz-${id}"><path d="${scalp}"${fit}/></clipPath></defs>
      <g clip-path="url(#sitcom-buzz-${id})">${sitcomOutline(`<path fill="${colour}" d="M91 43h218v121h-30l-7-25c-18-11-49-18-72-18s-54 7-72 18l-7 25H91Z"/>
        <path stroke="#ffefe2" opacity=".25" stroke-dasharray="1 7" d="M127 102h146m-146 11h146"/>`, 3)}</g>`;
  }
  const style = sitcomHair[option];
  return style.front ? sitcomOutline(`<path fill="${colour}" d="${style.front}"/><path stroke="#ffefe2" opacity=".31" stroke-width="2.8" d="${style.detail}"/>`, 4.3) : "";
}

export function sitcomClothing(style, colour, skin) {
  return sitcomOutline(`<path fill="${skin.fill}" d="M170 241h60v24c0 12 9 19 20 23l-22 37h-56l-22-37c11-4 20-11 20-23Z"/>
    <path fill="${colour}" d="M157 278c12 22 28 30 43 30 19 0 33-9 43-30l50 13c39 10 62 32 71 74l8 43H28l8-43c9-42 32-64 71-74Z"/>
    <path d="m82 362 7 43m229-43-7 43" opacity=".5"/>
    ${style.art}`, 4.3);
}

export function sitcomBrows(eyes, male) {
  const path = eyes === "sideEye" ? "M142 146q18-12 35-8m43 2q17-12 36-5" : eyes === "deadpan"
    ? "M145 149q17-4 33-1m45 0q16-3 33 1" : "M144 145q17-10 34-3m44 0q17-7 34 3";
  return `<path stroke-width="${male ? 5 : 3.8}" d="${path}"/>`;
}

export const sitcomNose = '<path d="M197 165c-1 10-5 17-8 25-3 8 0 13 8 14 7 1 14-1 14-7 0-5-5-7-9-7"/>';
