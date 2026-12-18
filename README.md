# SESE at USC — website

The website of **SESE at USC** (Society of Engineers, Scientists, and Entrepreneurs at the University of Southern California).

A single-page static site built with [Vite](https://vitejs.dev/) and plain HTML, CSS, and JavaScript. There is no framework to learn: if you can edit a text file, you can update the site.

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install      # first time only
npm run dev      # start the dev server at http://localhost:5173 (auto-reloads on save)
```

Other commands:

```bash
npm run build    # build the production site into dist/
npm run preview  # serve the built dist/ folder locally to double-check it
```

## Edit the content

Almost everything lives in **`src/content.js`**:

| What you want to change | Where |
| --- | --- |
| Contact email, join-form link, location, social links | `site` |
| USC logo (footer, next to the SESE logo) | `site.uscLogo` |
| Mission text and the four goal cards | `mission`, `community`, `goals` |
| The five departments | `departments` |
| Events (Coffee Chats, workshops, talks, career fair) | `events` |
| Executive board | `team` |
| Words in the "We are ___" line | `typewriterWords` |
| The three "how to join" steps | `joinSteps` |

Save the file and the browser updates on its own.

### Images

Put image files in **`public/images/`**, then point to them from `src/content.js` as `'images/your-file.jpg'`:

- **Team headshots:** set `photo: 'images/regina.jpg'` on a team member. Portrait (4:5) images look best. Leave `''` to show initials instead.
- **Event photos:** set `image: 'images/coffee-chat.jpg'` on an event. Leave `''` to show the built-in placeholder artwork.
- **USC logo:** `public/images/usc-logo.png`, set by `site.uscLogo`. It appears in the nav bar, the About section, and the footer next to the SESE logo, each time on a white plate. USC limits how student organizations may use official marks (check with Campus Activities / Trademarks & Licensing); to remove it, set `site.uscLogo: ''`.

### Logos

- `public/images/sese-mark.png`: the hexagon mark (gear and atom) on a transparent background, cut from the official horizontal logo. Used in the nav, the hero, and the departments diagram.
- `public/sese-wordmark.svg`: the SESE letters as a vector, traced from the official logo. The hero animates each letter, so it uses inline paths in `index.html` with the same shapes.
- `public/images/sese-lockup.png`: the full horizontal logo (mark, letters, and full name) on a transparent background, used in the footer.
- `public/images/og-image.jpg`: the official logo at 1200×630 on its dark background, used as the social-share image.
- `public/favicon.png`, `public/favicon.ico`, `public/apple-touch-icon.png`: browser-tab and home-screen icons (the hexagon mark on a dark tile).

### Layout and styles

- Page structure and section order: `index.html`
- Colors, fonts, and spacing: the `:root` block at the top of `src/style.css`
- Animations and the code that renders content: `src/main.js`

### Placeholders to fill before launch

- [ ] `site.email` (currently a placeholder address)
- [ ] `site.joinFormUrl` (interest form link; currently scrolls to the Join section)
- [ ] `site.socials` (Instagram, LinkedIn, Discord)
- [ ] Confirm the USC logo use is allowed (`site.uscLogo`)
- [ ] Team headshots and event photos

## Deploy

The site is fully static, so either option works.

### Option A: GitHub Pages (included)

`.github/workflows/deploy.yml` builds and publishes the site every time `main` changes.

1. In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or run the workflow manually from the **Actions** tab).
3. The site appears at `https://<owner>.github.io/<repo-name>/`.

Note: GitHub Pages on a **private** repo needs a paid GitHub plan. For a private repo, use Vercel.

### Option B: Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub repo.
2. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.
3. Every push to `main` redeploys, and every pull request gets its own preview link.

A custom domain can be added in either service's settings.

## Working together

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: make a branch, open a pull request, and get one review before merging.
