import { availableParts, choiceGroups, defaultAvatar } from "./catalogue.mjs";
import { ageRange } from "./age.mjs";

const version = "1";
const shapes = new Set(["square", "circle"]);
const inAgeRange = value => Number.isInteger(value) && value >= ageRange.min && value <= ageRange.max;

export function shareUrl(page, avatar, shape) {
  const parameters = new URLSearchParams({ avatar: version, shape });
  for (const { key } of choiceGroups) parameters.set(key, avatar[key]);
  if (inAgeRange(avatar.age) && avatar.age !== ageRange.neutral) parameters.set("age", avatar.age);
  const url = new URL(page);
  url.search = "";
  url.hash = parameters.toString();
  return url.href;
}

export function readShare(hash) {
  const parameters = new URLSearchParams(hash.slice(1));
  if (!parameters.has("avatar")) return null;
  if (parameters.get("avatar") !== version) return { error: "This avatar link uses an unsupported version." };

  // Version 1 links originally used Everyday when no style was supplied.
  const avatar = { ...defaultAvatar, style: "everyday" };
  const incomingShape = parameters.get("shape");
  let adjusted = incomingShape !== null && !shapes.has(incomingShape);
  const sharedAge = parameters.get("age");
  if (sharedAge !== null) {
    if (/^\d{2}$/.test(sharedAge) && inAgeRange(Number(sharedAge))) avatar.age = Number(sharedAge);
    else adjusted = true;
  }
  for (const { key, options } of choiceGroups) {
    const value = parameters.get(key);
    if (value === null) continue;
    if (Object.hasOwn(options, value)) avatar[key] = value;
    else adjusted = true;
  }
  for (const [key, options] of Object.entries(availableParts(avatar))) {
    if (!options.includes(avatar[key])) {
      adjusted ||= parameters.has(key);
      avatar[key] = options[0];
    }
  }
  return { avatar, shape: shapes.has(incomingShape) ? incomingShape : "square", adjusted };
}
