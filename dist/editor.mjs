import { defaultAvatar, hairstylesFor, outfits, sections } from "./catalogue.mjs";
import { matchDescription } from "./description.mjs";
import { portraitSvg, thumbnailSvg } from "./illustration.mjs";

const tabs = document.querySelector("#tabs");
const panels = document.querySelector("#panels");
const portrait = document.querySelector("#portrait");
const compactPreview = document.querySelector("#compact-preview");
const compactPortrait = document.querySelector("#compact-portrait");
const randomise = document.querySelector("#randomise");
const reset = document.querySelector("#reset");
const shapes = document.querySelector("#export-shape");
const download = document.querySelector("#download");
const status = document.querySelector("#status");
const describePanel = document.querySelector("#describe-panel");
const describeForm = document.querySelector("#describe-form");
const describeText = document.querySelector("#describe-text");
const describeResult = document.querySelector("#describe-result");
const describePreviewLink = document.querySelector("#describe-preview-link");
const groups = sections.flatMap(section => section.groups);
const exportSize = 1024;
let avatar = { ...defaultAvatar };
let exportShape = "square";
const savedHair = new Map();

function renderCompactPortrait() {
  if (!compactPreview.hidden) {
    compactPortrait.innerHTML = portraitSvg(avatar, exportShape, "compact-preview");
  }
}

function renderAvatar() {
  portrait.innerHTML = portraitSvg(avatar, exportShape);
  renderCompactPortrait();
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
    ${groups.map(renderGroup).join("")}
  </div>`).join("");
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

function updateOutfitOptions(availableHair) {
  for (const input of panels.querySelectorAll('#group-hair input')) {
    input.disabled = !availableHair.includes(input.value);
    input.closest("label").hidden = input.disabled;
  }
  const outfit = outfits[avatar.outfit];
  const hint = document.querySelector("#period-hair-hint");
  hint.hidden = !outfit.hairstyles;
  hint.textContent = outfit.hairstyles ? `Hairstyles for ${outfit.label}.` : "";
  panels.querySelector("#group-graphic").hidden = !outfit.graphic;
  refreshThumbnails("outfit");
}

function applyAvatar(nextAvatar) {
  const availableHair = hairstylesFor(nextAvatar.outfit);
  const wardrobe = outfits[nextAvatar.outfit].hairstyles ? nextAvatar.outfit : "everyday";
  const hairstyle = availableHair.includes(nextAvatar.hair) ? nextAvatar.hair : savedHair.get(wardrobe) ?? availableHair[0];
  avatar = { ...nextAvatar, hair: hairstyle };
  savedHair.set(wardrobe, hairstyle);
  for (const group of groups) {
    panels.querySelector(`input[name="${group.key}"][value="${avatar[group.key]}"]`).checked = true;
    updateColourName(group);
  }
  updateSexOptions();
  updateHeadwearOptions();
  updateOutfitOptions(availableHair);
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
  if (matches.length) applyAvatar({ ...avatar, ...selected });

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
  if (target.name === "outfit" || target.name === "hair") {
    applyAvatar({ ...avatar, [target.name]: target.value });
    return;
  }
  if (target.name === "headwear" && target.value === "santa" && avatar.headwear === "none") {
    applyAvatar({ ...avatar, headwear: "santa", headwearColour: "cherry" });
    return;
  }
  avatar[target.name] = target.value;
  updateColourName(groups.find(group => group.key === target.name));
  if (target.name === "sex") updateSexOptions();
  if (target.name === "headwear" || target.name === "headwearColour") updateHeadwearOptions();
  if (target.name === "graphic") refreshThumbnails("outfit");
  renderAvatar();
});

shapes.addEventListener("change", ({ target }) => {
  exportShape = target.value;
  renderAvatar();
});

randomise.addEventListener("click", () => {
  const fixed = ["sex", "background", "headwear", "headwearColour", "foreground"];
  if (avatar.sex !== "male") fixed.push("facialHair");
  if (outfits[avatar.outfit].hairstyles) fixed.push("outfit");
  const selections = groups.filter(({ key }) => !fixed.includes(key)).map(({ key, options }) => {
    let ids = Object.keys(options);
    if (key === "hair") ids = hairstylesFor(avatar.outfit);
    if (key === "outfit") ids = ids.filter(id => !outfits[id].hairstyles);
    return [key, ids[Math.floor(Math.random() * ids.length)]];
  });
  applyAvatar({ ...avatar, ...Object.fromEntries(selections) });
});

reset.addEventListener("click", () => {
  exportShape = "square";
  savedHair.clear();
  shapes.querySelector('input[value="square"]').checked = true;
  applyAvatar({ ...defaultAvatar });
  clearDescriptionResult();
});

async function createPng(svg) {
  const artwork = svg.cloneNode(true);
  artwork.setAttribute("width", exportSize);
  artwork.setAttribute("height", exportSize);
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
    canvas.width = exportSize;
    canvas.height = exportSize;
    canvas.getContext("2d").drawImage(image, 0, 0);
    const png = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!png) throw new Error("PNG encoding failed");
    return png;
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

download.addEventListener("click", async () => {
  download.disabled = true;
  status.hidden = true;

  try {
    const png = await createPng(portrait.firstElementChild);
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
selectTab(tabs.firstElementChild);
applyAvatar(avatar);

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
