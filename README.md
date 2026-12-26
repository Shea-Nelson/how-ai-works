# How AI Works

An interactive museum and textbook: the history of artificial intelligence and a deep technical guide to how modern systems work.

Live site: [https://shea-nelson.github.io/how-ai-works/](https://shea-nelson.github.io/how-ai-works/)

## What this is

The site starts with a single artificial neuron and builds, chapter by chapter, to transformers, scaling, diffusion, alignment, and agents. Each chapter moves from intuition to creators, then to terms, an interactive lab, and why the idea still matters.

- **Roadmap** with a 3D neural constellation you can scrub from 1843 to 2026
- **Five chapters** covering origins, learning, deep learning, transformers, and modern frontiers
- **Labs**: perceptron playground, Mini ELIZA, 3D loss landscape, embedding explorer, BPE merge stepper, self-attention visualizer, exploded transformer block, token sampler, stateless conversation lab, diffusion stepper
- **Glossary** of 60+ terms with criticality ratings
- **Pioneers directory** with biographies and papers, from Ada Lovelace to the eight equal authors of *Attention Is All You Need*

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

The Vite `base` is `/how-ai-works/` for GitHub Pages. Routing uses `HashRouter`, so deep links look like `/how-ai-works/#/chapter/4-transformer`.

## GitHub Pages

`.github/workflows/deploy.yml` runs lint (`oxlint`), typecheck, and build on pull requests, pushes to `main`, and `workflow_dispatch`. Pull requests stop after those checks. Pushes to `main` and manual dispatches then deploy with `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`.

In the repository settings, set Pages source to **GitHub Actions**.
