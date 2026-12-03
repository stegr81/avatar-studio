import { availableParts, choiceGroups, defaultAvatar, outfits, sections } from "./catalogue.mjs";
import { matchDescription } from "./description.mjs";
import { portraitSvg, thumbnailSvg } from "./illustration.mjs";
import { readShare, shareUrl } from "./share.mjs";
import { ageRange } from "./age.mjs";

const tabs = document.querySelector("#tabs");
const panels = document.querySelector("#panels");
const portrait = document.querySelector("#portrait");
const compactPreview = document.querySelector("#compact-preview");
const compactPortrait = document.querySelector("#compact-portrait");
const randomise = document.querySelector("#randomise");
const reset = document.querySelector("#reset");
const shapes = document.querySelector("#export-shape");
const download = document.querySelector("#download");
const shareButton = document.querySelector("#share");
const shareStatus = document.querySelector("#share-status");
const shareField = document.querySelector("#share-field");
const shareInput = document.querySelector("#share-url");
const status = document.querySelector("#status");
const describePanel = document.querySelector("#describe-panel");
const describeForm = document.querySelector("#describe-form");
const describeText = document.querySelector("#describe-text");
const describeResult = document.querySelector("#describe-result");
const describePreviewLink = document.querySelector("#describe-preview-link");
const groups = choiceGroups;
const exportSize = 1024;
const pixelSize = 64;
let avatar = { ...defaultAvatar };
let exportShape = "square";
let pixelFrame;
const savedParts = new Map();

function displayPixelFrame(target, frame, label) {
  const canvas = target.firstElementChild instanceof HTMLCanvasElement
    ? target.firstElementChild : document.createElement("canvas");
  canvas.className = "pixel-portrait";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", label);
  if (canvas.parentNode !== target) target.replaceChildren(canvas);
  frame.then(bitmap => {
    if (frame !== pixelFrame) return;
    canvas.width = canvas.height = pixelSize;
    canvas.getContext("2d").drawImage(bitmap, 0, 0);
  }, () => {});
}

function renderCompactPortrait() {
  if (compactPreview.hidden) return;
  if (pixelFrame) {
    displayPixelFrame(compactPortrait, pixelFrame, portrait.firstElementChild.getAttribute("aria-label"));
  } else {
    compactPortrait.innerHTML = portraitSvg(avatar, exportShape, "compact-preview");
  }
}

function renderAvatar() {
  document.querySelector("#apparent-age").value = avatar.age;
  document.querySelector("#age-value").value = avatar.age;
  document.querySelector("#reset-age").disabled = avatar.age === ageRange.neutral;
  const markup = portraitSvg(avatar, exportShape);
  pixelFrame = null;
  if (avatar.style === "pixel") {
    const artwork = document.createElement("template");
    artwork.innerHTML = markup;
    const svg = artwork.content.firstElementChild;
    pixelFrame = rasterPixelArtwork(svg);
    displayPixelFrame(portrait, pixelFrame, svg.getAttribute("aria-label"));
  } else {
    portrait.innerHTML = markup;
  }
  renderCompactPortrait();
  shareStatus.textContent = "";
  shareField.hidden = true;
}

function renderChoices({ key, options, swatches, categories, textOnly }) {
  const choiceClass = textOnly ? "segment" : swatches ? "choice colour-choice" : "choice";
  const choices = Object.entries(options).map(([id, option]) => {
    const inputId = `choice-${key}-${id}`;
    const artwork = textOnly ? "" : swatches
      ? `<span class="swatch" style="--swatch:${option.fill}" aria-hidden="true"></span>`
      : `<span class="option-art">${thumbnailSvg(key, id, avatar)}</span>`;
    const textClass = swatches ? "visually-hidden" : "option-name";
    const title = swatches ? ` title="${option.label}"` : "";

    return `<label class="${choiceClass}" for="${inputId}"${title}>
      <input class="visually-hidden" type="radio" id="${inputId}" name="${key}" value="${id}">
      ${artwork}<span class="${textClass}">${option.label}</span>
    </label>`;
  }).join("");

  const className = textOnly ? "segmented-control" : swatches ? "swatches" : "options";
  return `<div class="${className}${categories && key === "background" ? " background-options" : ""}">${choices}</div>`;
}

function renderGroup(group) {
  const { key, label, swatches, categories } = group;
  const choices = categories
    ? categories.map(category => `<div class="option-category">
        <h3>${category.label}</h3>
        ${renderChoices({ ...group, options: category.options })}
      </div>`).join("")
    : renderChoices(group);

  return `<fieldset class="group" id="group-${key}">
      <legend${categories ? ' class="visually-hidden"' : ""}>${label}${swatches ? ` <span class="colour-name" data-colour-for="${key}"></span>` : ""}</legend>
      ${key === "hair" ? '<p class="group-hint" id="period-hair-hint" hidden></p>' : ""}
      ${choices}
    </fieldset>`;
}

function renderEditor() {
  tabs.innerHTML = sections.map(({ key, label, icon }) => `<button type="button" class="tab" id="tab-${key}" role="tab" aria-controls="panel-${key}" aria-selected="false" tabindex="-1">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${icon}"/></svg><span>${label}</span>
  </button>`).join("");
  panels.innerHTML = sections.map(({ key, groups }) => `<div class="panel" id="panel-${key}" role="tabpanel" aria-labelledby="tab-${key}" hidden>
    ${groups.map(group => renderGroup(group) + (group.key === "face" ? renderAgeControl() : "")).join("")}
  </div>`).join("");

  const pixelThumbnail = panels.querySelector('label[for="choice-style-pixel"] .option-art');
  const artwork = document.createElement("template");
  artwork.innerHTML = portraitSvg({ ...defaultAvatar, glasses: "none" }, "square", "pixel-thumbnail");
  rasterPixelArtwork(artwork.content.firstElementChild).then(bitmap => {
    bitmap.className = "pixel-thumbnail";
    bitmap.setAttribute("aria-hidden", "true");
    pixelThumbnail.replaceChildren(bitmap);
  }, () => {});
}

function renderAgeControl() {
  return `<div class="age-control">
    <div class="age-heading">
      <label for="apparent-age">Apparent age</label>
      <output id="age-value" for="apparent-age">${ageRange.neutral}</output>
      <button class="button button-quiet" id="reset-age" type="button" disabled>Reset age</button>
    </div>
    <input id="apparent-age" type="range" min="${ageRange.min}" max="${ageRange.max}" step="1" value="${ageRange.neutral}">
    <div class="age-endpoints" aria-hidden="true"><span>${ageRange.min}</span><span>${ageRange.max}</span></div>
  </div>`;
}

function selectTab(selected) {
  for (const tab of tabs.children) {
    const active = tab === selected;
    tab.setAttribute("aria-selected", active);
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}

function updateColourName({ key, options, swatches }) {
  if (swatches) {
    panels.querySelector(`[data-colour-for="${key}"]`).textContent = options[avatar[key]].label;
  }
}

function refreshThumbnails(group) {
  for (const choice of panels.querySelectorAll(`#group-${group} .choice`)) {
    const id = choice.querySelector("input").value;
    choice.querySelector(".option-art").innerHTML = thumbnailSvg(group, id, avatar);
  }
}

function updateSexOptions() {
  panels.querySelector("#group-facialHair").hidden = avatar.sex !== "male";
  refreshThumbnails("face");
}

function updateHeadwearOptions() {
  panels.querySelector("#group-headwearColour").hidden = avatar.headwear === "none";
  refreshThumbnails("headwear");
}

function updateStyleOptions(available) {
  for (const [group, ids] of Object.entries(available)) {
    for (const input of panels.querySelectorAll(`#group-${group} input`)) {
      input.disabled = !ids.includes(input.value);
      input.closest("label").hidden = input.disabled;
    }
  }
  const period = avatar.style === "period";
  panels.querySelector("#group-costume").hidden = !period;
  panels.querySelector("#group-outfit").hidden = period;
  const hint = document.querySelector("#period-hair-hint");
  hint.hidden = !period;
  hint.textContent = period ? `Hairstyles for ${outfits[avatar.costume].label}.` : "";
  panels.querySelector("#group-graphic").hidden = period || !outfits[avatar.outfit].graphic;
  for (const group of ["hair", "facialHair", "eyes", "glasses", "mouth", "outfit"]) refreshThumbnails(group);
}

function partScope(key, selection) {
  if (selection.style === "sitcom" || selection.style === "comic") return `${key}:${selection.style}`;
  if (key === "eyes" || key === "mouth") return key;
  if (selection.style === "anime") return `${key}:anime`;
  if (selection.style === "pixel") return `${key}:pixel`;
  if (key === "hair" && selection.style === "period") return `hair:${selection.costume}`;
  return `${key}:everyday`;
}

function applyAvatar(changes) {
  const next = { ...avatar, ...changes };
  const available = availableParts(next);
  for (const [key, ids] of Object.entries(available)) {
    const scope = partScope(key, next);
    if (!Object.hasOwn(changes, key) && scope !== partScope(key, avatar)) next[key] = savedParts.get(scope) ?? next[key];
    if (!ids.includes(next[key])) next[key] = ids[0];
    savedParts.set(scope, next[key]);
  }
  avatar = next;
  for (const group of groups) {
    panels.querySelector(`input[name="${group.key}"][value="${avatar[group.key]}"]`).checked = true;
    updateColourName(group);
  }
  updateSexOptions();
  updateHeadwearOptions();
  updateStyleOptions(available);
  renderAvatar();
}

describeForm.addEventListener("submit", event => {
  event.preventDefault();
  const description = describeText.value.trim();
  if (!description) {
    describeResult.textContent = "Enter a few details about your avatar.";
    describePreviewLink.hidden = true;
    describeText.focus();
    return;
  }

  const { selected, unmatched, notes } = matchDescription(description, avatar);
  const matches = groups.filter(({ key }) => Object.hasOwn(selected, key));
  if (matches.length) applyAvatar(selected);

  const list = matches.map(({ key, label, options }) => `${label.toLowerCase()} — ${options[selected[key]].label.toLowerCase()}`);
  const summary = list.length ? `Matched ${list.join(", ")}.` : "No catalogue options matched.";
  const missing = unmatched.length ? `Couldn't match ${unmatched.map(phrase => `“${phrase}”`).join(", ")}.` : "";
  describeResult.textContent = [summary, missing, ...notes].filter(Boolean).join(" ");
  describePreviewLink.hidden = !matches.length;
});

function clearDescriptionResult() {
  describeResult.textContent = "";
  describePreviewLink.hidden = true;
}

describeText.addEventListener("input", clearDescriptionResult);

tabs.addEventListener("click", event => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) selectTab(tab);
});

tabs.addEventListener("keydown", event => {
  const tabList = [...tabs.children];
  const currentIndex = tabList.indexOf(event.target);
  const lastIndex = tabList.length - 1;
  let nextIndex;

  switch (event.key) {
    case "ArrowLeft": nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1; break;
    case "ArrowRight": nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1; break;
    case "Home": nextIndex = 0; break;
    case "End": nextIndex = lastIndex; break;
    default: return;
  }

  event.preventDefault();
  selectTab(tabList[nextIndex]);
  tabList[nextIndex].focus();
});

panels.addEventListener("change", ({ target }) => {
  if (!target.matches('input[type="radio"]')) return;
  if (["style", "costume", "outfit", "face", "hair"].includes(target.name)) {
    applyAvatar({ [target.name]: target.value });
    return;
  }
  if (target.name === "headwear" && target.value === "santa" && avatar.headwear === "none") {
    applyAvatar({ headwear: "santa", headwearColour: "cherry" });
    return;
  }
  avatar[target.name] = target.value;
  if (target.name === "eyes" || target.name === "mouth") savedParts.set(partScope(target.name, avatar), target.value);
  updateColourName(groups.find(group => group.key === target.name));
  if (target.name === "sex") {
    updateSexOptions();
    if (avatar.style === "sitcom" || avatar.style === "comic") {
      refreshThumbnails("hair");
      refreshThumbnails("eyes");
    }
  }
  if (target.name === "headwear" || target.name === "headwearColour") updateHeadwearOptions();
  if (target.name === "graphic") refreshThumbnails("outfit");
  renderAvatar();
});

shapes.addEventListener("change", ({ target }) => {
  exportShape = target.value;
  renderAvatar();
});

randomise.addEventListener("click", () => {
  const fixed = ["style", "costume", "sex", "background", "headwear", "headwearColour", "foreground"];
  if (avatar.sex !== "male") fixed.push("facialHair");
  if (avatar.style === "period") fixed.push("outfit");
  const available = availableParts(avatar);
  const selections = groups.filter(({ key }) => !fixed.includes(key)).map(({ key, options }) => {
    const ids = available[key] ?? Object.keys(options);
    return [key, ids[Math.floor(Math.random() * ids.length)]];
  });
  applyAvatar(Object.fromEntries(selections));
});

reset.addEventListener("click", () => {
  exportShape = "square";
  savedParts.clear();
  if (readShare(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  shapes.querySelector('input[value="square"]').checked = true;
  applyAvatar({ ...defaultAvatar });
  clearDescriptionResult();
});

shareButton.addEventListener("click", async () => {
  const link = shareUrl(location.href, avatar, exportShape);
  try {
    await navigator.clipboard.writeText(link);
    shareField.hidden = true;
    shareStatus.textContent = "Link copied.";
  } catch {
    shareInput.value = link;
    shareField.hidden = false;
    shareStatus.textContent = "Select and copy this link to share your avatar.";
    shareInput.focus();
    shareInput.select();
  }
});

function openSharedAvatar() {
  const result = readShare(location.hash);
  if (!result) return;
  if (result.error) {
    shareStatus.textContent = result.error;
    return;
  }
  savedParts.clear();
  exportShape = result.shape;
  shapes.querySelector(`input[value="${exportShape}"]`).checked = true;
  applyAvatar(result.avatar);
  clearDescriptionResult();
  shareStatus.textContent = result.adjusted ? "Opened shared avatar with defaults for unavailable choices." : "Opened shared avatar.";
}

async function rasterArtwork(svg, size) {
  const artwork = svg.cloneNode(true);
  artwork.setAttribute("width", size);
  artwork.setAttribute("height", size);
  const source = new XMLSerializer().serializeToString(artwork);
  const imageUrl = URL.createObjectURL(new Blob([source], { type: "image/svg+xml;charset=utf-8" }));

  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = imageUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0);
    return context;
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

async function rasterPixelArtwork(svg) {
  const context = await rasterArtwork(svg, pixelSize);
  const pixels = context.getImageData(0, 0, pixelSize, pixelSize);
  const { data } = pixels;
  for (let i = 0; i < data.length; i += 4) {
    // Use hard edges and 5-bit colour channels, as in 16-bit game palettes.
    for (let channel = i; channel < i + 3; channel++) {
      data[channel] = Math.round(data[channel] * 31 / 255) * 255 / 31;
    }
    data[i + 3] = data[i + 3] >= 128 ? 255 : 0;
  }
  context.putImageData(pixels, 0, 0);
  return context.canvas;
}

async function createPng(artwork, frame) {
  let canvas;
  if (frame) {
    const bitmap = await frame;
    canvas = document.createElement("canvas");
    canvas.width = canvas.height = exportSize;
    const context = canvas.getContext("2d");
    context.imageSmoothingEnabled = false;
    context.drawImage(bitmap, 0, 0, exportSize, exportSize);
  } else {
    canvas = (await rasterArtwork(artwork, exportSize)).canvas;
  }
  const png = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  if (!png) throw new Error("PNG encoding failed");
  return png;
}

download.addEventListener("click", async () => {
  download.disabled = true;
  status.hidden = true;

  try {
    const png = await createPng(portrait.firstElementChild, pixelFrame);
    const url = URL.createObjectURL(png);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "avatar.png";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    // Allow time for the browser's download handling to read the URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  } catch {
    status.textContent = "The PNG could not be created. Try downloading it again.";
    status.hidden = false;
  } finally {
    download.disabled = false;
  }
});

renderEditor();
const ageSlider = document.querySelector("#apparent-age");
ageSlider.addEventListener("input", () => {
  avatar.age = ageSlider.valueAsNumber;
  renderAvatar();
});
document.querySelector("#reset-age").addEventListener("click", () => {
  avatar.age = ageRange.neutral;
  renderAvatar();
  ageSlider.focus();
});
selectTab(tabs.firstElementChild);
applyAvatar(avatar);
openSharedAvatar();
window.addEventListener("hashchange", openSharedAvatar);

const stackedLayout = window.matchMedia("(max-width: 51.999rem)");
let mainPortraitVisible = true;
function updateCompactPreview() {
  compactPreview.hidden = !stackedLayout.matches || mainPortraitVisible;
  renderCompactPortrait();
}

const previewObserver = new IntersectionObserver(([entry]) => {
  mainPortraitVisible = entry.intersectionRatio >= .25;
  updateCompactPreview();
}, { threshold: .25 });
previewObserver.observe(portrait);
stackedLayout.addEventListener("change", updateCompactPreview);

randomise.disabled = false;
describePanel.hidden = false;
reset.disabled = false;
shapes.disabled = false;
download.disabled = false;
shareButton.disabled = false;
