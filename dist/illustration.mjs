import { eyes, faces, facialHair, glasses, hair, hairColours, mouths, outfits, outfitColours, skins } from "./catalogue.mjs";
import { backgroundArt, backgrounds } from "./backgrounds.mjs";

const ink = "#2c2135";
const svgNamespace = "http://www.w3.org/2000/svg";

function outline(art, width = 3.8) {
  return `<g color="${ink}" fill="none" stroke="${ink}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${art}</g>`;
}

function head(shape, skin, male) {
  return outline(`<path d="M127 168c-10-9-25-3-25 9 0 13 12 22 26 23m145-32c10-9 25-3 25 9 0 13-12 22-26 23" fill="${skin.fill}"/>
    <path d="M109 179c4-4 10-1 13 4m169-4c-4-4-10-1-13 4" stroke="${skin.shade}" stroke-width="2.5"/>
    <path d="${male ? shape.maleArt : shape.art}" fill="${skin.fill}"/>`);
}

function hairLayer(path, colour) {
  return path ? outline(`<path d="${path}" fill="${colour}"/>`) : "";
}

function fringe(style, colour) {
  if (!style.front) return "";
  return `${hairLayer(style.front, colour)}<path d="${style.detail}" fill="none" stroke="#fff" stroke-opacity=".23" stroke-width="2.6" stroke-linecap="round"/>`;
}

function beard(option, colour) {
  return outline(`<g fill="${colour}" color="${colour}">${option.art}</g>`, 2.7);
}

function clothing(style, colour, skin) {
  return outline(`<g style="--fabric:${colour}">
    <path fill="${skin.fill}" d="M170 239h60v33c0 9 6 13 13 17-8 13-23 22-43 22s-35-9-43-22c7-4 13-8 13-17Z"/>
    <path fill="${skin.shade}" stroke="none" d="M172 240h56v24c-10 8-23 13-36 13-7 0-13-1-21-3l1-7Z"/>
    <path fill="${colour}" d="M161 272c8 13 21 23 39 23s31-10 39-23l46 15c26 9 44 31 50 59l3 16c1 5-3 9-8 9H70c-5 0-9-4-8-9l3-16c6-28 24-50 50-59Z"/>
    ${style.art}
  </g>`);
}

function characterArt(avatar) {
  const skin = skins[avatar.skin];
  const hairColour = hairColours[avatar.hairColour].fill;
  const hairstyle = hair[avatar.hair];
  const male = avatar.sex === "male";
  const features = male ? {
    brows: '<path stroke-width="7" d="M142 149c10-4 24-5 39-1m38 0c15-4 29-3 39 1"/>',
    nose: '<path d="M198 176c-2 6-6 12-9 17-3 4-2 8 2 10 5 2 13 2 18 0 4-2 5-5 2-9"/><path d="M197 197q3-2 6 0" stroke-width="2.2"/>',
    cheeks: `<path d="M137 199q9 7 23 9m80 0q14-2 23-9" fill="none" stroke="${skin.shade}" stroke-width="3" stroke-linecap="round" opacity=".65"/>`,
  } : {
    brows: '<path stroke-width="4.6" d="M146 150c10-7 24-7 32-3m44 0c8-4 22-4 32 3"/>',
    nose: '<path d="M199 178c-3 9-7 16-9 23-1 5 5 8 10 8 3 0 6-1 8-3"/>',
    cheeks: '<g fill="#e38082" opacity=".40"><ellipse cx="148" cy="201" rx="12" ry="6"/><ellipse cx="252" cy="201" rx="12" ry="6"/></g>',
  };
  const facialHairStyle = facialHair[avatar.facialHair];

  return `${hairLayer(hairstyle.back, hairColour)}
    ${clothing(outfits[avatar.outfit], outfitColours[avatar.outfitColour].fill, skin)}
    ${head(faces[avatar.face], skin, male)}
    ${features.cheeks}
    ${male && facialHairStyle?.art ? beard(facialHairStyle, hairColour) : ""}
    ${outline(`<g stroke="${hairColour}">${features.brows}</g>
      ${eyes[avatar.eyes].art}
      <g stroke="${skin.shade}">${features.nose}</g>
      ${mouths[avatar.mouth].art}`, 2.9)}
    ${outline(glasses[avatar.glasses].art, 4.5)}
    ${fringe(hairstyle, hairColour)}`;
}

export function portraitSvg(avatar, shape, id = "avatar-preview") {
  const circle = shape === "circle";
  const background = backgroundArt(avatar.background, id);
  const character = characterArt(avatar);
  const composition = circle
    ? `<defs><clipPath id="circle-${id}"><circle cx="200" cy="200" r="200"/></clipPath></defs>
      <g clip-path="url(#circle-${id})">
        ${background}
        <g transform="translate(200 200) scale(.87) translate(-200 -200)">${character}</g>
      </g>`
    : `${background}${character}`;

  return `<svg xmlns="${svgNamespace}" viewBox="0 0 400 400" role="img" aria-label="${circle ? "Circle" : "Square"} avatar preview, ${backgrounds[avatar.background].label} background">
    ${composition}
  </svg>`;
}

export function thumbnailSvg(group, option, sex) {
  const skin = skins.honey;
  const hairColour = hairColours.plum.fill;
  let viewBox;
  let art;

  switch (group) {
    case "face":
      viewBox = "86 58 228 234";
      art = `${head(faces[option], skin, sex === "male")}<g fill="${ink}"><circle cx="169" cy="169" r="5"/><circle cx="231" cy="169" r="5"/></g>${outline(mouths.smile.art)}`;
      break;
    case "hair":
      viewBox = "76 0 248 310";
      art = `${hairLayer(hair[option].back, hairColour)}${head(faces.oval, skin)}${fringe(hair[option], hairColour)}`;
      break;
    case "facialHair":
      viewBox = "113 183 174 117";
      art = `${head(faces.oval, skin, true)}${beard(facialHair[option], hairColour)}${outline(mouths.neutral.art, 2.9)}`;
      break;
    case "eyes":
      viewBox = "130 143 140 56";
      art = outline(eyes[option].art);
      break;
    case "mouth":
      viewBox = "161 202 78 55";
      art = outline(mouths[option].art, 2.9);
      break;
    case "glasses":
      viewBox = "112 141 176 64";
      art = option === "none"
        ? outline('<circle cx="200" cy="173" r="18"/><path d="m187 160 26 26"/>', 4.5)
        : outline(glasses[option].art, 4.5);
      break;
    case "outfit":
      viewBox = "51 253 298 127";
      art = clothing(outfits[option], outfitColours.teal.fill, skin);
      break;
    case "background":
      viewBox = "0 0 400 400";
      art = backgroundArt(option, `thumb-${option}`);
      break;
  }

  const sizing = group === "background" ? ' preserveAspectRatio="xMidYMid slice"' : "";
  return `<svg viewBox="${viewBox}"${sizing} aria-hidden="true" focusable="false">${art}</svg>`;
}
