const ink = "#29212d";

export const sitcomFaces = {
  oval: {
    female: "M194 76c-45 0-75 29-75 78v29c0 36 19 61 53 75 16 7 37 12 55 7 24-7 29-25 42-37 15-14 17-36 14-58l-3-28c-5-42-36-66-86-66Z",
    male: "M194 74c-48 0-75 34-75 78v34c0 39 18 72 53 82 24 7 52 10 69 0 13-7 12-17 26-25 17-9 20-26 17-50l-2-43c-2-48-36-76-88-76Z",
    crown: 75, halfWidth: 81,
  },
  round: {
    female: "M200 87c-49 0-79 21-87 65-4 20-10 26-10 43 0 38 40 63 97 63 56 0 97-24 97-62 0-18-6-24-10-44-8-44-38-65-87-65Z",
    male: "M191 84c-46 0-74 27-78 64-3 20-15 34-15 55 0 43 35 63 87 68 22 4 42 6 58 0 7-3 13-2 22-6 27-13 38-32 38-55 0-23-14-42-17-62-6-41-44-64-95-64Z",
    crown: 85, halfWidth: 87,
  },
  square: {
    female: "M199 82c-60 0-81 26-81 67l-2 55c-1 36 21 58 56 61l54 1c36-1 61-26 61-60l-4-56c0-42-25-68-84-68Z",
    male: "M191 81c-54 0-74 31-74 69l-7 61c-4 34 15 61 49 63l78 1c41-1 59-21 58-59-1-19-10-44-12-66-3-43-31-69-92-69Z",
    crown: 81, halfWidth: 83,
  },
  long: {
    female: "M200 65c-46 0-76 34-76 84l1 48c0 34 20 55 41 69 12 9 23 14 34 14 30 0 76-40 76-79v-52c0-50-30-84-76-84Z",
    male: "M191 63c-43 0-67 35-67 83v52c0 34 12 62 32 76 21 16 60 22 80 9 12-8 13-23 26-36 13-13 17-24 16-46l-2-55c-2-51-31-83-85-83Z",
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

const eyeWhites = '<ellipse cx="174" cy="165" rx="28" ry="28"/><ellipse cx="228" cy="165" rx="26" ry="27"/>';
function pupils(x, y, radius = 3.6) {
  return `<g fill="currentColor" stroke="none"><circle cx="${174 + x}" cy="${y}" r="${radius}"/><circle cx="${228 + x}" cy="${y - 1}" r="${radius}"/></g>`;
}

export const sitcomEyes = {
  bright: `<g fill="#fffdf7">${eyeWhites}</g>${pupils(4, 164)}`,
  happy: '<path d="M149 177c9-25 39-26 52-4m4-1c10-24 40-23 49-1"/>',
  calm: `<path fill="#fffdf7" d="M146 163q26-7 55 1c-1 35-51 39-55-1Zm56 1q24-10 51-2c-1 34-47 38-51 2Z"/>${pupils(2, 170)}`,
  wide: `<g fill="#fffdf7"><ellipse cx="174" cy="161" rx="29" ry="32"/><ellipse cx="228" cy="162" rx="26" ry="30"/></g>${pupils(1, 161, 3.1)}`,
  deadpan: `<path fill="#fffdf7" d="M146 169h55c-5 32-50 32-55 0Zm56 0h52c-3 31-47 30-52 0Z"/>${pupils(6, 176)}`,
  sideEye: `<path fill="#fffdf7" d="M146 160q23-10 55-8c5 40-47 53-55 8Zm56-7q25-4 52 5c-3 33-50 40-52-5Z"/>${pupils(15, 167)}`,
};

export const sitcomGlasses = {
  none: "",
  round: `<path d="m120 156 21 4m61-9q3-5 8-2m54 5 19-8"/>
    <ellipse cx="172" cy="163" rx="31" ry="35"/>
    <path d="M207 157c0-17 13-29 28-29 17 0 30 14 30 32 0 19-12 33-29 34-9 1-17-6-22-17l-5-11q-2-5-2-9Z"/>`,
  square: `<path d="m120 153 19 4m63-7q3-4 8-2m54 6 19-8"/>
    <rect x="139" y="130" width="63" height="68" rx="13"/>
    <path d="M209 142q1-13 13-13h29q13 0 13 13v36q0 15-15 15h-15q-9 0-14-8l-9-16q-3-6-3-12Z"/>`,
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
  return sitcomOutline(`<path fill="${skin.fill}" d="M130 176c-20-16-42-10-37 12 3 12 16 19 37 14m141-26c20-16 42-10 37 12-3 12-16 19-37 14"/>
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
  const path = eyes === "sideEye" ? "M150 136q18-13 35-9m24 2q17-12 37-6" : eyes === "deadpan"
    ? "M152 151q16-5 33-3m26 0q17-4 34 1" : "M150 126q16-12 34-8m25 1q17-9 35 0";
  return `<path stroke-width="${male ? 5 : 3.8}" d="${path}"/>`;
}

export function sitcomNose(skin) {
  return `<path fill="${skin.fill}" stroke="none" d="M204 166c1 12 10 17 23 21 16 5 15 18 2 22-13 4-24 0-27-6Z"/>
    <path d="M204 166c1 12 10 17 23 21 16 5 15 18 2 22-13 4-24 0-27-6"/>`;
}

const cheekSpans = { oval: 78, round: 94, square: 88, long: 73 };
const mouthOpening = "M176 226c11-10 49-12 64-3 10 6 8 19-3 26-8 4-18 3-28 2-10 1-21 2-28-2-10-4-13-16-5-23Z";
const moustache = '<path d="M210 215c-10-7-23-5-37 7 14 4 27 2 37-2 11 4 25 4 35-2-13-9-25-10-35-3Z"/>';

export function sitcomBeard(option, face, colour, id, transform) {
  if (option === "none") return "";
  const scalp = sitcomFaces[face].male;
  const span = cheekSpans[face];
  const left = 200 - span;
  const right = 200 + span;
  const shortCheeks = `M84 190H${left}Q${left + 13} 218 159 230Q173 232 184 221Q208 207 233 218Q245 227 255 224Q${right - 5} 217 ${right} 188H321V320H84Z`;
  const fullCheeks = `M80 176H${left}Q${left + 12} 207 155 216Q171 220 183 210Q207 199 232 209Q244 216 255 213Q${right - 7} 201 ${right} 174H321V320H80Z`;
  let art;
  switch (option) {
    case "moustache":
      art = moustache;
      break;
    case "goatee":
      art = `${moustache}<path d="M181 241q10 10 29 9 19-1 30-12c0 22-11 33-29 33-17 0-30-11-30-30Z"/>`;
      break;
    case "stubble":
      art = `<defs><pattern id="sitcom-stubble-${id}" width="7" height="6" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="2" r="1" fill="${colour}"/><circle cx="5.5" cy="5" r=".75" fill="${colour}"/>
      </pattern></defs><path fill="url(#sitcom-stubble-${id})" stroke="none" fill-rule="evenodd" d="${shortCheeks}${mouthOpening}"/>`;
      break;
    default:
      art = `<path fill-rule="evenodd" d="${option === "short" ? shortCheeks : fullCheeks}${mouthOpening}"/>`;
      break;
  }
  const fit = transform ? ` transform="${transform}"` : "";
  return `<g${fit}><defs><clipPath id="sitcom-beard-${id}"><path d="${scalp}"/></clipPath></defs>
    <g clip-path="url(#sitcom-beard-${id})">${sitcomOutline(`<g fill="${colour}">${art}</g>`, 2.4)}</g>
    ${sitcomOutline(`<path d="${scalp}"/>`, 4.3)}</g>`;
}
