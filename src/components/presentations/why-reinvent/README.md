# Why Reinvent presentation modules

The page at `src/pages/presentations/why-reinvent.mdx` imports these MDX modules in presentation order.

- `00-introduction.mdx`: title and agenda
- `10-practical.mdx`: practical motivation and Dafny walkthrough
- `20-research.mdx`: research questions
- `30-grand-dream.mdx`: Equational Theories, The Book, and the Golden Record
- `40-closing.mdx`: final invitation
- `90-appendix.mdx`: backup slides and references
- `PresentationStyles.astro`: page-scoped RevealJS sizing for this deck

Move a complete part by reordering its component in the page file. Move an individual slide by moving its complete `<section>...</section>` block between modules. RevealJS speaker notes live in `<aside className="notes">` inside each slide.
