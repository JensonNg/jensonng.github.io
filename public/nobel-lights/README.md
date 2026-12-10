# Nobel Lights Walk · audio guide

A phone audio guide for Mitigram's Nobel Lights walk in Stockholm on 11 December 2026, built like a museum audio guide.

- **Route**: the walking order (9 → 14, then 1 and 2 at City Hall, with 3 → 8 as the extended tour), the directions between stops and the maps from the guide edition.
- **Stop number**: type the number from the map, as with a museum keypad.
- **Each stop**: narration with live captions (the phone's own voice, read sentence by sentence), the Nobel connection, what to look out for, the route map and a Google Maps link.
- Works offline once loaded, and can be added to the home screen.

All text lives in the `STOPS` list near the top of the script in `index.html`. To use a recorded voice for a stop instead of the phone voice, add an MP3 to an `audio/` folder and set `audio:'audio/09.mp3'` on that stop.
