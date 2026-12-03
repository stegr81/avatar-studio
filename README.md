# Avatar Studio

Build an illustrated avatar from an original set of mix-and-match parts. Both Female and Male avatars share the hairstyle catalogue. Male avatars also have facial hair options that follow the selected hair colour. Choose a transparent, solid, patterned or illustrated background, then download a square or circular 1024 × 1024 PNG. Circular exports have transparent corners. The editor runs in the browser and all artwork is bundled locally.

Choose from six face shapes. On narrow screens, a compact live preview stays in view as you edit below the main preview.

Use **Face → Apparent age** to adjust the portrait from 13 to 60. **Reset age** returns to 30 and preserves the other selections. Age is included in PNG exports and share links.

Open **Describe your avatar** to apply catalogue choices from a short description. Try `short copper hair, round glasses, a navy pom-pom hat and a city skyline`. Options you omit stay as selected. Matching runs in the browser and the description is never uploaded.

Find hats under **Hair → Headwear** and props under **Outfit → Foreground**. Headwear adapts to the selected face shape and shares eight colour options. The torso reaches the bottom of the square frame. Circular exports crop the same composition.

New avatars start in **Pixel Art**, which uses a 64 × 64 grid for its preview and scales the pixels up for PNG downloads. Choose **Everyday**, **Period costumes**, or **Anime** under **Style** for smooth illustrated artwork. Each period costume has matching hairstyles. Anime uses angular faces, layered cel-shaded hair and its own clothing options, including academy uniforms, fantasy robes, techwear and a martial arts gi. Graphic T-shirts and hoodies in Everyday and Pixel Art have a separate **Shirt graphic** picker. Find **Christmas village** under **Background**.

**Animated Sitcom** offers four face shapes, six hairstyles, exaggerated expressions and three outfits. Try a deadpan stare or a sideways glance with a polo, cardigan or bowling shirt. The pack uses the shared colour, hat, glasses and background choices.

**Comic Strip** uses bold ink, halftone shadows and hand-drawn expressions. It includes a varsity jacket, a reporter coat and dungarees, plus fitted versions of the shared facial hair and glasses.

**Share link** copies a URL that opens the same editable avatar and export shape. It stores catalogue choices in the URL fragment. The typed description is excluded.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8000`. Use an HTTP server to load the JavaScript modules.

## Host

Set your static host's publish directory to `dist`, or copy the contents of `dist` to the site's document root. There is no build step or runtime dependency. Serve `.mjs` files with a JavaScript MIME type such as `text/javascript`. The relative asset URLs also work under a subpath.

## How it fits together

- `dist/catalogue.mjs` defines the part choices, artwork and palettes.
- `dist/backgrounds.mjs` contains the background presets, illustrated scenes and landmarks.
- `dist/accessories.mjs` contains the illustrated hats and foreground props.
- `dist/periods.mjs` contains the period looks and their matching hairstyles.
- `dist/anime.mjs` contains the original artwork for the Anime pack.
- `dist/sitcom.mjs` contains the face, hair, expression and clothing artwork for Animated Sitcom.
- `dist/comic.mjs` contains the inked features, halftone shading and outfits for Comic Strip.
- `dist/illustration.mjs` assembles one SVG for both preview and export and draws the option thumbnails.
- `dist/editor.mjs` holds the selections in memory, handles the controls and exports the portrait.
- `dist/description.mjs` matches common phrases to catalogue choices.
- `dist/share.mjs` saves and restores selections in share links.

An avatar is represented by part IDs and colour IDs. That gives a future style pack a common set of choices to redraw, and gives future on-device photo matching a set of choices to suggest. The interface loads fonts from Google Fonts. Avatar previews, descriptions and exports stay in the browser, and the app does not collect photos or analytics.
