# Daggerheart Character Sheet

A responsive React application for creating, editing, saving, and printing a Daggerheart character sheet. It is designed around the supplied sheet template while keeping character data portable as JSON.

> This is an independent fan project built by Rafael. It is not affiliated with or endorsed by any publisher.

## Features

- Three-page printable character sheet
  - Core character data, resources, weapons, experiences, and inventory
  - Lore with character portrait and biography
  - Abilities and Domain Cards
- Tabbed editing workflow that mirrors the printed pages
- JSON import and export
- Automatic browser-local saving
- Unlimited inventory entries, abilities, weapons, and Domain Cards
- Signed numeric validation for all numeric fields
- Current/total tracking for Hope, Armor, Health, and Stress
- Domain Card fields aligned with Daggerheart's level, domain, recall cost, type, and feature structure

## Tech stack

- React
- TypeScript
- Vite
- Lucide React
- Prettier

## Getting started

Prerequisites: Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite in your browser.

## Available commands

```bash
# Start the local development server
pnpm dev

# Create a production build
pnpm build

# Preview the production build locally
pnpm preview

# Format all supported source files
pnpm format

# Check formatting without changing files
pnpm format:check
```

## Data and printing

Character data is saved automatically in the browser under local storage. Use **Exportar** to download a JSON backup or **Importar** to load one later. Uploaded portraits are embedded in the exported JSON file.

Use **Imprimir ficha** to open the browser's print dialog. The document is intentionally separated into three pages.

## Project structure

```text
src/
├── app/             Application shell and top-level controls
├── components/
│   ├── editor/      Tabbed editing sections and form modules
│   ├── sheet/       Printable character-sheet pages
│   └── ui/          Reusable field, meter, and layout primitives
├── hooks/           Character state and persistence
├── lib/             Import/export and data normalization
└── types.ts         Shared domain model
```

## License and attribution

The Daggerheart name and game rules belong to their respective rights holders. Consult the official Daggerheart SRD and applicable community-license terms before redistributing game-derived content.
