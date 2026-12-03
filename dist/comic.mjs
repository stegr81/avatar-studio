import { applyFaceTransform } from "./age.mjs";

const ink = "#251e29";
const paper = "#fff0d0";

export const comicFaces = {
  square: {
    female: "M196 77Q128 77 119 141L117 188Q117 232 146 252l30 17q18 8 40 2l27-10q39-18 43-62l-3-53Q275 77 196 77Z",
    male: "M197 76Q129 76 119 139l-6 57q-2 34 27 62l35 16 46 1 33-13q35-23 37-61l-8-57Q276 76 197 76Z",
    crown: 77, halfWidth: 82,
  },
  oval: {
    female: "M194 74Q133 74 120 139L119 183q1 40 21 59 28 32 56 36 37-2 70-40 18-20 18-50v-42q-6-72-90-72Z",
    male: "M194 71Q130 71 119 144l-1 43q3 45 27 66 35 26 60 26 30-1 56-27 27-20 27-64l-4-45q-7-72-90-72Z",
    crown: 73, halfWidth: 81,
  },
  round: {
    female: "M198 86q-71 0-83 63l-9 38q-5 40 35 63 58 34 120 2 38-18 36-59l-9-42q-13-65-90-65Z",
    male: "M198 82q-72 0-85 64l-12 46q-5 44 41 66 62 32 123-1 38-23 35-65l-11-44q-13-66-91-66Z",
    crown: 84, halfWidth: 85,
  },
  long: {
    female: "M196 67q-62 0-72 76l-1 51q3 43 25 67l31 22q17 9 36 2l27-16q33-25 36-69l-2-53q-6-80-80-80Z",
    male: "M194 65q-62 0-71 79l-1 55q0 37 27 66l30 21q19 10 39 1l28-17q31-22 33-63l-3-59q-4-83-82-83Z",
    crown: 66, halfWidth: 76,
  },
};

export const comicHair = ["crop", "bob", "curls", "sidePart", "buzz", "bald"];

const pupils = '<path d="M165 166v8m69-8v8" stroke-width="7"/>';
export const comicEyes = {
  bright: `<path fill="${paper}" d="m144 167 8-13 22-2 12 12-8 17-21 4Zm70-3 12-12 22 3 9 12-12 17-20-3Z"/>${pupils}`,
  calm: `<path fill="${paper}" d="m144 169 42-5q-5 22-21 20-12 0-21-15Zm70-5 42 5q-8 15-20 15-15 2-22-20Z"/>${pupils}`,
  happy: '<path d="m144 174 11-11 15-1 14 8m32 0 14-8 15 1 11 11"/>',
  wide: `<path fill="${paper}" d="M145 166q0-19 20-20 22 0 22 22-1 20-21 20-21 0-21-22Zm68 2q0-22 22-22 20 1 20 20 0 22-21 22-20 0-21-20Z"/>${pupils}`,
};

export const comicMouths = {
  smirk: '<path d="m175 226 23 6 25-10m-5-3 9 3m-33 16 12 1"/>',
  grin: `<path fill="${ink}" d="m173 219 24 6 31-7-9 20-19 9-20-10Z"/><path fill="${paper}" stroke="none" d="m178 223 21 5 23-6-3 6-20 6-19-6Z"/>`,
  neutral: '<path d="m181 230 15-3 23 2m-25 7 12-1"/>',
  surprised: `<path fill="${ink}" d="M187 230q1-13 12-13 13 0 14 14-1 14-14 14-12-1-12-15Z"/><path stroke="#d07974" d="m194 238 11-1"/>`,
  smile: '<path d="m175 224 10 10 17 4 15-5 9-10m-53 1 6-4m43 0 7 3"/>',
};

export const comicGlasses = {
  none: "",
  round: '<path d="m120 156 16 6m57-3q7-8 14 0m57 3 17-7"/><ellipse cx="165" cy="167" rx="29" ry="29"/><ellipse cx="235" cy="167" rx="29" ry="29"/>',
  square: '<path d="m120 152 15 7m58-2q7-7 14 0m58 2 16-7"/><path d="m135 148 57-2 2 36-10 12-39-1-10-11Zm73-2 57 2v34l-10 11-39 1-10-12Z"/>',
};

export const comicOutfits = {
  comicVarsity: {
    label: "Varsity jacket",
    art: `<path fill="${paper}" d="m153 280 13-7 34 28 34-28 13 7-18 126h-58Z"/><path d="M173 283l27 18-6 105m7-106 26-18m-95 56-22 21m159-21 24 21"/><path fill="#d27564" d="m255 312 17 4 7 16-14 12-16-5-5-17Z"/><path d="m252 327 11 4 9-8" stroke-width="2.4"/>`,
  },
  comicReporter: {
    label: "Reporter coat",
    art: `<path fill="${paper}" d="m162 278 38 26 39-26-15 128h-49Z"/><path d="m198 305 14 12-7 14 8 53-13 15-14-15 9-53-7-14Z" fill="#bc655e"/><path fill="var(--comic-fabric)" d="m161 278-38 12-12 40 21-3-9 19 51 60h10Zm78 0 38 12 12 40-21-3 9 19-51 60h-10Z"/><path d="m267 351 23-6"/>`,
  },
  comicOveralls: {
    label: "Dungarees",
    art: `<path fill="${paper}" d="M150 280q50 45 100 0l42 12-28 78H136l-28-78Z"/><path fill="var(--comic-fabric)" d="m142 280 18 9 13 52h54l13-52 18-9-11 65 8 62H145l8-62Z"/><path d="M175 360h50v22l-11 9h-27l-12-9Z"/><circle cx="164" cy="346" r="3"/><circle cx="235" cy="346" r="3"/>`,
  },
};

export function comicInk(art, width = 3.6) {
  return `<g fill="none" stroke="${ink}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${art}</g>`;
}

function dots(id, colour, opacity, size = 6) {
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
    <circle cx="${size / 2}" cy="${size / 2}" r="${size / 4}" fill="${colour}" opacity="${opacity}"/>
  </pattern>`;
}

export function comicHead(scalp, skin, id) {
  return `<defs><clipPath id="comic-face-${id}"><path d="${scalp}"/></clipPath>${dots(`comic-skin-${id}`, ink, ".37")}</defs>
    ${comicInk(`<path fill="${skin.fill}" d="M128 173q-23-13-34 2-7 18 14 28l20 2m144-32q24-14 34 2 7 18-14 28l-20 2"/>
      <path stroke="${skin.shade}" stroke-width="3" d="m101 180 8-3 11 8m181-5-8-3-12 8"/><path fill="${skin.fill}" d="${scalp}"/>`, 5.1)}
    <g clip-path="url(#comic-face-${id})">
      <path d="M91 95h240v48q-28-24-65-20l-23-19q-53 34-110 29l9 70 19 35 25 19 42 11 70-24v59H90Z" fill="${skin.shade}" opacity=".48"/>
      <path d="M91 95h240v48q-28-24-65-20l-23-19q-53 34-110 29l9 70 19 35 25 19 42 11 70-24v59H90Z" fill="url(#comic-skin-${id})"/>
      <g stroke="${ink}" stroke-width="2.2" stroke-linecap="round" opacity=".68"><path d="m138 198 7-8m0 15 7-8m0 15 7-8m82 6 7-8m0 13 7-8m0 13 7-8"/></g>
    </g>`;
}

export function comicHairLayer(path, colour, detail = "") {
  if (!path) return "";
  return comicInk(`<path fill="${colour}" d="${path}"/>${detail ? `<path d="${detail}" stroke="${paper}" stroke-width="3" opacity=".52"/>` : ""}`, 5);
}

export function comicBuzz(scalp, colour, id, transform) {
  return applyFaceTransform(`<defs><clipPath id="comic-buzz-${id}"><path d="${scalp}"/></clipPath>${dots(`comic-buzz-dots-${id}`, paper, ".48", 5)}</defs>
    <g clip-path="url(#comic-buzz-${id})"><path d="M108 53h186v112h-15l-8-24-35-18-39-8-40 10-23 19-4 21h-22Z" fill="${colour}"/>
      <path d="M108 53h186v112h-15l-8-24-35-18-39-8-40 10-23 19-4 21h-22Z" fill="url(#comic-buzz-dots-${id})"/></g>`, transform);
}

const moustache = "M200 211l-21-4-17 13 18 4 20-5 20 5 18-4-17-13Z";
const beardOpening = "M170 218q27-13 63 0l9 14-10 20-27 7-28-5-14-16Z";

export function comicBeard(option, scalp, colour, id, transform) {
  if (option === "none") return "";
  const shortJaw = "M86 181h24q19 42 44 48l17-6q31-22 58-3l17 7q30-10 43-46h25v135H86Z";
  const fullJaw = "M86 163h24q14 39 43 51l19-5q29-17 57-2l18 7q31-14 43-51h24v153H86Z";
  const art = {
    moustache: `<path d="${moustache}"/>`,
    goatee: `<path d="${moustache}M171 243q27 13 58 0l-7 23-22 9-22-9Z"/>`,
    stubble: `<defs>${dots(`comic-stubble-${id}`, colour, ".8", 5)}</defs><path fill="url(#comic-stubble-${id})" stroke="none" fill-rule="evenodd" d="${shortJaw}${beardOpening}"/>`,
    short: `<path fill-rule="evenodd" d="${shortJaw}${beardOpening}"/>`,
    full: `<path fill-rule="evenodd" d="${fullJaw}${beardOpening}"/><path stroke="${paper}" opacity=".32" stroke-width="1.8" d="m140 234-4 14m12-5-4 15m12-6-4 14m105-27 4 12m-12-4 4 13"/>`,
  }[option];
  return applyFaceTransform(`<defs><clipPath id="comic-beard-${id}"><path d="${scalp}"/></clipPath></defs>
    <g clip-path="url(#comic-beard-${id})">${comicInk(`<g fill="${colour}">${art}</g>`, 2.4)}</g>
    ${comicInk(`<path d="${scalp}"/>`, 5.1)}`, transform);
}

export function comicClothing(style, colour, skin, id) {
  return `<defs>${dots(`comic-cloth-${id}`, ink, ".42", 7)}</defs>${comicInk(`<g style="--comic-fabric:${colour}">
    <path fill="${skin.fill}" d="M172 241h56v27l19 17-20 30h-55l-19-30 19-17Z"/>
    <path fill="${colour}" d="m154 275 46 26 46-26 64 19 32 28 12 40 9 45H37l9-45 12-40 32-28Z"/>
    ${style.art}
    <path fill="url(#comic-cloth-${id})" stroke="none" d="m56 332 25 28-7 47H39Zm288 0-25 28 7 47h35Z"/>
    <path d="m82 359 9 48m228-48-10 48" stroke-width="3"/>
  </g>`, 5)}`;
}

export const comicBrows = '<path fill="#251e29" stroke="none" d="m139 143 12-10 31 2 6 8-31-3Zm73 0 6-8 31-2 12 10-18-3Z"/>';

export function comicNose(skin) {
  return `<path fill="${skin.fill}" stroke="none" d="m199 169-12 30 10 7 16-4 2-8-9-4Z"/><path d="m200 170-13 29 10 7 16-4 2-8-9-4"/>`;
}
