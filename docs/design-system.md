# Monsieur Buongiorno design system

Approved direction, November 29, 2026. This is the website adaptation of Maison Buongiorno / Piccoli Libri, not a generic travel magazine.

## Identity and voice

Use **Monsieur Buongiorno** for the masthead, bylines, shop, metadata, and structured author identity. The site is autobiographical: a Waikīkī-raised, San Francisco dad, perfumer, and writer sharing particular memories. Keep the small jokes, sensory details, and personal opinions. Edit spelling without flattening the voice. Distinguish a meal or visit from an overnight stay. Avoid invented product variants, medical promises, star ratings, and claims of universal superiority.

## Masthead

An ivory background, with the transparent Monsieur portrait above a two-line live-text wordmark. Never reinstate a solid green masthead. Each letter is a separate span, with small fixed rotations (roughly −5° to +4°) and vertical offsets (−2px to +2px). The effect should rhyme with the little books: warm and playful, still easy to read. No bouncing animation or random layout on every visit.

Use navy #26334a, with just three muted accents: sage #8b9c87, lavender #b6a2c6, blush #c58f82. The whole home link has the accessible name “Monsieur Buongiorno home”; decorative letters and portrait do not repeat the name for screen readers. Keep the Subscribe button in favicon green, #12c45d. Preserve visible keyboard focus.

## Typography and color

Print source: Caslon reading/display type, italic titles, Glacial Indifference for utility labels. Website implementation: Libre Caslon Display for headings and wordmark; DM Sans for body and utility copy. These are deliberate web substitutions, not a claim that the original print fonts are installed.

Shared tokens live in `assets/journal.css`: ink #20211e, paper #fffefa, rules #cccac2, olive #31543e, dark #202b24. Illustrations use cream, navy, sage, blush, sky blue, lavender, and muted marigold. Use accents sparingly, with readable dark text; pastel colors are decorative, not small body text.

## Illustration rules

All editorial images should be illustrations. Do not display raw travel photographs or simulate an oil-paint filter. Use minimalist flat, vector-like shapes, restrained thin navy outlines, generous cream space, simple faces, and the Maison palette. Avoid photographic textures, elaborate shading, gradients, and generic stock luxury imagery. Real photographs can be private reference inputs.

The Character Bible controls recurring people: Monsieur has short navy hair, no beard, and a Breton shirt; Stefania has long center-parted dark hair; Mossi has a bowl cut and sage clothing. Charlie is small, cream, and shaggy; Pepita is a larger lean chocolate Labrador. Consult the canonical references before new character scenes.

For personal stories, prefer illustrated autobiographical moments. For hotel shopping cards, show the actual recognizable hotel building or interior, not an unrelated family portrait. Preserve the place’s architecture and furniture from a reference. Product art must not imply an exact SKU or authentic packaging unless verified. Label imagined still lifes. Never invent lettering on products.

Preserve original generated files; save optimized WebP assets with descriptive names and meaningful alt text. Keep source/reference provenance and prompts in `docs/maison-illustrations.json` or a dated companion manifest. Use `object-fit:contain` on illustrated frames so the art is not cropped. Decorative portraits use empty alt text when the adjacent name supplies the meaning.

## Page rhythm

Compact editorial hierarchy: a clear heading, short introduction, then content. Constrain readable copy; avoid oversized empty heroes. Shopping is a browsable edit with categories, images, product/hotel names, a specific personal reason, a clear outbound link, and “Read my notes” when a story exists. Keep fine rules and generous but measured spacing. No wall of bare ShopMy URLs.

The shared “From the Journal” shelf uses three curated letters near the bottom. It is an editorial selection, not a claim of measured popularity. Use one column on small screens. Navigation and shopping categories must wrap; no horizontal overflow at 375px. Test the home page, shopping cards, and an article on desktop and mobile after shared CSS changes.

## Links, attribution, and discoverability

Preserve existing ShopMy URLs. Affiliate links use sponsored/nofollow/noopener and a plain disclosure. If a ShopMy link cannot be created, use the verified official URL and identify it as direct; never fabricate an affiliate URL. Do not suggest a hotel amenity is available to purchase when it is only a collected memory.

Every page needs a distinct title, description, canonical URL, social preview, and accessible heading structure. Public author identity is Monsieur Buongiorno. The About page explains the person, Maison, editorial method, and commercial links in plain visible text. Structured data must match that text. Add new pages to the sitemap. Metadata improves machine understanding; it does not guarantee an AI citation.

See `analytics.md` for tracking and `README.md` for publishing.

## Canonical local sources

- `/Users/monsieurbuongiorno/Documents/Claude/Projects/Piccoli Libri/Piccoli Libri — Master Style Spec.md`
- `/Users/monsieurbuongiorno/Documents/Claude/Projects/Piccoli Libri/Character Bible.md`
- `/Users/monsieurbuongiorno/Documents/Claude/Projects/Piccoli Libri/Illustrations/Character References/`
