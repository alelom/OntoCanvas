# Term URIs and versions

This page explains how OntoCanvas names the terms of an ontology, how to copy a term's URI (including a URI pinned to
one release), and how to see and open the other versions of an ontology. Use it when you need to reference a term from
somewhere else, or check whether you are looking at the latest release.

## Identifiers and labels

Every class and property has two names:

- its **label** (`rdfs:label`), the human-readable name shown on the canvas, such as `Drawing element`;
- its **identifier**, the URI that identifies it in the ontology, such as
  `http://example.org/examples/label-differs-from-name#DrawingElement`.

The label and the last part of the identifier do not have to match. The edit dialogs show the term's real identifier
under **Identifier:**, read from the ontology, never one made up from the label.

### How new terms are named

When you add a term, OntoCanvas derives its identifier from the label you type and shows it under
**Identifier (derived from label):** before you confirm.

| Term | Label you type | Identifier |
|---|---|---|
| Class | `Wall segment` | `WallSegment` (upper camel case) |
| Object or data property | `Contains part` | `containsPart` (lower camel case) |

Characters that cannot appear in an identifier (punctuation, accented letters, symbols) are dropped. For a property, the
dialog warns you when that happens, and refuses a label that gives no identifier at all. If another term already has the
identifier, the dialog says so and you cannot confirm.

The new term is placed in the ontology's own namespace: the namespace its classes already use, or else the ontology IRI.
In a new, empty ontology, OntoCanvas uses `http://example.org/aec-drawing-ontology#`.

### Renaming a term

- **Class:** changing the label in **Edit class properties** changes only the label. The identifier stays the same.
- **Property:** when you change a property's label to one that gives a different identifier, the dialog shows
  **Identifier (will become):** with the new identifier. The property's identifier changes when you confirm.

## Copy a term's URI

1. Right-click a class or a relationship on the canvas. On a touch screen, touch and hold it.
2. Select **Copy URI**.

The term's full URI is now on the clipboard. Hover over **Copy URI** to see the URI before copying it. If OntoCanvas has
no URI for the item, **Copy URI** is greyed out and its tooltip says `No URI recorded for this item`.

## Copy a version-pinned URI

A term's URI usually names the ontology without a version (`https://example.org/building#Building`), so it points to
whatever the latest release says. A **version-pinned URI** names the term in the release you have open
(`https://example.org/building/2.1.0#Building`), so a reference to it keeps meaning that release after later ones change.

1. Right-click a class or a relationship (or touch and hold it).
2. Select **Copy version-pinned URI (2.1.0)**. The menu item shows the version of the open ontology.

OntoCanvas builds the pinned URI from the ontology's declaration:

| The ontology declares | Pinned URI of `<ontology IRI>#Term` |
|---|---|
| `owl:versionIRI <…/building/2.1.0>` | `<…/building/2.1.0>#Term` |
| No `owl:versionIRI`, but `owl:versionInfo "1.4.0"` | `<ontology IRI>/1.4.0#Term` (the tooltip says it was built from `owl:versionInfo`) |

A term written `<ontology IRI>/Term` is pinned the same way, as `<version IRI>/Term`.

**Copy version-pinned URI** is greyed out, with the reason in its tooltip, when:

- the ontology declares no `owl:Ontology`;
- the term is not defined in this ontology (for example `rdfs:subClassOf`, or a class from another ontology);
- the ontology declares no `owl:versionIRI`, and its `owl:versionInfo` is missing or is not a version number.

Both copy items are also available when OntoCanvas is [embedded](embedding.md) in another page.

## Open a term's page from the bottom bar

When you select a single class or relationship, the bottom bar shows `Selected:` followed by its name. If the name is a
link, select it to open the term in a new tab:

- for a term of the open ontology, when the ontology was opened from a URL, the link opens that URL at the term
  (`<address you opened>#Term`), which is where published ontology documentation usually has the term's section;
- otherwise, the link opens the term's own URI, when that is a web address.

The bottom bar also shows `Ontology:` followed by the ontology's name. When the ontology was opened from a URL, the name
is a link to that URL.

## See which version is open

When the ontology declares a version, the bottom bar shows it after the ontology's name, for example `v2.0.0`. OntoCanvas
reads the version from `owl:versionInfo`, or else from the version number in `owl:versionIRI`. Hover over it to see
which of the two it came from.

```turtle
<https://example.org/building> a owl:Ontology ;
    owl:versionIRI <https://example.org/building/2.0.0> ;
    owl:versionInfo "2.0.0" ;
    owl:priorVersion <https://example.org/building/1.1.0> .
```

After the version, the bottom bar may also show:

- `(latest)` when OntoCanvas knows this is the latest release. Hover over it to see whether that is certain (the ontology
  IRI names this version) or only that no newer version was found;
- `(2.1.0 available)` when a newer version exists.

## Open another version

When OntoCanvas knows of other versions, a **versions ▾** button appears after the version in the bottom bar.

1. Select **versions ▾**. The list shows the versions newest first, the open one marked with ✓, and where each was
   found.
2. Select a version to open it. If you have unsaved changes, OntoCanvas asks before discarding them.

OntoCanvas finds versions in the background, from these sources:

| Shown in the list as | Where it comes from |
|---|---|
| `open now` | The version you have open. |
| `latest release` | The ontology IRI, read from the web: it names the latest release. That release's own `owl:priorVersion` adds the versions in between. |
| `GitHub tag` | When the ontology was opened from `raw.githubusercontent.com`: the same file at each of the repository's tags (the 20 newest). |
| `earlier version (owl:priorVersion)` | The `owl:priorVersion` values in the open file. |
| `seen earlier in this tab` | Versions you opened or saw listed earlier in this browser tab, so an older version still offers the newer ones. |

!!! note
    Only an ontology opened from a URL is looked up on the web. A file opened from your computer (often a working copy)
    only lists the versions its own `owl:priorVersion` names, and those seen earlier in the tab. A source that cannot be
    read (offline, blocked by the server, too slow) is skipped. Versions are not looked up in an embedded view.

## Try it

| Example | What to try |
|---|---|
| [version-pinned-uris.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/uris/version-pinned-uris.ttl) | Right-click a class: **Copy version-pinned URI (2.1.0)** copies its URI in that release, from `owl:versionIRI`. It is greyed out on an `rdfs:subClassOf` edge. |
| [version-from-version-info.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/uris/version-from-version-info.ttl) | With only `owl:versionInfo "1.4.0"`, the pinned URI is `<ontology IRI>/1.4.0#Term`, and its tooltip says so. |
| [label-differs-from-name.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/uris/label-differs-from-name.ttl) | Terms whose label is not their identifier: the edit dialogs show the real identifier. Change the property's label to see **Identifier (will become):**. |
| [building-2.0.0.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/versions/building-2.0.0.ttl) | The bottom bar shows `v2.0.0` and a **versions ▾** list of the versions it names with `owl:priorVersion`. Choose one to open it. |
