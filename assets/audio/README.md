# Word recordings

Organize one recording per word by level and lesson:

- `level-1/body-parts/` — body-parts recordings
- `level-1/numbers/` — numbers recordings
- `level-1/days-of-the-week/` — days of the week recordings
- `level-1/Months-of-the-year/` — months of the year recordings
- `level-1/living-things/` — living things and objects recordings

Map each file to its stable word ID in `src/wordAudio.ts`, using a literal `require` path so Expo bundles it for web and native iOS:

```ts
'1-Head-0': require('../assets/audio/level-1/body-parts/head.mp3'),
'2-Fundamentals-10': require('../assets/audio/level-1/numbers/ten2.mp3'),
```

For named duplicates, use the highest numeric suffix (`ten2.mp3` over `ten.mp3`, `carrot-2.mp3` over `carrot.mp3`, `tree-3.mp3` over `tree.mp3`, `alfalfa-2.mp3` over `alfalfa.mp3`, `locust2.mp3` over `locust.mp3`). Filenames made entirely of digits, such as `200.mp3` and `1000.mp3`, identify numbers rather than recording versions. Keep older files unless you want to remove them; only mapped recordings are bundled.

`fourty.mp3` is mapped to the Forty card. `two.mp3` maps to `2-Fundamentals-2` and `three.mp3` maps to `2-Fundamentals-3`. All 30 number cards have a recording. All 7 days of the week cards have a recording mapped from `level-1/days-of-the-week/` (including `wendnesday.mp3` for Wednesday). All 12 Hijri month cards have a recording mapped from `level-1/Months-of-the-year/`. All 45 Living things & objects cards have a recording mapped from `level-1/living-things/`.

No trimming or student uploads are used. Rebuild the web and native iOS apps after adding or moving recordings.
