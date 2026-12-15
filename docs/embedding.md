# Embedding

This page explains how to show an ontology inside another web page, such as an ontology's documentation page, with
OntoCanvas in an `<iframe>`. The embedded view is compact and read-only: readers can explore the graph and copy term
URIs, but not edit it.

## Embed an ontology in a page

1. Publish the ontology at a web address that allows cross-origin requests (see
   [Troubleshooting](troubleshooting.md#failed-to-load-ontology-from-url)).
2. Add an `<iframe>` to your page that opens OntoCanvas with the ontology's address in `?onto=`:

    ```html
    <iframe src="https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>"
            width="100%" height="600" allow="clipboard-write"></iframe>
    ```

    Replace `<ONTOLOGY_URL>` with the ontology's address, percent-encoded if it contains `&`, `#` or `?`.

OntoCanvas switches to the embedded view by itself whenever it runs inside an iframe. To see the embedded view outside an
iframe (for example, to check it in a normal browser tab), add `embed=1` to the address:

```text
https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&embed=1
```

`?embed`, `?embed=true` and `?embed=yes` work too.

!!! tip
    If a display configuration file (`<name>.display.json`) is published next to the ontology, the embedded view uses its
    layout, positions and colours, as a normal view does. See [Display configuration](display/display-config.md).

## What the embedded view shows

The embedded view keeps the graph and drops everything that is for editing or takes space:

- the toolbar at the top is hidden;
- the side panel (queries, individuals, checks) is hidden;
- in the bottom bar, the relationship colour legend, the node and edge counts, and the list of errors, warnings and notes
  are hidden. The ontology's name and version are still shown;
- an **Open in a new tab** button appears in the bottom-right corner of the graph, next to **Reset view**.

These features are off in the embedded view:

- all editing: adding, editing or deleting classes and relationships, and the edit dialogs that open on a double-click;
- adding data with `?data=` and loading checks with `?checks=` (see [URL parameters](reference/url-parameters.md));
- looking up other versions of the ontology (see [Term URIs and versions](uris-and-versions.md)).

## Move around the embedded graph

Readers can still explore the graph:

| To | With a mouse | On a touch screen |
|---|---|---|
| Pan the view | Drag the empty canvas with the left or right mouse button | Drag with two fingers |
| Zoom | Scroll the mouse wheel | Pinch |
| Move a node | Drag the node | Drag the node with one finger |
| Open the context menu | Right-click a class or relationship | Touch and hold a class or relationship |

Hovering over a node or relationship shows its tooltip, as in the full editor. For the full list of gestures, see
[Keyboard, mouse and touch](reference/keyboard-and-touch.md).

## Copy a term's URI from the embedded view

The context menu of a class or relationship has two items in the embedded view, and nothing else:

- **Copy URI** copies the term's URI;
- **Copy version-pinned URI** copies the term's URI in the release that is shown, when the ontology declares a version.

See [Term URIs and versions](uris-and-versions.md) for what each URI is.

### Allow clipboard access

When your page and OntoCanvas are on different sites (which is the case when you embed
`https://alelom.github.io/OntoCanvas/`), the browser only lets the iframe write to the clipboard if the iframe allows it.
Add `allow="clipboard-write"` to the `<iframe>`, as in the example above.

Without it, OntoCanvas falls back to an older copy method, which some browsers block. If **Copy URI** seems to do
nothing, check the `allow` attribute first.

## Open the full editor

Select **Open in a new tab** to open the same ontology in a new browser tab, in the full, editable OntoCanvas. The new tab
has the toolbar, the side panel and editing, and is not embedded.
