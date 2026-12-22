# Blazium Engine website

## Browser support

Target Baseline Widely available. Start with the [Modern Web Guidance skill](.agents/skills/modern-web-guidance/SKILL.md) for browser work. Keep a working fallback for newer APIs. Test keyboard interaction and narrow screens.

Origin trials may only add optional enhancements. Every use must name the trial and its expiry date. Test the same task without the trial. Keep volatile features off. This project has no active origin trials.

The skill reference is pinned in `skills-lock.json`. Its search and retrieval commands load guides on demand. To refresh the local reference and optional guide cache, run `npx modern-web-guidance@latest install -a codex` at the repository root. Review the changes before committing.
