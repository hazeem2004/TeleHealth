## 2025-10-26 - [Skip to Main Content Link]
**Learning:** Even modern frameworks like Next.js don't include a "Skip to main content" link by default, which is a critical accessibility violation (WCAG 2.4.1). Adding this simple anchor tag significantly improves navigation for keyboard and screen reader users by allowing them to bypass repetitive header navigation.
**Action:** Always verify the presence of a skip link in the base layout (`layout.tsx`) and ensure it targets a valid ID on the main content container.
