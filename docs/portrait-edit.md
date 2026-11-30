# Portrait versions

- Original: `assets/portrait-original.jpg`, renamed from `assets/portrait.jpg` without modifying its bytes.
- Original SHA-256: `8078eb1933f954d9100325f24e7ab75517180c01bdb2716b5dd6b610129f3b17`.
- Current website version: `assets/portrait-headshot.jpg`, shown with a circular CSS mask.
- Method: built-in imagegen editing, then JPEG encoding at quality 85 for the website. The edited version is separate from the source photograph.

## Archived Scholar portrait

- Archived version: `assets/portrait-scholar.jpg`.
- Source: [the public Google Scholar profile photo](https://scholar.googleusercontent.com/citations?view_op=view_photo&user=U_R0PWEAAAAJ&citpid=1), retrieved November 29, 2026.
- Original dimensions: 128 × 128 pixels, JPEG. Stored without editing or re-encoding; the circular mask is CSS only.
- The temporary Scholar version used a thin neutral border and pale-gray CSS frame. The current outdoor portrait uses the circular mask without that frame.
- All three portrait files remain available in `assets/`.

## Archived outdoor crop: Imagegen prompt

Use case: identity-preserve. Edit target: the provided original outdoor portrait of Yan Xu. Asset type: a personal research website avatar. Primary request: ONLY zoom in and crop the existing photograph into a square head-and-shoulders portrait. Use the exact existing person and image content. Preserve his exact facial features, glasses, hair, smile, skin texture, clothing, pose, sunlight, and background. Do not beautify, retouch, relight, invent details, change expression, replace clothing, or replace background. Composition: center on his head and shoulders with modest headroom, top of the hair fully visible, crop around the upper chest. The face should be substantially larger than in the original. Keep enough room at the sides so a circular website mask will include the entire head and shoulders. Output a normal opaque square photograph, no circular frame, no borders, no text. This is a faithful reframing of the existing photograph, not a newly imagined headshot.
