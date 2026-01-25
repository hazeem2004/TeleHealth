# Palette's Journal 🎨

A record of critical UX and accessibility learnings.

## 2025-05-18 - [Accessibility Foundations]
**Learning:** Even modern frameworks like Next.js don't include a "Skip to main content" link by default. This is a critical a11y failure for keyboard users.
**Action:** Always verify keyboard navigation from the very first page load. Add `.skip-to-content` to `globals.css` immediately.
