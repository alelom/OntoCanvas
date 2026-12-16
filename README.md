<div align="center">
  <img src="OntoCanvas.png" alt="OntoCanvas" width="200"/>
  <h1>OntoCanvas</h1>
  
  <!-- The whole unit suite and the whole E2E suite on main, run after each merge by .github/workflows/main-verify.yml -->
  [![Unit tests](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Falelom%2FOntoCanvas%2Fbadges%2Funit.json)](https://github.com/alelom/OntoCanvas/actions/workflows/main-verify.yml)
  [![E2E tests](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Falelom%2FOntoCanvas%2Fbadges%2Fe2e.json)](https://github.com/alelom/OntoCanvas/actions/workflows/main-verify.yml)

  **[Open OntoCanvas](https://alelom.github.io/OntoCanvas/)** · **[Documentation](https://alelom.github.io/OntoCanvas/docs/)** · **[Examples](https://alelom.github.io/OntoCanvas/docs/examples/)**
</div>


_**OntoCanvas**_ is an intuitive ontology editor and visualizer that runs [directly in your browser](https://alelom.github.io/OntoCanvas/):
nothing to install, and your files never leave your machine.

<img width="1343" height="923" alt="image" src="https://github.com/user-attachments/assets/d0846c70-d06a-4959-8423-4b7d153e03c7" />

> _In this context, an [ontology](https://en.wikipedia.org/wiki/Ontology_(information_science)) is a structured map of meaning, shaped like a graph: it defines the important kinds of things in a domain -- like “Person” and "Name" and "Address" -- and the relationships between them, so people and software share the same understanding._

Use it when you want a clear hierarchical (taxonomical) view of an ontology rather than a tangled graph, and a quick,
visual way to browse and adjust it. See how it [compares with other tools](https://alelom.github.io/OntoCanvas/docs/comparison/).

## Features

- **Open anything RDF:** Turtle, RDF/XML/OWL, JSON-LD, N-Triples, N3, TriG and more, from a file, a URL or a link ([getting started](https://alelom.github.io/OntoCanvas/docs/getting-started/)).
- **Hierarchical layouts** as well as force-directed ones, with saved positions ([layouts](https://alelom.github.io/OntoCanvas/docs/display/layouts/)).
- **Visual editing** of classes, relationships, data and annotation properties, with undo ([editing](https://alelom.github.io/OntoCanvas/docs/editing/classes/)).
- **Rule-based styling** of nodes and edges, saved as a display configuration ([display configuration](https://alelom.github.io/OntoCanvas/docs/display/display-config/)).
- **Saving that keeps your file:** a Turtle file is saved changing only the lines you edited ([saving](https://alelom.github.io/OntoCanvas/docs/saving/)).
- **OWL at a glance:** restrictions, class expressions, imported and defined-elsewhere terms ([OWL constructs](https://alelom.github.io/OntoCanvas/docs/owl/restrictions/)).
- **Data and queries:** SPARQL, instance data, folders of data files and SHACL checks ([data and queries](https://alelom.github.io/OntoCanvas/docs/data/sparql/)).
- **Embeddable** in any page as a read-only view ([embedding](https://alelom.github.io/OntoCanvas/docs/embedding/)).

## Development

### Tech stack

- **Vite** – Build tool
- **TypeScript** – Type safety
- **rdf-parse** – Multi-format RDF parsing (Turtle, RDF/XML, JSON-LD, etc.) in the browser
- **N3.js** – In-memory RDF store and Turtle serialisation (save)
- **vis-network** – Graph visualization

### How saving works

Any RDF format is read; saving always writes Turtle. A Turtle file is saved with a minimal-diff, formatting-preserving
serializer (`src/rdf/sourcePreservation.ts`) that rewrites only the lines an edit touches; any other format is written
with rdflib's standard Turtle serialization. What this means for users is in the [docs](https://alelom.github.io/OntoCanvas/docs/saving/); the design is in
[CLAUDE.md](CLAUDE.md).

### Setup

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

The documentation is in `docs/`, built with [Zensical](https://zensical.org/) (it needs [uv](https://docs.astral.sh/uv/)):

```bash
npm run docs:serve   # preview on http://localhost:8000, where the app's Help link points under npm run dev
npm run docs:build   # build into dist/docs in strict mode, as the PR check and the deploy do
```

### Build

```bash
npm run build
```

Output is in `dist/`. Deploy the contents to any static host (e.g. GitHub Pages). The deploy workflow also runs
`npm run docs:build`, which adds the documentation under `dist/docs/`.

### Testing

```bash
npm run test                        # the whole unit suite
npm run test:affected               # the unit tests for what you changed against origin/main
npm run test:watch                  # unit tests in watch mode
npm run test:e2e:affected           # the E2E tests for what you changed against origin/main
npm run test:e2e:area -- search     # the E2E tests of one or more areas (comma separated)
npm run test:e2e:areas              # list the E2E areas
npm run test:e2e:full               # the whole E2E suite
```

Unit tests cover load (parse), edit (label update), save (serialize) and round-trip consistency. The E2E tests drive the
built app in Chromium (Playwright).

**What runs where**

- **Locally** you run only what your change touches: `test:affected` (the unit tests that import a changed file, chosen with
  Vitest's import graph, plus the few that read files from disk, see [`tests/unitSelect.json`](tests/unitSelect.json)) and
  `test:e2e:affected` (the E2E areas the changed files touch, see below).
- **On a pull request that is ready for review** CI runs the type-check, those same unit tests and those same E2E areas. A **draft**
  pull request runs none of them (only the public-repo hygiene check), and marking it ready starts them once; open the PR as a
  draft with the first commits ([`AGENTS.md`](AGENTS.md)). When they pass, the check
  **Ready to merge** is green, and the pull request can be merged: a ruleset on `main` requires that check for a merge. The
  owner can still push to `main` directly.
- **After the merge** the **whole** unit suite and the **whole** E2E suite run on `main` ([`main-verify.yml`](.github/workflows/main-verify.yml)).
  Green releases and deploys. Red **opens an issue automatically** (label `main-red`) and nothing is released or deployed
  until `main` is fixed. A direct push to `main`, which the owner may do, goes through the same verification.
- **The badges above** are the state of `main` from those two full runs.
- **A documentation-only change** (the pages under `docs/`, Markdown) runs no unit or E2E test, on a pull request or on
  `main` ([`scripts/ci/docsOnly.mjs`](scripts/ci/docsOnly.mjs)), except a file a unit test reads (`reads` in
  [`tests/unitSelect.json`](tests/unitSelect.json), such as this README), which runs that test. The **Docs** check still builds the site in strict mode,
  and the change is released and deployed like any other.

The E2E tests are grouped into **areas**, one per feature: [`tests/e2e/areas.json`](tests/e2e/areas.json) lists, for each area, its test
files and the source modules that implement it. A change selects the areas that list the changed file **and the areas of the code that
imports it**; a file nothing places selects every area, and docs select none. The E2E setup builds the app only when a source is newer than its last build
(`EDITOR_E2E_REBUILD=1` forces a build), so a run of one area starts in seconds.

<!-- e2e-areas:start (generated: node scripts/e2eSelect.mjs --readme) -->
| Area | Covers | Tests |
|---|---|---|
| `loading` | Opening an ontology: from a file, a URL, a folder or the start-up dialog, and the failures. | 8 |
| `saving` | Saving to Turtle, and what the saved file keeps of the original. | 3 |
| `layout` | Layouts, saved positions and the free-standing data property band. | 7 |
| `display-config` | The display config: options, edge styles, and loading one with an ontology. | 4 |
| `data-properties` | Data properties: display on nodes, editing, dragging, owl:Thing and the unattached ones. | 7 |
| `relationships` | Relationships between classes: object properties, restrictions, class expressions, editing and deleting edges. | 12 |
| `nodes` | Classes on the canvas: adding, renaming, deleting, undo, tooltips, labels, the context menu and the touch gestures. | 8 |
| `annotations` | Annotation properties: the menu, the modals, their values, and styling nodes by annotation. | 5 |
| `external-refs` | References to other ontologies: the references modal, prefixes, and the external nodes drawn at half opacity. | 5 |
| `imports` | owl:imports: reading imported ontologies, their properties and versions. | 6 |
| `search` | The search box: suggestions, scope, the outline around the matches, and a search shared by link. | 4 |
| `embed` | The app embedded in an iframe: the compact, read-only view. | 2 |
| `shell` | The bottom bar and what it shows about the selection. | 1 |
| `sparql` | SPARQL queries over the loaded ontology. | 13 |
<!-- e2e-areas:end -->
### Repository hygiene

This is a public repository. A guard fails CI if internal-only names (private infrastructure, feeds, trackers, emails) are committed. Run it locally before pushing:

```bash
npm run check:internal-names
```

Generic, non-identifying patterns are committed in `scripts/ci/internal-names.config.json`; organisation-specific literals are supplied via the `INTERNAL_NAME_PATTERNS` CI secret. See [`scripts/ci/README.md`](scripts/ci/README.md).
