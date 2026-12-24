# For you, with love ♡

A responsive anniversary surprise in vibrant pink and cream. Built with HTML, CSS, and JavaScript, with no packages to install.

## Open it

Double-click `index.html`, or run `npm start` and visit **http://localhost:3000**.

## The little journey

1. Enter **122325**, your anniversary on December 23, 2025, in MMDDYY format. A hint is available.
2. A beating heart asks **“Do you love me?”** A little heart beside the buttons waits for your answer. Every **No** click makes both hearts frown and shed animated tears, and makes **Yes** bigger.
3. **Yes** starts `music/Palayo.mp3`, plays a heart-hug animation, and opens a scrapbook with a letter between two automatic photo slideshows. You can pause the song, adjust its volume, pause or browse the slideshows, and tap any photo to see the full original. Replay stops the song and returns to the beginning.

Works on phones and computers, supports keyboard input and pasting, and respects reduced-motion settings. The slideshows use all 24 JPG, JPEG, PNG, and WebP photos. HEIC originals are left unchanged; export those as JPG to add them to the list in `app.js`. Google Fonts are optional; local fallback fonts work offline. Music starts from the Yes click; a play button is available if a browser blocks playback.

## Share it

Upload `index.html`, `styles.css`, and `app.js` along with the browser-ready photos in `images/` and `music/Palayo.mp3` to any static website host. Keep the folder names and filenames unchanged. HEIC files do not need to be uploaded.

### Vercel

Import this GitHub repository into Vercel. The included `vercel.json` selects the Other framework preset, runs `npm run build`, and publishes the `dist` folder as a static website. No server function is needed. A push to the connected production branch triggers a new deployment.

To build locally, run `npm run build`. Only the website files, the 24 browser-ready photos, and `music/Palayo.mp3` are copied into `dist`. The local preview server is kept outside the published output. GitHub Pages can still serve the existing files at the repository root.

Edit the note directly in `index.html`, the colors at the top of `styles.css`, and the anniversary code at the top of `app.js`. The date is a playful puzzle in the page, not a private authentication system.
