# URL parameters

This page lists every parameter OntoCanvas reads from its address. Use them to share a link that opens an ontology
directly, to add data or checks to it, to embed it in a page, or to turn on debug output.

Add parameters after `?` in the address, separated by `&`:

```text
https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&data=<DATA_URL>
```

A value that is itself an address can be given as it is, or percent-encoded. Percent-encode it when it contains `&`, `#`
or `?`, so that the browser does not read part of it as another parameter.

## Parameters

| Parameter | Value | What it does |
|---|---|---|
| `onto` | The address of an ontology (`http` or `https`) | Opens that ontology when the page loads, in any format OntoCanvas reads. |
| `data` | The address of a data file (`http` or `https`); repeat it for several files | Adds the file's data (individuals) to the ontology opened by `onto`. |
| `checks` | The address of a checks manifest (JSON), a SPARQL query, or a SHACL shapes file; repeat it for several | Loads the checks into the session's saved queries and SHACL shapes. |
| `search` | Text to search for | Fills the search box once the ontology has loaded, so its matches are highlighted. The address bar keeps it up to date as you search. |
| `embed` | None, `1`, `true` or `yes` | Shows the compact, read-only embedded view, as inside an iframe. |
| `debug` | Any value, or none | Turns on debug output in the browser's developer console. |
| `localFile` | A token set by OntoCanvas | Opens a file from your computer in a new tab. OntoCanvas writes this parameter itself; you do not need to write it. |

Any other parameter is ignored.

## `onto`: open an ontology by link

```text
https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/versions/building-2.0.0.ttl
```

- The ontology must be served by a server that allows cross-origin requests. If it cannot be read, OntoCanvas says why
  in a dialog, and you can open it another way with **Open ontology**. See
  [Troubleshooting](../troubleshooting.md#failed-to-load-ontology-from-url).
- When the address has no file extension (such as `https://example.org/building`), OntoCanvas also tries it with `.ttl`
  and `.html` added, and with `/ontology.ttl` added. An address ending in `/` is also tried with `ontology.ttl` added.
- OntoCanvas also looks for a display configuration file next to the ontology (`building.display.json` for
  `building.ttl`) and applies it. See [Display configuration](../display/display-config.md).
- When you open an ontology from a URL in the app, the address bar is updated with `?onto=`, so you can copy the
  address to share what you are looking at. Opening a file from your computer removes `onto` from the address.

## `data`: add data to the ontology

```text
https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&data=<DATA_URL_1>&data=<DATA_URL_2>
```

- `data` needs `onto`: the data is added once the ontology has opened.
- Only `http` and `https` addresses are used; any other value is dropped.
- The data is queried together with the ontology, is drawn only when you ask for it, and is never saved.
- Opening another ontology removes `data` from the address.
- Ignored in the embedded view.

Size limits, compressed files, and how the data is shown are described in
[Data files and folders](../data/data-files-and-folders.md).

## `checks`: load saved queries and shapes

```text
https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&data=<DATA_URL>&checks=<MANIFEST_URL>
```

- The checks are loaded after the ontology and its data, in the order given. They do not need an ontology, so they are
  loaded even if `onto` is missing or fails.
- Only `http` and `https` addresses are used.
- Ignored in the embedded view.

See [Checks (SHACL)](../data/checks.md) and [SPARQL queries](../data/sparql.md).

## `search`: share a search

```text
https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&search=<TEXT>
```

When the ontology has loaded, the text is put in the search box and its matches are highlighted, as if you had typed it.
It is shown in place of the search saved with that ontology's display settings, without replacing it: opening the
ontology again without the link shows the saved search. It works in the embedded view too, where the search box is hidden
but the highlight shows. `search` needs `onto` (or `localFile`) next to it; on its own it is ignored.

You rarely need to write this parameter: once an ontology is open, the address bar follows the search box. Search for
something, copy the address, and whoever opens it sees the same search. Emptying the box takes the parameter out.

The search belongs to the ontology the link opens. If you then open another ontology, it shows that ontology's own saved
search. See [Search](../search.md#share-a-search).

## `embed`: show the embedded view

```text
https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&embed=1
```

Inside an iframe, OntoCanvas uses the embedded view with or without this parameter. `embed` lets you see that view in a
normal tab. `embed=0` or any value other than `1`, `true` or `yes` has no effect. See [Embedding](../embedding.md).

## `debug`: turn on debug output

```text
https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&debug
```

See [Troubleshooting](../troubleshooting.md#turn-on-debug-output).

## `localFile`: a file opened in a new tab

When OntoCanvas opens a file from your computer in a new tab (for example, an imported ontology found in the folder of
the file you opened), it passes the file to the new tab with `?localFile=<token>`. The token works once, and only for
about five minutes. If it has expired, the new tab shows the **Open ontology** dialog.

## Examples

| Link | Opens |
|---|---|
| [`?onto=…/building-2.0.0.ttl`](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/versions/building-2.0.0.ttl) | An ontology by its address. |
| [`?onto=…/building-2.0.0.ttl&search=Floor`](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/versions/building-2.0.0.ttl&search=Floor) | The same ontology with `Floor` searched for and highlighted. |
| [`?onto=…/query-panel.ttl&data=…/query-panel-data.ttl`](https://alelom.github.io/OntoCanvas/?onto=https%3A%2F%2Fraw.githubusercontent.com%2Falelom%2FOntoCanvas%2Fmain%2Fexamples%2Fsparql%2Fquery-panel.ttl&data=https%3A%2F%2Fraw.githubusercontent.com%2Falelom%2FOntoCanvas%2Fmain%2Fexamples%2Fsparql%2Fquery-panel-data.ttl) | An ontology with a data file added. |
| [`?onto=…/readings.ttl&data=…&checks=…/manifest.json`](https://alelom.github.io/OntoCanvas/?onto=https%3A%2F%2Fraw.githubusercontent.com%2Falelom%2FOntoCanvas%2Fmain%2Fexamples%2Fchecks%2Freadings.ttl&data=https%3A%2F%2Fraw.githubusercontent.com%2Falelom%2FOntoCanvas%2Fmain%2Fexamples%2Fchecks%2Freadings-data.ttl&checks=https%3A%2F%2Fraw.githubusercontent.com%2Falelom%2FOntoCanvas%2Fmain%2Fexamples%2Fchecks%2Fmanifest.json) | An ontology with data and a checks manifest. |
| [`?onto=…/version-pinned-uris.ttl&embed=1`](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/uris/version-pinned-uris.ttl&embed=1) | The embedded view in a normal tab. |
