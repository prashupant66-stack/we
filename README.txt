THREE MONTHS OF US — PRASHU & JAZMIN
FINAL BUILD — includes the interactive 12-balloon memory game.

IMPORTANT: Keep the whole folder together. Do NOT open index.html from inside the ZIP preview.
Extract the ZIP first. Then open three_months_of_us/index.html in a browser.
The index.html file needs enhance.css, enhance.js, and the complete assets folder beside it.

WHAT'S INCLUDED
- Original romantic story, photo chapters and 3 video memories
- Background song (starts after tapping “Open my little world” because browsers block autoplay)
- Interactive hidden hearts and surprise gifts
- Interactive 12-balloon game: 5 photo surprises, 4 romantic messages, 2 playful messages, 1 final message
- English and Spanish text throughout the balloon game
- Envelope letter, candle/cake finale, photo lightbox and responsive styling
- 15 photos, 3 videos, 3 video posters, and the background song

PHONE NOTE
On Android, extract the ZIP using your Files app first. Open the extracted folder and tap index.html. If your phone's file viewer cannot load the local photos/videos, use Chrome's “Open file” option if available, or test the extracted folder on a laptop. Opening index.html while it is still inside the ZIP will break local media paths.

LAPTOP NOTE
Extract the ZIP completely. Open the extracted three_months_of_us folder and double-click index.html. Do not move index.html away from the CSS, JS, or assets folder.

MUSIC
The song intentionally starts only after the visitor taps “Open my little world”. The floating music button can pause or resume it.

PUBLISHING
The website can be hosted as a static site (for example, GitHub Pages or Netlify) by uploading the contents of the extracted folder. A hosted page is easier to open on phones because the browser can load all media files normally.
If publishing publicly, anyone with the link may be able to open it. Share privately.

PHOTO SLIDER (added)
slider.css + slider.js turn each photo chapter into a swipeable slider. To remove it, delete the slider.css <link> and slider.js <script> lines at the end of index.html.

SCROLL EFFECTS (added)
scroll.css + scroll.js add scroll-in animations to the sections after the photo chapters. To remove, delete the scroll.css <link> and scroll.js <script> lines in index.html.

PHOTO/VIDEO SCROLL MOTION (added)
motion.css + motion.js add scroll-linked motion to photos and videos. To remove, delete the motion.css <link> and motion.js <script> lines in index.html.

FIXES (final)
- Removed sideways scrolling on phones, slider photos always visible, and the opening button now has a failsafe.
- If you still see only the first screen: tap "Open my little world" - the rest of the site is revealed by that button. Make sure the whole folder was extracted (index.html, enhance.css, enhance.js, slider/scroll/motion .css/.js, and the assets folder).

BOUQUET + CAKE (added)
The flowers section now shows a lily-and-tulip bouquet, and the final section has a cake whose candles light up when it scrolls into view and can be blown out. Styles are in cake.css, behaviour in cake.js. The old candle button is kept hidden so enhance.js still works.

MEMORIES RUNNING THROUGH MY EYES (added)
A new section above the cake with all photos and videos in drifting rows. Styles: river.css, behaviour: river.js, markup: <section id="river"> in index.html. Remove all three to take it out.
