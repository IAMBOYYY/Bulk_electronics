# Photos needed

The storefront runs without any of these files: missing images fall back to clean dark panels and the empty states stay intact. Add real, self-hosted photos when you have them.

Supported extensions: `.jpg`, `.webp`, `.png`, `.jpeg` (configurable through `images.formats` in `config.json`). Use the same base name and the first format found wins.

## Homepage hero

Add up to 8 slides. The homepage discovers them in order and stops at the first missing number.

```
assets/hero/hero-1.jpg
assets/hero/hero-2.jpg
assets/hero/hero-3.jpg
assets/hero/hero-4.jpg
assets/hero/hero-5.jpg
assets/hero/hero-6.jpg
assets/hero/hero-7.jpg
assets/hero/hero-8.jpg
```

Recommended: 1600 × 1200 px or larger, landscape, under 400 KB each after compression. You can also point individual slides at exact URLs through `hero.slides[].image` in `config.json`.

## Homepage editorial

```
assets/editorial/main.jpg
```

Recommended: 1400 × 1000 px, lifestyle / workspace / packing-desk shot.

## Category images

Create one image per category. The file name is the slug of the category name in `products.json`: lowercase, spaces and punctuation replaced with hyphens.

Examples for the default catalogue:

```
assets/categories/power-banks.jpg
assets/categories/earbuds.jpg
assets/categories/speakers.jpg
assets/categories/chargers.jpg
assets/categories/led-lighting.jpg
assets/categories/cables.jpg
assets/categories/wearables.jpg
assets/categories/accessories.jpg
```

Recommended: 900 × 1100 px, portrait crop. The category grid uses up to 6 categories.

## Order confirmation

Already present in this repository. Replace them if needed:

```
assets/congrats/congrats.mp4
assets/congrats/congrats.mp3
assets/congrats/congrats.jpg   (optional poster / fallback image)
```

`congrats.html` auto-detects these files. Video is used instead of the image when both exist; audio plays alongside either.

## Product photos

Product images are not stored in the repository. Add them in `/admin.html` as image URLs or uploads through ImgBB. Set the product's `images` array in `products.json` if you edit the catalogue manually.
