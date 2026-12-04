# Avatar Studio

Avatar Studio is a browser-based avatar maker with a retro arcade look. Mix and match hairstyles, expressions, outfits, accessories and backgrounds, or describe the avatar you want and let the editor suggest matching parts.

Choose from Pixel Art, Everyday, Period Costumes, Anime, Animated Sitcom and Comic Strip. Download your avatar as a square or circular PNG, or share a link that opens it in the editor.

[Try Avatar Studio](https://avatar-studio.stegr.uk/)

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
