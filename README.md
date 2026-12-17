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
| USC logo (shown next to the SESE logo) | `site.uscLogo` |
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
- **USC logo:** add the approved file (for example `public/images/usc-logo.png`, white or light version for the dark background) and set `site.uscLogo: 'images/usc-logo.png'`. It appears in the nav, the hero badge, and the footer. Check USC's rules for student organizations using university marks (Campus Activities / Trademarks & Licensing) before using it.

### Logos

- `public/sese-wordmark.svg`: the SESE letters, vectorized from the club logo (used in the nav, the hero, and the departments diagram).
- `public/images/logo-full-white.png`: full logo with tagline on a transparent background (footer).
- `public/images/logo-original.jpg`: the original square logo (used as the social-share image).
- `public/favicon.svg`: browser-tab icon.

### Layout and styles

- Page structure and section order: `index.html`
- Colors, fonts, and spacing: the `:root` block at the top of `src/style.css`
- Animations and the code that renders content: `src/main.js`

### Placeholders to fill before launch

- [ ] `site.email` (currently a placeholder address)
- [ ] `site.joinFormUrl` (interest form link; currently scrolls to the Join section)
- [ ] `site.socials` (Instagram, LinkedIn, Discord)
- [ ] `site.uscLogo` (once the USC logo use is approved)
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
