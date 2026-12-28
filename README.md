# Hongji Li — personal homepage

Single-page academic homepage at <https://neon-jing.github.io/>, built with Jekyll on the
[AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) template (MIT).

- `_pages/about.md` — page text: About, News, Educations, Internships.
- `_data/publications.yml` — papers; `_data/publication_topics.yml` — the groups they are listed under.
- `_data/navigation.yml` — top navigation; `_config.yml` — sidebar profile.
- `images/papers/` — paper thumbnails.

Local preview: `bundle install && bundle exec jekyll serve`. Pushing to `main` deploys through
`.github/workflows/deploy.yml`.

The earlier Next.js version is kept on the `legacy-nextjs` branch and the `backup-nextjs-2026-12-29` tag.
