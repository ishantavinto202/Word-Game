# Word Nerd — Project Documentation

**Word Nerd** is a dark-themed, mobile-first Wordle-style daily word game built with Expo and React Native. This documentation is the single source of truth for architecture, gameplay, UI, data, and development practices.

---

## Quick Links

| Section | Description |
|---------|-------------|
| **[Complete Documentation (single file)](./WORD-NERD-COMPLETE.md)** | **All docs combined — full reference in one file** |
| [Project Overview](./overview/project-overview.md) | Vision, concept, audience, tech stack |
| [Architecture](./architecture/architecture.md) | Folder structure, data flow, state, navigation |
| [Gameplay Systems](./gameplay/gameplay-systems.md) | Daily, practice, archive, scoring, persistence |
| [Design System](./ui/design-system.md) | Colors, typography, components, accessibility |
| [Screens](./screens/README.md) | Per-screen documentation |
| [Data & Storage](./data/storage.md) | AsyncStorage keys, schemas, migration |
| [Development Guide](./development/development-guide.md) | Setup, conventions, git workflow |
| [Dependencies](./dependencies/dependencies.md) | Libraries, rationale, usage |
| [Features](./features/README.md) | Feature-level deep dives |
| [Changelog](./changelog/changelog.md) | Chronological project history |
| [Roadmap](./roadmap/roadmap.md) | Planned work and technical debt |
| [Code Index](./index/code-index.md) | Searchable file reference |
| [AI Development Guide](./ai/ai-development-guide.md) | Conventions for AI-assisted development |

---

## Documentation Standards

- **Living docs:** Update relevant files when code changes.
- **Code-first:** Document behavior from the codebase, not assumptions.
- **Cross-reference:** Link related docs instead of duplicating content.
- **Modular:** One concern per file; keep sections scannable with headings and tables.

---

## Project Root Layout

```
Word Game/
├── app/                    # Expo Router routes
├── assets/                 # App icon, splash, fonts
├── docs/                   # This documentation
├── src/components/daily-word/  # All game code
├── Readme.md               # Quick project readme (update on push)
└── package.json
```

All game logic lives under `src/components/daily-word/`. See [Architecture](./architecture/architecture.md) for the full tree.

---

## Current Version

**App version (Settings footer):** `1.0.0`  
**Package name:** `trio-frontend`
