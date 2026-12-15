# Troubleshooting

This page lists the problems OntoCanvas reports, what each message means, and what you can do about it. OntoCanvas runs
entirely in your browser, with no server of its own, so most problems come from what the browser is allowed to read.

## "Failed to load ontology from URL"

This dialog appears when you open an ontology by its address (with **Open ontology from URL**, or a `?onto=` link) and
OntoCanvas cannot read it. The dialog shows the error, usually `Failed to fetch ontology from <address>`.

Common causes:

- **The server does not allow cross-origin requests (CORS).** A web page can only read a file from another site if that
  site's server answers with an `Access-Control-Allow-Origin` header. Many servers do not send it. OntoCanvas has no
  server or proxy of its own to get around this, so the browser blocks the request.
- **The address is wrong**, or the file has moved (the server answers "not found").
- **You are offline**, or the server is down.

What you can do:

1. Open the address in a new browser tab to check that it works and shows the ontology.
2. If it does, download the file (save the page as a file from the browser).
3. In OntoCanvas, select **Open ontology**, then **Open Ontology from TTL file**, and choose the downloaded file.

If you publish the ontology yourself, configure the server to send `Access-Control-Allow-Origin: *` for the ontology
file. GitHub Pages and `raw.githubusercontent.com` already do.

!!! note
    When the address has no file extension, OntoCanvas also tries it with `.ttl`, `.html` and `/ontology.ttl` added. The
    error names the address you gave, not each address it tried.

## "The server took too long to answer"

This dialog appears when the server sends nothing within 15 seconds. Some servers are slow or busy, so this is often
temporary. The dialog offers:

- **Reload**: reloads the page and tries again. This often works.
- **Open file…**: opens a file from your computer instead. Download the ontology first, as described above.
- **Close**: closes the dialog.

## "Parse error"

A red message under the toolbar starting with `Parse error:` means the file could not be read as RDF. The rest of the
message is the reader's description of the problem, often with a line number.

What you can do:

- Check that the file is in an RDF format (Turtle, RDF/XML, JSON-LD, N-Triples and others), and that its extension matches
  its content (`.ttl` for Turtle, `.owl` or `.rdf` for RDF/XML, `.jsonld` for JSON-LD).
- Check the line the message names for a syntax mistake, such as a missing `.` or `;`, an undeclared prefix, or an
  unclosed quote.
- If the address you opened is a documentation web page rather than the ontology file, open the ontology file itself.

## "Cannot open ontology: … errors found"

A red message under the toolbar starting with `Cannot open ontology:` means the file was read, but its class hierarchy
cannot be drawn. Select the message to see the list of errors. OntoCanvas reports:

- **Circular reference detected in class hierarchy**: a class is, through a chain of `rdfs:subClassOf`, a subclass of
  itself (for example `A → B → A`).
- **Missing class references**: `rdfs:subClassOf` relationships point to classes that OntoCanvas could not find. The
  message names up to five of them.

Fix the file in a text editor, then open it again.

## The canvas is empty

When a file opens but defines no classes, the bottom bar shows a note (`notes (1)`) saying `The current file defines no
classes, so the canvas is empty.` Select it to read the note.

This usually means one of these:

- The file is data (individuals) rather than an ontology. Open the ontology the data uses, and add the file as data: see
  [Data files and folders](data/data-files-and-folders.md).
- The classes are declared in another file that this one imports. Open that file instead.

## Data that is too large

Data files added to an ontology are read entirely in your browser's memory, so their size is limited:

| Size of the data | What happens |
|---|---|
| Up to 2 MB | Added without asking. |
| Over 2 MB | OntoCanvas asks first, because loading is slow and uses a lot of memory. |
| Over 10 MB | OntoCanvas asks first, saying how many triples and how much memory that comes to, and that the page may stop responding or crash. |
| Over 50 MB | Refused, with the message `too large to load in the browser`. |

The 50 MB limit applies to all the files of one selection together, and to compressed files once decompressed. When
data is refused, load fewer files (one part, one batch), or use a tool with a database for the whole dataset. See
[Data files and folders](data/data-files-and-folders.md).

## "Copy URI" does nothing in an embedded view

When OntoCanvas is embedded in a page on another site, the browser only lets it write to the clipboard if the iframe
allows it. Add `allow="clipboard-write"` to the `<iframe>`. See [Embedding](embedding.md#allow-clipboard-access).

## Saving problems

- **The Save changes button is missing.** It only appears when there are unsaved changes. See [Saving](saving.md).
- **The file was downloaded instead of overwritten.** Overwriting needs the file to have been opened from your computer,
  in a browser that lets pages write to files. See [Saving](saving.md#overwrite-the-file-you-opened).
- **"Permission to access file was denied."** You reopened a file with **Open last opened file** or from **Previously
  opened**, and did not allow the browser to give OntoCanvas access. Open it again and allow access, or open the file
  with **Open Ontology from TTL file**.
- **"Save error: …"** The save failed. The message gives the reason. Your changes are still in the editor: try again,
  or untick **Overwrite file on save** to download a copy instead.

## Turn on debug output

Debug output writes detailed messages about what OntoCanvas is doing to the browser's developer console. It helps when
you report a problem.

1. Add `debug` to the address, for example
   `https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&debug`, and load the page.
2. Open the browser's developer tools (++f12++ in most browsers) and select the **Console** tab.
3. Reproduce the problem.

To keep debug output on without the parameter, run this in the console, then reload the page:

```js
localStorage.setItem('ontologyEditorDebug', 'true')
```

Run `localStorage.removeItem('ontologyEditorDebug')` to turn it off again. Debug output is always on when OntoCanvas
runs on `localhost`.

## Report a problem

If none of the above helps, open an issue at
[github.com/alelom/OntoCanvas/issues](https://github.com/alelom/OntoCanvas/issues). Say what you did, what you expected,
and what happened, and attach the ontology file or its address if you can.
