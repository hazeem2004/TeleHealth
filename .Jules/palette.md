# Palette's Journal

## 2025-05-19 - Framework Mismatch in Prompts
**Learning:** The agent prompt uses Tailwind CSS examples (e.g., `hover:bg-red-50`), but this repository uses standard CSS/Modules. This discrepancy requires adapting "Use existing classes" to "Write minimal, accessible standard CSS" for global utilities.
**Action:** When implementing global accessibility features like skip-links in non-Tailwind repos, define utility classes in `globals.css` instead of looking for non-existent utility frameworks.
