## 2025-10-24 - [Missing Skip Link]
**Learning:** Even modern frameworks like Next.js 16 do not include a "Skip to content" link by default in their templates. This critical accessibility feature must be manually added to the root layout to ensure keyboard users can bypass navigation.
**Action:** Always check `layout.tsx` for a skip link and add a reusable `.skip-to-content` utility class to global styles.
