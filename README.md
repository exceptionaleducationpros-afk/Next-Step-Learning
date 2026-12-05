# Next Step Learning

A responsive learning studio prototype for grades 7–12. It includes a landing page, searchable Learning Library, two interactive sample lessons, reduced-motion-aware animation, and print-friendly lesson pages.

## Routes

- `/` — homepage
- `/learn` — searchable and filterable Learning Library
- `/learn/solving-two-step-equations` — interactive math lesson
- `/learn/finding-the-main-idea` — interactive reading lesson

Other library listings are marked Coming soon and intentionally do not have start buttons. These sample lessons are not a complete grades 7–12 curriculum.

## Local preview

Run `python3 -m http.server 8000` from the repository root, then open `http://localhost:8000`. For production, use the included Netlify build configuration so the lesson route pages and sitemap are generated.

## Deployment and SEO

Netlify builds run `node scripts/generate-sitemap.js`. The script uses `URL` or `DEPLOY_PRIME_URL` / `https://YOUR-PRODUCTION-DOMAIN` as a fallback, generates route HTML for each ready lesson in the shared lesson catalog, and updates `sitemap.xml`. Set the production `URL` environment variable or replace the fallback domain before launch. Confirm the final domain in `robots.txt`.

The site includes unique metadata and structured data for the homepage, Learning Library, and two available lessons. The social preview artwork is an SVG; some social platforms prefer PNG or JPG, so convert it to a 1200×630 PNG/JPG before relying on previews across all platforms.

## Before launch

- Set the correct production domain and verify canonical URLs, sitemap, and robots.txt.
- Test direct lesson URLs and browser back/forward navigation on the chosen host.
- Review accessibility and lesson answers in a browser.
- Do not put secrets or sensitive student information in client-side code.
