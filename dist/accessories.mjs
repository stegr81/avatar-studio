export const headwear = {
  none: { label: "None", art: "" },
  beanie: { label: "Beanie", art: `
    <circle cx="204" cy="35" r="21" fill="#eab49e"/>
    <path d="M94 111c5-51 42-79 106-79s101 28 106 79Z" fill="#b45d5b"/>
    <path d="M129 100c6-29 24-49 42-60m52-4c23 10 41 35 47 64" fill="none" stroke="#eab49e" stroke-opacity=".55" stroke-width="3"/>
    <rect x="89" y="100" width="222" height="34" rx="10" fill="#e08375"/>
    <path d="M104 113v9m15-9v9m15-9v9m15-9v9m15-9v9m15-9v9m15-9v9m15-9v9m15-9v9m15-9v9m15-9v9m15-9v9m15-9v9m15-9v9" stroke="#a65353" stroke-opacity=".45" stroke-width="2"/>` },
  cap: { label: "Baseball cap", art: `
    <path d="M97 117c5-48 40-76 96-76 54 0 94 28 107 68l-44 21H103Z" fill="#39736c"/>
    <path d="M127 113c9-37 28-63 59-72m16 3c28 9 48 28 58 55" stroke="#88b6a2" stroke-width="3" fill="none" opacity=".69"/>
    <ellipse cx="194" cy="42" rx="9" ry="4" fill="#286158"/>
    <path d="M101 122c55-11 117-17 171-17 23 0 53 5 59 13 7 8-6 17-22 18-34 3-59-5-79-6-37-2-67 1-116 6-8 1-15-6-13-14Z" fill="#29564f"/>
    <path d="M214 116c36-5 69-5 96 2" fill="none" stroke="#71a48f" stroke-width="3"/>` },
  bucket: { label: "Bucket hat", art: `
    <path d="M104 110c8-14 13-34 19-54 4-14 14-23 27-25 27-5 73-5 100 0 13 2 23 11 27 25 6 20 11 40 19 54Z" fill="#e3b66c"/>
    <path d="M109 89c58-10 121-10 182 0l8 24c-62-9-135-9-198 1Z" fill="#b5755f"/>
    <path d="M99 105c51-10 151-10 202 0l19 17c7 7 5 15-4 17-35 6-76-7-116-7s-81 13-116 7c-9-2-11-10-4-17Z" fill="#f3cc8d"/>
    <path d="M91 130c39 1 68-9 109-9s70 10 109 9" fill="none" stroke="#c68a5a" stroke-width="2.8"/>` },
  earflap: { label: "Earflap hat", art: `
    <path d="M94 137c0-62 43-108 106-108s106 46 106 108v44c0 30-14 51-30 44-9-4-11-15-11-30v-62H135v62c0 15-2 26-11 30-16 7-30-14-30-44Z" fill="#ad645c"/>
    <path d="M101 103c27-14 55-21 99-21s72 7 99 21l6 27c-25-12-62-15-105-15s-80 3-105 15Z" fill="#efaf88"/>
    <path d="m125 106 10-11 12 7m11-3 13-11 13 9m9-1 7-9 7 9m9 1 13-9 13 11m11 3 12-7 10 11" fill="none" stroke="#8a4e53" stroke-width="3.4"/>
    <path d="M117 219v34m166-34v34" stroke="#ad645c" stroke-width="3" fill="none"/>
    <circle cx="117" cy="255" r="8" fill="#efaf88"/><circle cx="283" cy="255" r="8" fill="#efaf88"/>` },
};

export const foregrounds = {
  none: { label: "None", art: "" },
  laptop: { label: "Laptop", art: `
    <path d="M59 382h282l23 13H36Z" fill="#3e446d"/>
    <path d="M72 300h256c10 0 15 6 14 14l-14 79H72l-14-79c-1-8 4-14 14-14Z" fill="#717ba9"/>
    <path d="M66 309h268l-1 7H67Z" fill="#9eaad3"/>
    <rect x="36" y="392" width="328" height="12" rx="4" fill="#515b89"/>
    <circle cx="200" cy="350" r="13" fill="#dde4f7"/>
    <path d="m194 350 4 4 8-9" fill="none" stroke="#717ba9" stroke-width="2.8"/>` },
  mug: { label: "Coffee mug", art: `
    <path d="M239 336c22-11 42-2 44 15 3 20-16 34-39 31m3-35c12-6 22-3 23 7 1 9-9 16-22 16" fill="#a8544e" fill-rule="evenodd"/>
    <path d="M153 326h97l-6 57c-1 12-12 21-25 21h-34c-14 0-24-9-25-21Z" fill="#e18773"/>
    <ellipse cx="202" cy="326" rx="48.5" ry="10.5" fill="#f6ae97"/>
    <ellipse cx="202" cy="327" rx="39" ry="6" fill="#493139"/>
    <path d="M193 369c-11-12-1-18 8-11 9-7 19-1 8 11l-8 8Z" fill="#fce1c8"/>` },
  book: { label: "Open book", art: `
    <path d="M81 320c32-8 79-9 119 15 40-24 87-23 119-15l17 84H64Z" fill="#465c67"/>
    <path d="M86 315c34-10 80-7 114 17v66c-35-24-84-25-124-16Zm228 0c-34-10-80-7-114 17v66c35-24 84-25 124-16Z" fill="#f6e7c9"/>
    <path d="M97 331c25-5 57-3 83 9m-86 7c29-5 61-2 86 9m-87 7c29-5 62 0 87 9m123-41c-25-5-57-3-83 9m86 7c-29-5-61-2-86 9m87 7c-29-5-62 0-87 9" fill="none" stroke="#b49d89" stroke-width="2.4"/>` },
  mic: { label: "Microphone", art: `
    <path d="M267 314v60c0 9-7 16-16 16h-9v13h87v-13h-17c-8 0-16-7-16-16v-60Z" fill="#5a637e"/>
    <rect x="250" y="258" width="63" height="101" rx="31" fill="#4a526f"/>
    <rect x="257" y="265" width="49" height="68" rx="24" fill="#9baac7"/>
    <path d="M265 289h33m-37 10h41m-39 10h37m-31 10h26" stroke="#556181" stroke-width="2.7"/>
    <path d="M240 319v15a41.5 41.5 0 0 0 83 0v-15" fill="none" stroke="#7d8bac" stroke-width="5"/>
    <circle cx="281.5" cy="345" r="3.4" fill="#ffc995"/>` },
};
