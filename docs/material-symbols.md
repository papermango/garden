---
title: Material Symbols
---

# Material Symbols

This site uses Google’s **Material Symbols Outlined** icon font for all UI icons that previously relied on inline SVGs or masked images.

## What changed

- Added a subsetted Material Symbols stylesheet to `quartz/components/Head.tsx`.
- Replaced the existing UI icons in `quartz/styles/custom.scss` with Material Symbols ligatures.
- Kept the original component logic and accessibility behavior.
- Did not create any custom plugins.

## Icons now using Material Symbols

| UI element                | Icon                   |
| ------------------------- | ---------------------- |
| Light mode                | `light_mode`           |
| Dark mode                 | `dark_mode`            |
| Reader mode               | `auto_stories`         |
| Title permalink           | `link`                 |
| Callout icons             | varies by callout type |
| Collapsed callout chevron | `keyboard_arrow_down`  |

## Implementation notes

- `custom.scss` is emitted unlayered, so it overrides plugin and component styles in the `quartz-base` layer.
- The Google Fonts request uses `display=block` to avoid a flash of raw ligature text.
- The request is subsetted with `icon_names=` so only the icons this site uses are downloaded.

## Verification

- `npm test`
- `npx quartz build --serve`

Both pass.
