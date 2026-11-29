# Monsieur Buongiorno website

A static autobiographical journal and shopping edit for Monsieur Buongiorno. Netlify publishes the repository root automatically when `main` changes.

## Add a new article

Copy an existing article folder under `perfumes/` or `drinks/`, update its copy and metadata, link it from the relevant index and homepage, then add the URL to `sitemap.xml`. Netlify publishes pushes to `main` automatically.

## Add a seasonal perfume edit

1. Copy `perfumes/cold-season/index.html` to a new folder such as `perfumes/spring/index.html`.
2. Replace the title, meta description, canonical URL, article text, image, and BlogPosting structured data.
3. Link the new page from `perfumes/index.html` and the homepage `index.html`.
4. Add its URL to `sitemap.xml`, then commit and push to `main`.
5. If you use a ShopMy link, keep an affiliate disclosure near the recommendations and `rel="sponsored nofollow noopener"` on the link.

The newsletter currently links to the existing Substack.

Site analytics use the existing Maison Buongiorno PostHog project. See [analytics documentation](docs/analytics.md) for the dashboard, event definitions, and verification.

## Design and editorial rules

Follow [the site design system](docs/design-system.md) for the playful masthead, Maison illustrations, typography, shopping layouts, and autobiographical voice. Image generation records are in [the illustration manifest](docs/maison-illustrations.json).

The public [About page](https://monsieurbuongiorno.com/about/) supplies the author and editorial context. Keep visible copy and JSON-LD consistent. Use unique canonical/social metadata and add new pages to `sitemap.xml`.
