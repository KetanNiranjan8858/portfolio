# Ketan Singh Niranjan — Engineering Portfolio

Dark editorial developer portfolio built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

## Features

- **Dark Engineering Editorial Design:** Obsidian canvas, hairline borders, `Plus Jakarta Sans` + `Instrument Serif` + `JetBrains Mono` typography.
- **Architecture-First Case Studies:** Interactive **Inspect Architecture** modal breaking down system layers, data flow, and engineering decisions for **EduMind AI** and **AMMU Foods**.
- **Command Palette (`Ctrl + K` / `Cmd + K`):** Instant keyboard navigation, project architecture inspection, and one-click email copy.
- **Single Config Source (`src/data/portfolio.ts`):** Typed data file so you can add new projects, ML experiments, or resume links in seconds.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Adding More Projects Later

Open `src/data/portfolio.ts` and append a new object to the `PROJECTS` array. Cards, pipeline summaries, and the architecture breakdown modal update automatically.
