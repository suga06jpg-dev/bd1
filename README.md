# Srii's Birthday Website
```
npm install
npm run dev      # open the shown URL
npm run build    # production build -> dist/
```
1. Open src/assets.config.js and set `fromName` to your name, edit the letter text.
2. **Voice recording:** put your file at `public/assets/voice.mp3` (replace the existing one). Refresh; the Love Letter room player detects it automatically. If the file is missing, it shows "There's a special message waiting for you ❤️".
3. Music is optional: the 🔇 Music button (top-right) toggles it; it pauses itself when the voice note plays.
4. Photos are used at original quality and aspect ratio (never cropped in the gallery/lightbox). See ASSET_MAP.md.
Flow: shoot the heart (bow & arrow) → I Love You → heart tree → roses → From me to you → 10 new polaroids → museum door → Room 1 gallery → Room 2 puzzle → Room 3 typed love letter + voice.
Music plays always (no mute); it pauses only while the voice note plays.

## v3 changes
- Polaroid scene: after the 10 photos drop, "Happy Birthday Honeyyyyy – a small gift from your Suga" appears over them, then the last photo (window pic, p-08) is spotlighted with the "first crush" message. Edit the texts in `Polaroids()` in src/App.jsx; the photo order is in assets.config.js.
- Room 1 is now a museum window: photos hang from one thread and drift past one after another (`Gallery()` + the "room 1" block in styles.css).
- Letter room: girly party decoration (bunting, balloons, confetti) and "a special voice note for you" above the player.
