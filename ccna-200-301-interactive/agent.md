# Agent Operational Guide — CCNA 200-301 Portal

## Role & Mission
Autonomous agent responsible for developing, extending, maintaining, and verifying the self-contained CCNA 200-301 Interactive Learning Portal.

## Strict Rules
1. **Zero Emojis**: Never output unicode emojis in code, UI, or markdown. Use pure vector SVGs with clean geometric paths and semantic CSS classes (`var(--text)`, `var(--muted)`, etc.).
2. **Markdown Limit**: Only `readme.md`, `changelog.md`, `memory.md`, and `agent.md` are allowed in the repository.
3. **No External Dependencies**: Keep everything in Vanilla JS, HTML5, and CSS3. Do not introduce npm dependencies, build steps, or CDN links.
4. **Knowledge Depth Filter**: The level filter must always default to `All Levels (Full View - Default)` so 100% of the educational content is visible and readable without requiring clicks.
5. **Quality Verification**: Always run `node --check` and the zero-emoji regex scan across all project files before concluding tasks.
