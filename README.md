# THV Sample Websites

Sample-website showroom for demo.theharsmitventures.com: sample websites for every industry in `src/data.js`, 10 design styles (`D.styles`, CSS in `src/assets/styles.css`), 3 levels, a quote form that emails through Resend, and Privacy, Terms and Disclaimer pages.

- Build: `node src/build.js` (writes `dist/`)
- Check content: `node src/validate.js`
- Quote form email: `api/quote.js` (Vercel) and `functions/api/quote.js` (shared logic)
- Deploying and settings: see [DEPLOY.md](DEPLOY.md)
- Style clips for the finder's "Watch the styles": `node scripts/style-videos.cjs` (after a build; needs ffmpeg) writes `src/assets/sv/<style>.webm`, `.mp4` and `.webp`. The quiz, before and after slider and clips live in `src/finder-appeal.js`.
