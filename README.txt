SEP PHOTOBOOTH  (Science for Engineering Program)

RUN
  A) VS Code: open this folder, install "Live Server", right-click index.html -> Open with Live Server
  B) Terminal: python3 -m http.server 8000   then open http://localhost:8000/index.html
  C) Online: put the folder on Vercel/Netlify (HTTPS is required for the camera)
  Allow the camera once. Press F11 (or the fullscreen button on the camera page) for fullscreen.

PAGES
  1. Menu     - SEP title, START, moving photo loop (guests' photos run in the background)
  2. Layout   - < > or swipe, tap a layout to continue (8 layouts + 5 frame colors)
  3. POSE!    - counter, camera, Mirror on/off, Start (3 s countdown), 9 styles
  4. Print    - preview, Print, Download, Retake, Home (back to Menu after 45 s)

EDIT TEXT/TIMES
  index.html -> CONFIG block near the top of the <script>.
  Or in the URL:  ?title=SEP&subtitle=Science%20for%20Engineering%20Program&footer=15.12.2026&countdown=3

PRINTING WITHOUT THE DIALOG (Chrome kiosk printing)
  1. Set your printer as the OS default. Do one manual print first and choose paper size, margins none.
  2. Start Chrome:
     Windows: "C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk --kiosk-printing http://localhost:8000/index.html
     Mac:     open -a "Google Chrome" --args --kiosk --kiosk-printing http://localhost:8000/index.html
  "Double Strip" layout = two identical strips on one 4x6 sheet with a cut line.

WHERE PHOTOS ARE SAVED
  In the browser's own storage (IndexedDB 'photobooth') on the booth PC, for this browser profile and address
  (localhost and a Vercel link are separate; private/incognito windows lose them).
  'strips' = full-size copies, 'recent' = small copies for the menu background (latest 24).
  See them: Admin -> View menu photos (tap one to remove it from the menu) or Admin -> Download all (full-size).

ADMIN (hold the top-right corner for 2 seconds)
  Photo count, View menu photos, download all, delete all, fullscreen, reload,
  and "Guest photos on menu" ON/OFF (turn OFF if you do not want guests' photos shown on the menu screen).

AFTER EDITING CODE
  Change CACHE = 'photobooth-v4' in sw.js to v4, v5... then hard refresh (Ctrl+Shift+R),
  otherwise the browser may keep showing the old cached page.

DAY-OF CHECKLIST
  Power plugged in, OS sleep off, other camera apps closed, one test strip printed,
  admin shows photo count = 1, then Delete all before the event.


=== v5 CHANGES ===
PRINT: every result is a 4x6 inch portrait sheet (101.6 x 152.4 mm, ~300 dpi). In the print dialog / printer defaults choose paper 4x6 in (10x15 cm), margins None, scale 100%.
  Kiosk printing: chrome.exe --kiosk --kiosk-printing http://localhost:8000   (set the printer's default paper to 4x6 in first)
LAYOUTS (2): Strip 2x6" = 3 photos, two identical strips side by side (cut on the dashed line) / Grid 4x6" = 4 square photos + blank footer.
CAMERA: external and built-in both work. If 2+ cameras exist, a camera button appears on the camera page (tap to switch).
  A camera plugged in later is picked up automatically. The choice is remembered. Also selectable in Admin.
ADMIN (hold top-right corner 2 s): choose camera, View captured photos (open / print / download / delete),
  Reset menu loop (clears the moving background only, photos stay saved), Guest photos on menu ON/OFF, Download all, Delete all.
  Optional PIN: CONFIG.adminPin or ?pin=1234
After updating: hard refresh (Ctrl+Shift+R) so the new service worker (photobooth-v5) loads.

=== v14: FACE FILTERS (new) ===
- Camera page now has a "FACE" selector (Rabbit, Cat, Hard hat SEP, Goggles, Dog).
  Wide screens: vertical column right of the camera. Tall screens: a row above Mirror/Start.
- Works together with the Style (colour) filters. Applied to every photo in the session.
  Reset to None when you go back to the menu.
- Needs the whole mediapipe/ folder (~17 MB) deployed. The tracker loads on first use, then is cached offline.
- Hard hat "SEP" text now stays readable in Mirror: ON.
- After deploy: hard refresh (Ctrl+Shift+R) once so Service Worker cache v14 updates.
