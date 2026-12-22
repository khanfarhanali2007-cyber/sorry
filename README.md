# A Little Sorry, From Your Sweet Boy

A personal, responsive apology letter for Mirjam, built with React and Vite.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install` once.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` to create the production site in `dist/`.

## Update the scrapbook photos

The three supplied portraits are currently imported in `src/App.jsx` from the project root. To replace them, put your own images in `public/images/`, update the `photos` list to use paths such as `/wishing/images/photo-1.jpg`, and remove the existing imports if they are no longer needed. The scrapbook captions are in the same list.

## Background music

The licensed MP3 is included at `public/audio/background-music.mp3` and loops in the background. The site tries to start it on page load. Browsers may block audible autoplay; when that happens, tap anywhere or choose **Open my little letter** to start playback. GitHub Pages will publish the MP3 with the site.

## Deploy to GitHub Pages

The Vite base path is `/wishing/` for a repository named `wishing`. If your repository has a different name, change `base` in `vite.config.js` to `/<repository-name>/` before deploying.

1. Push this project to the `main` branch of your GitHub repository.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. The workflow in `.github/workflows/deploy.yml` builds the site and deploys it whenever changes are pushed to `main`. The published site will be available at `https://<your-github-username>.github.io/wishing/`.

The workflow expects a committed `package-lock.json`; run `npm install` locally and commit the generated lockfile along with the project.
