# Workshop photos — change anytime

1. Put your image files in this folder (or subfolders), e.g. `hero.jpg`, `portfolio/lathe-1.jpg`.
2. Open **`src/data/siteData.json`** and update the `image` paths:
   - Local file: `"/images/hero.jpg"` (path starts with `/images/`)
   - Or keep a full URL: `"https://..."`

Current files (replace with your own photos; keep the same names or update JSON):

| File | Used for |
|------|-----------|
| `hero.jpg` | Home banner |
| `lathe.jpg` | Lathe turning project |
| `slotter.jpg` | Slotter / keyway project |
| `milling.jpg` | Milling project |
| `grinding.jpg` | Surface grinding project |
| `fabrication.jpg` | Fabrication project |
| `spares.jpg` | Rollers & pins project |

In **`src/data/siteData.json`**: `images.hero` and each `projects[].image` (e.g. `"/images/lathe.jpg"`).

No code changes needed — only JSON + drop files here.