## 2025-10-24 - The Hidden Navigation
**Learning:** Even in modern frameworks like Next.js, the "skip-to-content" link is often the first accessibility failure. It's invisible to designers but essential for keyboard users.
**Action:** Always include a global `.skip-to-content` class and inject the link in the root layout as the first child of `body`.
