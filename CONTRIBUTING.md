# Contributing

Thanks for helping build the SESE at USC website. We keep `main` always deployable, so every change goes through a branch and a pull request (PR).

## Workflow

1. **Get the latest code**

   ```bash
   git checkout main
   git pull
   ```

2. **Make a branch** named after what you are doing:

   ```bash
   git checkout -b update-team-photos
   ```

   Good names: `add-spring-events`, `fix-mobile-nav`, `update-contact-email`.

3. **Make your change** and check it locally with `npm run dev`. Look at it on a phone-sized window too (browser dev tools → device toolbar).

4. **Commit** with a short message that says what changed:

   ```bash
   git add .
   git commit -m "Add Spring 2027 career fair details"
   ```

5. **Push and open a PR**

   ```bash
   git push -u origin update-team-photos
   gh pr create --fill        # or open the link git prints and use the GitHub website
   ```

6. **Get one review.** Ask a teammate (ideally someone from the Technology department) to look. If the repo is connected to Vercel, the PR shows a preview link you can share.

7. **Merge** once approved, then delete the branch. The site redeploys automatically.

## Tips

- Routine content updates (names, events, links) only need `src/content.js`.
- Keep images reasonably small (under ~500 KB each). Export JPGs at around 1600px wide for event photos and 800px for headshots.
- Don't commit secrets or personal phone numbers.
- Not sure about something? Open a draft PR and ask in the comments.
