export const ageRange = Object.freeze({ min: 13, max: 60, neutral: 30 });

export function applyFaceTransform(art, transform) {
  return transform ? `<g transform="${transform}">${art}</g>` : art;
}

function around(cx, cy, sx, sy, dy = 0) {
  return `translate(${cx} ${(cy + dy).toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${-cx} ${-cy})`;
}

export function faceAge(age, skin, anime) {
  const { min, max, neutral } = ageRange;
  const value = Number.isFinite(age) ? Math.max(min, Math.min(max, age)) : neutral;
  const youth = Math.max(0, (neutral - value) / (neutral - min));
  const mature = Math.max(0, (value - neutral) / (max - neutral));
  if (!youth && !mature) return { details: "" };

  const details = youth ? `<g fill="${anime ? "#ed968f" : "#f19f96"}" opacity="${(.21 * youth).toFixed(3)}">
      <ellipse cx="146" cy="203" rx="14" ry="8"/><ellipse cx="254" cy="203" rx="14" ry="8"/>
    </g>` : `<g stroke="${skin.shade}" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M149 188q12 7 26 2m50 0q14 5 26-2m-82 54q11 4 18 4m26 0q7 0 18-4"
        stroke-width="${anime ? 2 : 2.4}" opacity="${(.83 * mature).toFixed(3)}"/>
      <path d="m136 173-9 3m10 3-7 5m134-11 9 3m-10 3 7 5m-88 15q-11 7-14 20m50-20q11 7 14 20"
        stroke-width="${anime ? 2.1 : 2.5}" opacity="${(.78 * mature).toFixed(3)}"/>
      <path d="M171 128q29-6 58 0m-43-11q14-3 28 0m-72 87 11 3m105-3-11 3m-54 49q7 2 14 0"
        stroke-width="1.7" opacity="${(.66 * mature ** 2).toFixed(3)}"/>
    </g>`;

  return {
    outline: around(200, 125, 1, 1 - .049 * youth + .021 * mature),
    eyes: around(200, 173, 1 + .025 * youth, 1 + .14 * youth - .09 * mature, 3 * youth - mature),
    brows: around(200, 149, 1, 1 + .08 * youth, 2 * youth - 2 * mature),
    nose: around(200, 193, 1 - .16 * youth, 1 - .22 * youth + .09 * mature, .7 * youth),
    mouth: around(200, 228, 1 - .04 * youth - .07 * mature, 1 - .10 * youth, -4 * youth + 1.5 * mature),
    details,
  };
}
