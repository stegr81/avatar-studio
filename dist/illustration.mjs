import { defaultAvatar, eyes, faces, facialHair, glasses, hair, hairColours, mouths, outfits, outfitColours, skins } from "./catalogue.mjs";
import { backgroundArt, backgrounds } from "./backgrounds.mjs";
import { foregrounds, headwear, headwearColours, shirtGraphics } from "./accessories.mjs";
import { animeEyes, animeFaces, animeHair, animeMouths, animeOutfits } from "./anime.mjs";
import { applyFaceTransform, faceAge } from "./age.mjs";
import { sitcomBackHair, sitcomBeard, sitcomBrows, sitcomClothing, sitcomEyes, sitcomFaces, sitcomFringe, sitcomGlasses, sitcomHair, sitcomHead, sitcomMouths, sitcomNose, sitcomOutfits, sitcomOutline } from "./sitcom.mjs";
import { comicBeard, comicBrows, comicBuzz, comicClothing, comicEyes, comicFaces, comicGlasses, comicHair, comicHairLayer, comicHead, comicInk, comicMouths, comicNose, comicOutfits } from "./comic.mjs";

const ink = "#2c2135";
const svgNamespace = "http://www.w3.org/2000/svg";
const emptyChoice = '<circle cx="200" cy="173" r="18"/><path d="m187 160 26 26"/>';

function outline(art, width = 1.6) {
  return `<g color="${ink}" fill="none" stroke="${ink}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${art}</g>`;
}

function facePath(face, sex, anime = false) {
  if (anime) return animeFaces[face][sex];
  return sex === "male" ? faces[face].maleArt : faces[face].art;
}

function hatFit(face, sex, anime, dimensions) {
  // Scale around the brim so the crown adapts without moving the forehead seam.
  const { crown, halfWidth } = dimensions ?? faces[face].hatFit[sex === "male" ? "male" : "female"];
  const width = (halfWidth / 80) * (anime ? 1.08 : 1);
  const height = 1 + (81 - crown) / 135;
  return `translate(200 138) scale(${width} ${height}) translate(-200 -138)`;
}

function hatArt(style, colour) {
  return style.art(headwearColours[colour] || headwearColours.navy);
}

function head(path, skin, anime = false) {
  if (anime) {
    return outline(`<path d="m110 166-15-8-11 6-2 14 12 16 23 7m173-35 15-8 11 6 2 14-12 16-23 7" fill="${skin.fill}"/>
      <path d="m90 172 6-5 13 7m201-2-6-5-13 7" fill="none" stroke="${skin.shade}" stroke-width="2.4"/>
      <path d="${path}" fill="${skin.fill}"/>`, 3.2);
  }
  return `<path d="M128 170c-12-10-27-3-27 10 0 15 13 24 29 24m142-34c12-10 27-3 27 10 0 15-13 24-29 24" fill="${skin.shade}"/>
    <path d="M123 174c-8-6-19-1-18 8s10 15 20 14m152-22c8-6 19-1 18 8s-10 15-20 14" fill="${skin.fill}"/>
    <path d="${path}" fill="${skin.fill}"/>`;
}

function hairLayer(path, colour, anime = false) {
  return path ? outline(`<path d="${path}" fill="${colour}"/>`, anime ? 3.2 : 1.6) : "";
}

function fringe(style, colour, scalp, id, anime = false, scalpTransform) {
  if (style === hair.buzz) {
    return `<defs>
      <clipPath id="hairline-${id}"><path d="M0 0h400v163H277l-8-10-5-20c-16-12-38-17-64-17s-48 5-64 17l-5 20-8 10H0Z"/></clipPath>
      <pattern id="stipple-${id}" width="7" height="8" patternUnits="userSpaceOnUse">
        <circle cx="1.6" cy="2.5" r=".9" fill="#fff" opacity=".32"/><circle cx="5.3" cy="6" r=".75" fill="#241928" opacity=".46"/>
      </pattern>
    </defs><g clip-path="url(#hairline-${id})">
      <g transform="translate(200 152) scale(1.032) translate(-200 -152)">
        ${applyFaceTransform(`<path d="${scalp}" fill="${colour}"/><path d="${scalp}" fill="url(#stipple-${id})"/>`, scalpTransform)}
      </g>
    </g>`;
  }
  if (!style.front) return "";
  if (anime) {
    return `${hairLayer(style.front, colour, true)}<defs><clipPath id="hair-planes-${id}"><path d="${style.front}"/></clipPath></defs>
      <g clip-path="url(#hair-planes-${id})">
        <path d="${style.shade ?? ""}" fill="#351c43" opacity=".42"/>
        <path d="${style.shine ?? ""}" fill="#fff1e8" opacity=".31"/>
      </g>
      <path d="${style.detail}" fill="none" stroke="#fff2e9" stroke-opacity=".4" stroke-width="2.7" stroke-linecap="round"/>`;
  }
  return `${hairLayer(style.front, colour)}<path d="${style.detail}" fill="none" stroke="#fff" stroke-opacity=".23" stroke-width="2.6" stroke-linecap="round"/>`;
}

function beard(option, colour) {
  return outline(`<g fill="${colour}" color="${colour}">${option.art}</g>`);
}

function animeClothing(art, colour, skin) {
  return outline(`<g style="--fabric:${colour}">
    <path d="M168 241h64l2 31 13 13-20 33h-54l-20-33 13-13Z" fill="${skin.fill}"/>
    <path d="m169 239 64 3 1 29-20 13-37-5-11-10Z" fill="${skin.shade}" stroke="none"/>
    <path d="M157 278l18 13 25 8 25-8 18-13 56 15 25 35 17 79H59l17-79 25-35Z" fill="${colour}"/>
    <path d="m102 296 25 14-13 38-7 59H63l16-75Zm196 0-25 14 13 38 7 59h44l-16-75Z" fill="#3a2448" opacity=".34" stroke="none"/>
    <path d="m85 333 25-17m205 17-25-17" fill="none" stroke="#fff1e8" stroke-width="2.4" opacity=".55"/>
    ${art}
  </g>`, 3.1);
}

function clothing(style, colour, skin, graphic) {
  return outline(`<g style="--fabric:${colour}">
    <path fill="${skin.fill}" d="M170 239h60v33c0 9 6 13 13 17-8 13-23 22-43 22s-35-9-43-22c7-4 13-8 13-17Z"/>
    <path fill="${skin.shade}" stroke="none" d="M172 240h56v24c-10 8-23 13-36 13-7 0-13-1-21-3l1-7Z"/>
    <path fill="${colour}" d="M161 272c8 13 21 23 39 23s31-10 39-23l46 15c30 10 51 35 58 69l10 51H47l10-51c7-34 28-59 58-69Z"/>
    ${style.art}
    ${style.graphic ? shirtGraphics[graphic]?.art ?? shirtGraphics.hola.art : ""}
  </g>`);
}

function characterHeadwear(avatar, id, dimensions) {
  const hat = headwear[avatar.headwear];
  const wearsHat = Boolean(hat?.art);
  const tucksHair = wearsHat && !hat.open;
  const fit = wearsHat ? hatFit(avatar.face, avatar.sex, avatar.style === "anime", dimensions) : "";
  const showHair = art => tucksHair ? `<g clip-path="url(#hat-hair-${id})">${art}</g>` : art;
  const hatClip = tucksHair ? `<defs><clipPath id="hat-hair-${id}">
    <path transform="${fit}" d="M0 160c40 0 73 0 96-9 10-4 18-16 25-19 47-17 111-17 158 0 7 3 15 15 25 19 23 9 56 9 96 9v340H0Z"/>
  </clipPath></defs>` : "";
  const fittedHat = wearsHat ? `<g transform="${fit}">${hatArt(hat, avatar.headwearColour)}</g>` : "";
  return { showHair, hatClip, fittedHat };
}

function sitcomCharacterArt(avatar, id) {
  const skin = skins[avatar.skin];
  const age = faceAge(avatar.age, skin, false);
  const hairColour = hairColours[avatar.hairColour].fill;
  const scalp = sitcomFaces[avatar.face][avatar.sex];
  const { showHair, hatClip, fittedHat } = characterHeadwear(avatar, id, sitcomFaces[avatar.face]);
  const male = avatar.sex === "male";

  return `${hatClip}${showHair(sitcomBackHair(sitcomHair[avatar.hair], hairColour))}
    ${sitcomClothing(sitcomOutfits[avatar.outfit], outfitColours[avatar.outfitColour].fill, skin)}
    ${applyFaceTransform(sitcomHead(scalp, skin), age.outline)}
    ${age.details}
    ${male ? sitcomBeard(avatar.facialHair, avatar.face, hairColour, id, age.outline) : ""}
    ${sitcomOutline(applyFaceTransform(sitcomBrows(avatar.eyes, male), age.brows)
      + applyFaceTransform(sitcomEyes[avatar.eyes], age.eyes)
      + `<g transform="translate(10 0)">${applyFaceTransform(sitcomMouths[avatar.mouth], age.mouth)}</g>`, 3.2)}
    ${sitcomOutline(applyFaceTransform(sitcomGlasses[avatar.glasses], age.eyes), 4)}
    ${sitcomOutline(applyFaceTransform(sitcomNose(skin), age.nose), 3.2)}
    ${showHair(sitcomFringe(avatar.hair, hairColour, scalp, id, age.outline))}
    <g stroke-linecap="round" stroke-linejoin="round">${fittedHat}${foregrounds[avatar.foreground]?.art || ""}</g>`;
}

function comicFringe(option, scalp, colour, id, transform) {
  if (option === "buzz") return comicBuzz(scalp, colour, id, transform);
  return comicHairLayer(hair[option].front, colour, hair[option].detail);
}

function comicCharacterArt(avatar, id) {
  const skin = skins[avatar.skin];
  const age = faceAge(avatar.age, skin, false);
  const colour = hairColours[avatar.hairColour].fill;
  const face = comicFaces[avatar.face];
  const scalp = face[avatar.sex];
  const { showHair, hatClip, fittedHat } = characterHeadwear(avatar, id, face);
  return `${hatClip}${showHair(comicHairLayer(hair[avatar.hair].back, colour))}
    ${comicClothing(comicOutfits[avatar.outfit], outfitColours[avatar.outfitColour].fill, skin, id)}
    ${applyFaceTransform(comicHead(scalp, skin, id), age.outline)}
    ${age.details}
    ${avatar.sex === "male" ? comicBeard(avatar.facialHair, scalp, colour, id, age.outline) : ""}
    ${comicInk(applyFaceTransform(comicBrows, age.brows) + applyFaceTransform(comicEyes[avatar.eyes], age.eyes)
      + applyFaceTransform(comicMouths[avatar.mouth], age.mouth), 3.6)}
    ${comicInk(applyFaceTransform(comicGlasses[avatar.glasses], age.eyes), 4.5)}
    ${comicInk(applyFaceTransform(comicNose(skin), age.nose), 3.6)}
    ${showHair(comicFringe(avatar.hair, scalp, colour, id, age.outline))}
    <g stroke-linecap="round" stroke-linejoin="round">${fittedHat}${foregrounds[avatar.foreground]?.art || ""}</g>`;
}

function characterArt(avatar, id) {
  if (avatar.style === "comic") return comicCharacterArt(avatar, id);
  if (avatar.style === "sitcom") return sitcomCharacterArt(avatar, id);
  const anime = avatar.style === "anime";
  const skin = skins[avatar.skin];
  const age = faceAge(avatar.age, skin, anime);
  const hairColour = hairColours[avatar.hairColour].fill;
  const hairstyle = (anime ? animeHair : hair)[avatar.hair];
  const scalp = facePath(avatar.face, avatar.sex, anime);
  const wornOutfit = avatar.style === "period" ? avatar.costume : avatar.outfit;
  const torso = anime ? animeClothing(animeOutfits[wornOutfit], outfitColours[avatar.outfitColour].fill, skin)
    : clothing(outfits[wornOutfit], outfitColours[avatar.outfitColour].fill, skin, avatar.graphic);
  const { showHair, hatClip, fittedHat } = characterHeadwear(avatar, id);
  const male = avatar.sex === "male";
  const features = anime ? {
    brows: `<path d="M137 147q23-12 43 1m40 0q20-13 43-1" stroke-width="${male ? 4.6 : 3.3}"/>`,
    nose: `<path d="m202 185-12 20 16 2-7-6Z" fill="${skin.shade}" opacity=".75" stroke="none"/><path d="m195 204 9 2" stroke-width="2.2"/><path d="m202 191-2 8" fill="none" stroke="#fff1db" stroke-opacity=".6" stroke-width="2.2"/>`,
    cheeks: '<path d="m126 195 27 3-8 7-12-1Zm148 0-27 3 8 7 12-1Z" fill="#e78596" opacity=".61"/><path d="m133 202 5-6m4 8 5-6m106 4 5-6m4 8 5-6" fill="none" stroke="#a8526b" stroke-width="1.4" opacity=".78"/>',
  } : male ? {
    brows: '<path stroke-width="7" d="M142 150c10-4 24-5 39-1m38 0c15-4 29-3 39 1"/>',
    nose: '<path d="M198 176c-2 6-6 12-9 17-3 4-2 8 2 10 5 2 13 2 18 0 4-2 5-5 2-9"/><path d="M197 197q3-2 6 0" stroke-width="2.2"/>',
    cheeks: `<path d="M137 197q11 6 24 8c-4 6-20 6-24-8Zm126 0q-11 6-24 8c4 6 20 6 24-8Z" fill="${skin.shade}" opacity=".45"/>`,
  } : {
    brows: '<path stroke-width="4.6" d="M146 150c10-7 24-7 32-3m44 0c8-4 22-4 32 3"/>',
    nose: '<path d="M199 178c-3 9-7 16-9 23-1 5 5 8 10 8 3 0 6-1 8-3"/>',
    cheeks: '<g fill="#e38082" opacity=".40"><ellipse cx="148" cy="201" rx="12" ry="6"/><ellipse cx="252" cy="201" rx="12" ry="6"/></g>',
  };
  const facialHairStyle = facialHair[avatar.facialHair];

  const animeShadePath = avatar.hair === "bald"
    ? "M248 66h70v230H177l74-58 18-30-5-62Z"
    : "M91 65h227v229H180l74-58 18-42-9-51-38 10-3-13-45 20 7-19-57 18-35-10Z";
  const celShading = anime ? `<defs><clipPath id="face-shade-${id}"><path d="${scalp}"/></clipPath></defs>
    <g clip-path="url(#face-shade-${id})"><path fill="${skin.shade}" opacity=".48" d="${animeShadePath}"/>
      <path d="m109 180 11 24 26 30 40 31-52-24-23-27Z" fill="#ffe9d3" opacity=".31"/></g>` :
    avatar.style === "pixel" ? `<defs><clipPath id="face-shade-${id}"><path d="${scalp}"/></clipPath></defs>
    <g clip-path="url(#face-shade-${id})">
      <path d="M287.5 62.5H325V287.5H168.75V275H225V262.5H243.75V243.75H256.25V218.75H268.75V187.5H281.25V137.5H287.5Z" fill="${skin.shade}" opacity=".55"/>
      <path d="M125 137.5h12.5v12.5H125zM118.75 150H125v25h-6.25z" fill="#fff1dd" opacity=".55"/>
    </g>` : "";

  return `${hatClip}${showHair(hairLayer(hairstyle.back, hairColour, anime))}
    ${torso}
    ${applyFaceTransform(head(scalp, skin, anime) + celShading, age.outline)}
    ${features.cheeks}
    ${age.details}
    ${male && facialHairStyle?.art ? applyFaceTransform(beard(facialHairStyle, hairColour), age.outline) : ""}
    ${outline(applyFaceTransform(`<g stroke="${hairColour}">${features.brows}</g>`, age.brows)
      + applyFaceTransform(anime ? animeEyes[avatar.eyes] : eyes[avatar.eyes].art, age.eyes)
      + applyFaceTransform(`<g stroke="${skin.shade}">${features.nose}</g>`, age.nose)
      + applyFaceTransform(anime ? animeMouths[avatar.mouth] : mouths[avatar.mouth].art, age.mouth), anime ? 2.4 : 2.9)}
    ${outline(glasses[avatar.glasses].art, 4)}
    ${showHair(fringe(hairstyle, hairColour, scalp, id, anime, age.outline))}
    <g stroke-linecap="round" stroke-linejoin="round">${fittedHat}${foregrounds[avatar.foreground]?.art || ""}</g>`;
}

export function portraitSvg(avatar, shape, id = "avatar-preview") {
  const circle = shape === "circle";
  const background = backgroundArt(avatar.background, id);
  const character = characterArt(avatar, id);
  const composition = circle
    ? `<defs><clipPath id="circle-${id}"><circle cx="200" cy="200" r="200"/></clipPath></defs>
      <g clip-path="url(#circle-${id})">
        ${background}
        ${character}
      </g>`
    : `${background}${character}`;

  return `<svg xmlns="${svgNamespace}" viewBox="0 0 400 400" overflow="hidden" role="img" aria-label="${circle ? "Circle" : "Square"} avatar preview, ${backgrounds[avatar.background].label} background">
    ${composition}
  </svg>`;
}

export function thumbnailSvg(group, option, avatar) {
  const skin = skins.honey;
  const hairColour = hairColours.plum.fill;
  const anime = avatar.style === "anime";
  const sitcom = avatar.style === "sitcom";
  const comic = avatar.style === "comic";
  const id = `comic-${group}-${option}`;
  let viewBox;
  let art;

  switch (group) {
    case "style":
      viewBox = "44 13 312 392";
      art = characterArt({ ...defaultAvatar, style: option, glasses: "none",
        ...(option === "period" && { hair: "tudorBraids" }),
        ...(option === "anime" && { hair: "animeFringe", outfit: "sailorUniform", outfitColour: "navy" }),
        ...(option === "sitcom" && { hair: "sidePart", outfit: "sitcomBowling", outfitColour: "paprika", eyes: "bright", mouth: "awkwardGrin" }),
        ...(option === "comic" && { face: "square", hair: "crop", outfit: "comicVarsity", outfitColour: "yellow", eyes: "calm", mouth: "smirk" }),
      }, `style-thumb-${option}`);
      break;
    case "face":
      viewBox = "86 58 228 234";
      art = comic && comicFaces[option]
        ? `${comicHead(comicFaces[option][avatar.sex], skin, id)}${comicInk(comicEyes.bright + comicNose(skin) + comicMouths.smirk)}`
        : sitcom && sitcomFaces[option]
        ? `${sitcomHead(sitcomFaces[option][avatar.sex], skin)}${sitcomOutline(sitcomEyes.bright + sitcomNose(skin) + `<g transform="translate(10 0)">${sitcomMouths.smile}</g>`)}`
        : `${head(facePath(option, avatar.sex, anime && Boolean(animeFaces[option])), skin, anime)}<g fill="${ink}"><circle cx="169" cy="169" r="5"/><circle cx="231" cy="169" r="5"/></g>${outline(mouths.smile.art)}`;
      break;
    case "hair": {
      viewBox = "76 0 248 310";
      if (comic && comicHair.includes(option)) {
        const scalp = comicFaces[avatar.face][avatar.sex];
        art = `${comicHairLayer(hair[option].back, hairColour)}${comicHead(scalp, skin, id)}${comicFringe(option, scalp, hairColour, id)}`;
        break;
      }
      if (sitcom && sitcomHair[option]) {
        const scalp = sitcomFaces[avatar.face][avatar.sex];
        art = `${sitcomBackHair(sitcomHair[option], hairColour)}${sitcomHead(scalp, skin)}${sitcomFringe(option, hairColour, scalp, `hair-thumb-${option}`)}`;
        break;
      }
      const useAnimeHair = anime && Object.hasOwn(animeHair, option);
      const style = useAnimeHair ? animeHair[option] : hair[option];
      const scalp = facePath("oval", avatar.sex, anime);
      art = `${hairLayer(style.back, hairColour, useAnimeHair)}${head(scalp, skin, anime)}${fringe(style, hairColour, scalp, `hair-thumb-${option}`, useAnimeHair)}`;
      break;
    }
    case "facialHair":
      if (comic) {
        viewBox = "95 163 210 131";
        const scalp = comicFaces[avatar.face].male;
        art = `${comicHead(scalp, skin, id)}${comicBeard(option, scalp, hairColour, id)}${comicInk(comicNose(skin) + comicMouths.neutral)}`;
      } else if (sitcom) {
        viewBox = "95 164 210 129";
        art = `${sitcomHead(sitcomFaces[avatar.face].male, skin)}${sitcomBeard(option, avatar.face, hairColour, `beard-thumb-${option}`)}
          ${sitcomOutline(sitcomNose(skin) + `<g transform="translate(10 0)">${sitcomMouths.neutral}</g>`)}`;
      } else {
        viewBox = "113 183 174 117";
        art = `${head(faces.oval.maleArt, skin)}${beard(facialHair[option], hairColour)}${outline(mouths.neutral.art, 2.9)}`;
      }
      break;
    case "eyes":
      if (comic && comicEyes[option]) {
        viewBox = "130 126 140 70";
        art = comicInk(comicBrows + comicEyes[option]);
      } else if (sitcom || !eyes[option]) {
        viewBox = "130 110 140 91";
        art = sitcomOutline(sitcomBrows(option, avatar.sex === "male") + sitcomEyes[option]);
      } else {
        viewBox = "130 143 140 56";
        art = outline(anime ? animeEyes[option] : eyes[option].art, anime ? 2.4 : 1.6);
      }
      break;
    case "mouth":
      viewBox = "161 202 78 55";
      art = comic && comicMouths[option] ? comicInk(comicMouths[option])
        : sitcom || !mouths[option] ? sitcomOutline(sitcomMouths[option]) : outline(anime ? animeMouths[option] : mouths[option].art, anime ? 2.4 : 2.9);
      break;
    case "glasses":
      viewBox = comic ? "110 126 180 77" : sitcom ? "110 127 180 77" : "112 141 176 64";
      art = option === "none"
        ? outline(emptyChoice, 4.5)
        : comic ? comicInk(comicGlasses[option], 4.5) : sitcom ? sitcomOutline(sitcomGlasses[option], 4.5) : outline(glasses[option].art, 4.5);
      break;
    case "outfit":
    case "costume":
      viewBox = "45 253 310 150";
      if (comicOutfits[option]) {
        viewBox = "37 253 326 150";
        art = comicClothing(comicOutfits[option], outfitColours.teal.fill, skin, id);
        break;
      }
      if (sitcomOutfits[option]) {
        viewBox = "28 253 344 150";
        art = sitcomClothing(sitcomOutfits[option], outfitColours.teal.fill, skin);
        break;
      }
      art = ((anime || outfits[option].animeOnly) && animeOutfits[option])
        ? animeClothing(animeOutfits[option], outfitColours.teal.fill, skin)
        : clothing(outfits[option], outfitColours.teal.fill, skin, avatar.graphic);
      break;
    case "graphic":
      viewBox = "153 337 94 58";
      art = `<g stroke-linecap="round" stroke-linejoin="round">${shirtGraphics[option].art}</g>`;
      break;
    case "headwear": {
      const style = headwear[option];
      if (!style.art) {
        viewBox = "150 140 100 66";
        art = outline(emptyChoice, 4.5);
      } else {
        viewBox = style.viewBox ?? "42 14 316 143";
        art = `<g stroke-linecap="round" stroke-linejoin="round">${hatArt(style, avatar.headwearColour)}</g>`;
      }
      break;
    }
    case "foreground":
      viewBox = option === "none" ? "150 140 100 66" : "32 250 336 154";
      art = option === "none" ? outline(emptyChoice, 4.5) : foregrounds[option].art;
      break;
    case "background":
      viewBox = "0 0 400 400";
      art = backgroundArt(option, `thumb-${option}`);
      break;
  }

  const sizing = group === "background" ? ' preserveAspectRatio="xMidYMid slice"' : "";
  return `<svg viewBox="${viewBox}"${sizing} aria-hidden="true" focusable="false">${art}</svg>`;
}
