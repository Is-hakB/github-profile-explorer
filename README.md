# devcard — GitHub Profile Explorer

A terminal-styled explorer for GitHub profiles: type any username and see their bio, stats, and most recently updated repositories rendered as little terminal-window cards.

**Live demo:** _add your GitHub Pages link here once deployed_

## Features
- Look up any public GitHub username
- Shows avatar, bio, location, and follower/following/repo counts
- Lists the 6 most recently updated repositories with language, description, and star count
- Language-to-color mapping mirrors GitHub's own repo language colors
- Handles "user not found" and API rate-limit errors gracefully

## Skills demonstrated
- Consuming a real, unauthenticated REST API (`api.github.com`) with `fetch`
- Chaining two dependent API calls (user profile, then that user's repos)
- Rendering a dynamic grid of cards from an array of JSON objects
- Basic XSS-safety habit: escaping user-supplied text (repo descriptions) before inserting into the DOM
- Distinct visual design system (dark, monospace, terminal-inspired) built with plain CSS custom properties — no framework

## Run it locally
```
git clone <your-repo-url>
cd github-profile-explorer
npx serve .
```

## Possible next steps
- Add pagination or a "load more repos" button
- Sort/filter repos by language or star count
- Add a personal access token input for higher rate limits (with a clear note that it's stored only in memory, never sent anywhere but GitHub)
