# SlowLingo: Slovak from day one

Offline-capable mobile web app (Vue 3, Vant, Vite, PWA) for English speakers learning Slovak.
The interface is in English. Lessons, dialogs and sound files are included.

## Run on your computer
Use Node 22 (`nvm use 22`).

    npm install
    npm run dev          # development, http://localhost:5173
    npm run build        # production build in dist/
    npm run preview      # test the offline build

## Put it on a phone (free)
**GitHub Pages:** create a GitHub repository, push this folder to the `main` branch, then in
Settings > Pages set Source to "GitHub Actions". The workflow in `.github/workflows` builds and
publishes it. The address looks like `https://YOURNAME.github.io/REPO/`.

**Netlify Drop:** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.

On the iPhone: open the address in Safari, tap Share, Add to Home Screen, then open the app from
the new icon once while online. After that it works without internet and keeps progress on the phone.

## Add or change lessons
Edit `src/content/units.js`, then run `npm run audio` (macOS, uses the "Laura" voice) to create
sound files for new sentences. Existing files are kept. To use real recordings instead, replace the
`.m4a` files in `public/audio/` (file name = hash of the Slovak text, see `src/audioId.js`).
