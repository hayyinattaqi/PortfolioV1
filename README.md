# hayyina — portfolio

A scroll-told portfolio: a 3D laptop opens with an ASCII video of me waving on its screen, the characters resolve into my name, and the page continues as chapters (statement → about with a blooming ASCII lily → selected work → experience → graphic design → contact).

"The gist" (top-right toggle, or `?gist` in a link) is the short-on-time mode: it skips the intro, flattens every scroll scene, hides the design gallery and trims case studies to TL;DR + Impact.

```bash
npm run dev     # http://localhost:3000
npm run build
```

## Where things live

| What | File |
|---|---|
| Name, tagline, roles, links, email, education | `src/data/profile.ts` |
| Projects (status + type tags) and case studies | `src/data/works.ts` |
| Experience, recognition, toolkit, gallery | `src/data/experience.ts` |
| Colors, fonts, scroll-scene rules | `src/app/globals.css`, `src/app/layout.tsx` |
| Intro (laptop + ASCII wave + morph) | `src/components/intro/` |
| Chapters | `src/components/sections/` |
| ASCII lily | `src/components/AsciiLily.tsx` + `public/ascii/lily.json` |

## Adding content

- **CV** → `public/cv.pdf`
- **Project cover** → `public/works/<slug>/cover.png`, then set `cover: "/works/<slug>/cover.png"`
- **Featured work** (gets its own full-screen panel) → `featured: true`
- **Case study** → add a `caseStudy` block to a work; it gets its own `/work/<slug>` page
- **Gallery** → `public/gallery/*.png`, then set `src: "/gallery/<file>.png"`

## ASCII assets

Both scripts need Python with OpenCV (`pip install opencv-python-headless numpy`). `raw/` is git-ignored — keep originals there.

**Waving video → `public/ascii/wave.json`.** The wall behind me is close to skin tone, so the person is cut out with MediaPipe segmentation (`pip install mediapipe`, model `raw/models/selfie_multiclass_256x256.tflite` from Google's MediaPipe model storage):

```bash
python scripts/video_to_ascii.py raw/gallery/IMG_0378.mov \
  --segment raw/models/selfie_multiclass_256x256.tflite \
  --cols 132 --rows 49 --fps 12 --start 0.2 --end 4.4 --contrast 1.15
```

**Lily image → `public/ascii/lily.json`** (colored glyphs; `--origin` is where the bloom starts, as x,y fractions):

```bash
python scripts/image_to_ascii_color.py raw/lily.jpg --out public/ascii/lily.json --origin 0.58,0.5
```
