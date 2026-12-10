# Next Step Learning

A responsive learning studio prototype for grades 7–12. It includes a landing page, searchable Learning Library, five interactive sample lessons, light/dark mode, reduced-motion-aware animation, and print-friendly lesson pages.

## Routes

- `/` — homepage
- `/learn` — searchable and filterable Learning Library
- `/teacher` — teacher dashboard prototype with fictional sample activity, local-only notes, assignment controls, group planning, and print resources
- `/learn/solving-two-step-equations` — interactive math lesson
- `/learn/finding-the-main-idea` — interactive reading / ELA lesson
- `/learn/building-a-clear-paragraph` — interactive writing / ELA lesson
- `/learn/understanding-food-chains` — interactive science lesson
- `/learn/cause-and-effect` — interactive social studies lesson

The assignment-directions listing remains marked Coming soon. These sample lessons are not a complete grades 7–12 curriculum.

## Local preview

Run `python3 -m http.server 8000` from the repository root, then open `http://localhost:8000`. For production, Netlify uses the included build command to generate route HTML, SEO metadata, robots.txt, and sitemap.xml.

## Deployment and SEO

The Netlify build runs `node scripts/generate-sitemap.js`. It uses Netlify's `URL` environment variable (or `DEPLOY_PRIME_URL`) to generate canonical URLs, Open Graph URLs, and sitemap entries. Do not publish the fallback `https://YOUR-PRODUCTION-DOMAIN`; configure a production URL first if building outside Netlify.

The site includes unique metadata and educational structured data for the homepage, Learning Library, and ready lessons. Theme choice is saved in the current browser only. No account or student profile is required.

## Before launch

- Confirm the Netlify site is connected to this repository and deploys the intended branch.
- Check the production domain, sitemap, robots.txt, and all direct lesson URLs after deploy.
- Test the theme toggle, search and filters, answer feedback, and print view in a browser.
- Keep secrets and sensitive student information out of client-side code.
