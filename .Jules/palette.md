
## 2025-05-18 - Skip Link Implementation
**Learning:** Default Next.js templates lack "Skip to content" links, which are critical for keyboard accessibility. Adding this requires changes in  (for the link) and  (for visibility toggling), plus an ID on the main content area.
**Action:** Always verify keyboard navigation on fresh Next.js installs and implement a standardized  pattern early.

## 2025-05-18 - Skip Link Implementation
**Learning:** Default Next.js templates lack "Skip to content" links, which are critical for keyboard accessibility. Adding this requires changes in `layout.tsx` (for the link) and `globals.css` (for visibility toggling), plus an ID on the main content area.
**Action:** Always verify keyboard navigation on fresh Next.js installs and implement a standardized `.skip-to-content` pattern early.
