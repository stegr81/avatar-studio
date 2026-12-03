import { availableParts, choiceGroups, outfits } from "./catalogue.mjs";

const catalogues = Object.fromEntries(choiceGroups.map(group => [group.key, group.options]));
const phrases = new Map();
const attributes = new Map();
const clauses = /([,.;:!?\n]+|\b(?:and|but|then|with|wearing)\b)/i;
const filler = new Set("a an the of for in front behind on by next near from at over to it i my me please make create give show put add use choose set avatar person someone want would like look looks is should be has have do shaped colour color coloured colored wearing sitting standing".split(" "));
const negations = new Set(["no", "without", "remove", "skip", "not", "dont"]);
const clearValues = { glasses: "none", facialHair: "none", headwear: "none", foreground: "none", background: "transparent" };

function wordsIn(text) {
  return text.toLowerCase().replace(/don['’]t/g, "dont").normalize("NFKD").replace(/\p{M}/gu, "").match(/[\p{L}\p{N}]+/gu) || [];
}

function addPhrases(group, value, labels) {
  for (const label of labels) phrases.set(wordsIn(label).join(" "), { group, value });
}

function addOptions(group, aliases, qualify = label => [label]) {
  for (const [value, { label }] of Object.entries(catalogues[group])) {
    if (value === "none" && label === "None") continue;
    addPhrases(group, value, [label, ...(aliases[value] || [])].flatMap(qualify));
  }
}

addOptions("sex", { female: ["woman"], male: ["man"] });
addOptions("style", {
  pixel: ["pixel style", "pixelated", "8 bit", "16 bit", "8 16 bit"],
  everyday: ["everyday style"], period: ["period style"], anime: ["anime style", "anime inspired", "manga style"],
  sitcom: ["sitcom", "cartoon sitcom", "sitcom style", "family guy", "family guy style"],
  comic: ["comic", "comic style", "comic book", "comic book style", "inked comic"],
});
addOptions("face", {}, label => [`${label} face`, `${label} shaped face`, `face shape ${label}`, `face ${label}`]);
addOptions("hair", {
  bob: ["bob", "bob haircut", "side swept hair"],
  crop: ["short hair", "short haircut", "cropped hair", "short swept hair"],
  curls: ["curly hair", "curly", "curls", "afro"],
  bun: ["hair bun", "bun", "top knot"],
  buzz: ["buzzcut", "buzzed hair", "close cropped hair", "shaved hair", "very short hair"],
  sidePart: ["side parted hair", "side parted"], shortCoils: ["coily hair", "coils"],
  waves: ["long hair", "long wavy hair", "wavy hair", "waves"], bald: ["shaved head"],
  tudorBraids: ["braided crown hair"], renaissanceRinglets: ["ringlets"], modMop: ["mop top"], decoWaves: ["finger waves"],
  animeSpikes: ["spiky hair", "jagged spiky hair"], animePonytail: ["ponytail"], animeFringe: ["split bangs"],
});
addOptions("eyes", { bright: ["sparkly"], happy: ["smiling"], calm: ["relaxed"], wide: ["wide open"] }, label => [
  `${label} eyes`, `eyes ${label}`, ...(label === "Deadpan" ? ["deadpan", "deadpan stare"] : []),
  ...(label === "Side-eye" ? ["side-eye", "sideways glance"] : []),
]);
addOptions("glasses", { round: ["circular"], square: ["rectangular"] }, label => [`${label} glasses`, `${label} spectacles`, `${label} frames`]);
addOptions("facialHair", {
  none: ["clean shaven", "beardless"], moustache: ["mustache"], stubble: ["short stubble", "five o clock shadow"],
  short: ["trimmed beard"], full: ["long beard", "thick beard", "beard"],
});
addOptions("headwear", {
  beanie: ["beanie", "knit hat", "knitted hat"], pomPom: ["pom pom", "pompom", "pompom hat"],
  cap: ["cap", "ball cap", "baseball hat"], bucket: ["bucket"], earflap: ["ear flap hat", "earflaps"],
  flatCap: ["newsboy cap"], sunHat: ["sun hat", "wide brim hat"],
  ushanka: ["russian hat", "russian style hat", "fur hat"], antlers: ["antlers", "reindeer antlers"], santa: ["father christmas hat"],
});
addOptions("mouth", {
  grin: ["grinning", "big smile", "broad smile", "toothy smile", "laughing"], smile: ["smiling", "slight smile", "closed mouth smile"],
  neutral: ["neutral expression", "serious expression", "serious"], surprised: ["surprised expression"], smirk: ["smirking"],
});
addOptions("outfit", {
  jacket: ["blazer"], tee: ["tee", "tee shirt", "tshirt"], hoodie: ["hooded sweatshirt", "hooded jumper"], collared: ["button up shirt", "button down shirt", "shirt"],
  graphicTee: ["graphic tee", "printed shirt"], graphicHoodie: ["printed hoodie"],
  sailorUniform: ["sailor collar", "sailor outfit"], academyUniform: ["academy blazer", "school uniform"],
  adventureCloak: ["adventure cloak"], mageRobes: ["mage robe", "wizard robe", "wizard robes"],
  techwear: ["techwear", "cyberpunk jacket"], martialArtsGi: ["karate gi", "training gi"],
  comicVarsity: ["letterman jacket"], comicReporter: ["reporter jacket"], comicOveralls: ["overalls"],
}, label => [label, `${label} outfit`, `${label} costume`]);
addOptions("costume", { mod: ["1960s", "60s", "sixties", "mod"], deco: ["art deco", "1920s"] }, label => [label, `${label} outfit`, `${label} costume`]);
addOptions("graphic", { hola: ["hola graphic"], hello: ["hello graphic"], orbit: ["planet badge"] });
addOptions("foreground", { laptop: ["computer", "notebook computer"], mug: ["mug", "coffee cup", "cup of coffee"], book: ["book"], mic: ["mic", "podcast microphone"] });
addOptions("background", {
  transparent: ["clear"], gradient: ["gradient", "sunrise"], dots: ["polka dots", "dotted"],
  city: ["city", "cityscape", "skyline"], beach: ["seaside"], forest: ["woods", "woodland"], winter: ["snowy landscape", "snowy hills", "winter scene"],
  stars: ["night sky", "starry sky", "stars"], giza: ["pyramids", "giza"], colosseum: ["coliseum"],
  christmas: ["christmas", "christmas scene", "festive village"],
}, label => {
  const qualified = [`${label} background`, `${label} backdrop`, `background ${label}`, `backdrop ${label}`];
  return ["Lavender", "Mint", "Peach", "clear", "dotted"].includes(label) ? qualified : [label, ...qualified];
});

const garmentGroups = { hair: "hairColour", headwear: "headwearColour", outfit: "outfitColour", costume: "outfitColour" };
const contextWords = {
  hair: ["hair", "haired", "hairstyle", "haircut"], headwear: ["hat", "headwear"], outfit: ["outfit", "clothing", "clothes"],
  skin: ["skin tone", "skin", "complexion"], background: ["background", "backdrop"],
  eyes: ["eyes", "eye"], face: ["face"], glasses: ["glasses", "frames", "spectacles"],
  facialHair: ["facial hair", "beard"], foreground: ["foreground", "props", "prop"],
};
const anchors = new Map(Object.entries(contextWords).flatMap(([group, labels]) => labels.map(label => [label, { group }])));
const hairDescriptors = { short: "crop", cropped: "crop", long: "waves", wavy: "waves", curly: "curls", coily: "shortCoils", "very short": "buzz", "close cropped": "buzz" };

function addColours(group, aliases) {
  for (const [value, { label }] of Object.entries(catalogues[group])) {
    for (const name of [label, ...(aliases[value] || [])]) {
      const phrase = wordsIn(name).join(" ");
      if (!attributes.has(phrase)) attributes.set(phrase, {});
      attributes.get(phrase)[group] = value;
    }
  }
}

addColours("hairColour", { plum: ["plum"], black: ["black"], brown: ["brown", "brunette"], copper: ["ginger", "red"], gold: ["golden blonde", "blonde", "blond"], lilac: ["purple"], grey: ["gray", "silver"] });
addColours("headwearColour", { navy: ["navy blue", "dark blue", "blue"], clay: ["clay"], pine: ["pine", "forest green", "green"], sand: ["beige"], charcoal: ["gray", "grey", "black"], plum: ["purple"], cherry: ["red"], cream: ["white", "ivory"] });
addColours("outfitColour", { violet: ["purple"], paprika: ["red"], yellow: ["yellow", "gold"], navy: ["navy blue", "dark blue", "blue"], rose: ["pink"] });
addColours("skin", { porcelain: ["fair"], peach: ["light"], honey: ["medium"], caramel: ["tan"], chestnut: ["brown"], espresso: ["deep"] });
for (const value of ["lavender", "mint", "peach", "transparent"]) {
  if (!attributes.has(value)) attributes.set(value, {});
  attributes.get(value).background = value;
}
for (const [phrase, value] of Object.entries(hairDescriptors)) {
  if (!attributes.has(phrase)) attributes.set(phrase, {});
  attributes.get(phrase).hair = value;
}

function phraseAt(dictionary, words, start) {
  for (let end = Math.min(start + 5, words.length); start >= 0 && end > start; end--) {
    const value = dictionary.get(words.slice(start, end).join(" "));
    if (value) return { value, start, end };
  }
  return null;
}

function contextAt(words, start) {
  const option = phraseAt(phrases, words, start);
  const anchor = phraseAt(anchors, words, start);
  if (!anchor) return option;
  return option && option.end >= anchor.end ? option : anchor;
}

function followingContext(words, start) {
  for (let index = start; index < Math.min(start + 5, words.length); index++) {
    const match = contextAt(words, index);
    if (match && match.value.group !== "sex") return match;
  }
  return null;
}

function attributeAt(words, index) {
  const adjective = phraseAt(attributes, words, index);
  if (!adjective) return null;
  // Explicit nouns take priority over falling back to a nearby catalogue option.
  let context = followingContext(words, adjective.end);
  if (["colour", "color", "tone", "to"].includes(words[index - 1])) {
    const preceding = contextAt(words.slice(0, index), index - 2);
    if (preceding?.end >= index - 1) context = preceding;
  }
  if (!context) return null;
  const subject = context.value.group;
  const group = adjective.value[subject] ? subject : garmentGroups[subject];
  const value = adjective.value[group];
  return value ? { group, value, end: adjective.end, context } : null;
}

function matchClause(words, selected) {
  const consumed = new Set();
  const mark = (start, end) => { for (let index = start; index < end; index++) consumed.add(index); };

  for (let index = 0; index < words.length;) {
    if (negations.has(words[index])) {
      const context = followingContext(words, index + 1);
      const group = context?.value.group;
      if (!clearValues[group]) break;
      selected[group] = clearValues[group];
      mark(index, context.end);
      index = context.end;
      continue;
    }

    const attribute = attributeAt(words, index);
    const phrase = phraseAt(phrases, words, index);
    if (phrase && (!attribute || phrase.end > attribute.end)) {
      selected[phrase.value.group] = phrase.value.value;
      mark(index, phrase.end);
      index = phrase.end;
    } else if (attribute) {
      selected[attribute.group] = attribute.value;
      mark(index, attribute.end);
      if (!attribute.context.value.value) mark(attribute.context.start, attribute.context.end);
      index = attribute.end;
    } else {
      index++;
    }
  }

  return words.filter((word, index) => !consumed.has(index) && !filler.has(word)).join(" ");
}

export function matchDescription(description, currentAvatar) {
  const selected = {};
  const unmatched = [];
  const parts = description.split(clauses);
  let removing = false;
  for (let index = 0; index < parts.length; index += 2) {
    const words = wordsIn(parts[index]);
    const meaningful = words.filter(word => !filler.has(word));
    const bareGroup = anchors.get(meaningful.join(" "))?.group;
    const continuesRemoval = parts[index - 1]?.toLowerCase() === "and" && removing && clearValues[bareGroup];
    const remaining = matchClause(continuesRemoval ? ["no", ...words] : words, selected);
    if (remaining) unmatched.push(remaining);
    removing = !remaining && (continuesRemoval || negations.has(meaningful[0]));
  }
  const notes = [];

  if (selected.facialHair && selected.facialHair !== "none") {
    if (selected.sex === "female") {
      delete selected.facialHair;
      notes.push("Facial hair is available with the Male preset.");
    } else if (!selected.sex && currentAvatar.sex !== "male") {
      selected.sex = "male";
    }
  }
  if (selected.headwearColour && (selected.headwear ?? currentAvatar.headwear) === "none") {
    delete selected.headwearColour;
    notes.push("Choose a hat style to apply a headwear colour.");
  }
  if (selected.headwear === "santa" && currentAvatar.headwear === "none" && !selected.headwearColour) selected.headwearColour = "cherry";

  if (selected.costume && selected.style && selected.style !== "period") {
    delete selected.costume;
    notes.push("Choose the Period costumes style to apply a costume.");
  } else if (selected.costume) {
    selected.style = "period";
  }

  const anime = availableParts({ ...currentAvatar, style: "anime" });
  const everyday = availableParts({ ...currentAvatar, style: "everyday" });
  const sitcom = availableParts({ ...currentAvatar, style: "sitcom" });
  const comic = availableParts({ ...currentAvatar, style: "comic" });
  if (!selected.style) {
    if (outfits[selected.outfit]?.animeOnly || (anime.hair.includes(selected.hair) && !everyday.hair.includes(selected.hair))) {
      selected.style = "anime";
    } else if (comic.outfit.includes(selected.outfit)) {
      selected.style = "comic";
    } else if (sitcom.outfit.includes(selected.outfit) || ["eyes", "mouth"].some(key => sitcom[key].includes(selected[key]) && !everyday[key].includes(selected[key]))) {
      selected.style = "sitcom";
    }
  }
  const next = { ...currentAvatar, ...selected };
  const available = availableParts(next);
  if (selected.hair && !available.hair.includes(selected.hair)) {
    const costume = Object.values(catalogues.costume).find(item => item.hairstyles.includes(selected.hair));
    const style = anime.hair.includes(selected.hair) && !everyday.hair.includes(selected.hair) ? "the Anime style" : "the Everyday style";
    notes.push(`${catalogues.hair[selected.hair].label} is available with ${costume?.label ?? style}.`);
    delete selected.hair;
  }
  if (selected.face && !available.face.includes(selected.face)) {
    notes.push(`${catalogues.face[selected.face].label} face is unavailable in the selected style pack.`);
    delete selected.face;
  }
  for (const key of ["eyes", "mouth"]) {
    if (selected[key] && !available[key].includes(selected[key])) {
      notes.push(`${catalogues[key][selected[key]].label} is available with the Animated Sitcom pack.`);
      delete selected[key];
    }
  }
  if (selected.outfit && (next.style === "period" || !available.outfit.includes(selected.outfit))) {
    notes.push(`${outfits[selected.outfit].label} is unavailable in the selected style pack.`);
    delete selected.outfit;
  }
  const supportsGraphics = next.style === "everyday" || next.style === "pixel";
  if (selected.graphic && (!supportsGraphics || !outfits[next.outfit].graphic)) {
    if (supportsGraphics && ["tee", "hoodie"].includes(next.outfit)) {
      selected.outfit = next.outfit === "tee" ? "graphicTee" : "graphicHoodie";
    } else {
      delete selected.graphic;
      notes.push("Choose a Graphic T-shirt or Graphic hoodie to apply a shirt graphic.");
    }
  }
  return { selected, unmatched, notes };
}
