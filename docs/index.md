# OntoCanvas

OntoCanvas is an ontology editor and viewer that runs in your web browser. This page says what it does, who it is for, and
where to start.

## What OntoCanvas is

OntoCanvas draws an ontology as a graph: classes are boxes, and the relationships between them are arrows. You can move
around the graph, search it, change how it looks, and edit it, then save the result.

- **Nothing to install.** OntoCanvas is a web page. Open [alelom.github.io/OntoCanvas](https://alelom.github.io/OntoCanvas/)
  and start.
- **Nothing uploaded.** Your files are read and written by the browser on your own computer. OntoCanvas has no server of
  its own that receives your ontology. When you open an ontology by its address, your browser fetches it directly from
  that address.
- **Opens most RDF formats, saves Turtle.** OntoCanvas opens Turtle, RDF/XML (OWL), JSON-LD, N-Triples, N3, TriG and
  N-Quads. It always saves as Turtle. When you open a Turtle file and save it again, only the lines your edits touched
  change: comments, blank lines and the order of statements stay as they were. See [Saving](saving.md).

## Who it is for

- People who want to **look at an ontology** and understand it quickly, with a clear hierarchy of classes rather than a
  tangle of lines.
- People who **maintain an ontology** and want to make small, visual changes (add a class, rename it, connect two
  classes) without learning a desktop tool.
- People who **present or discuss an ontology**, and want to style the graph and share a link to it.
- People who **explore data** described by an ontology, with SPARQL queries, individuals and SHACL checks.

## What you can do

| Task | Where to read about it |
|---|---|
| Open an ontology from a file, an address or the list of examples | [Getting started](getting-started.md) |
| Move around the graph, select, and use the right-click menu | [Moving around and selecting](canvas.md) |
| Find a class, relationship or data property by name | [Search](search.md) |
| Add, rename and delete classes | [Classes](editing/classes.md) |
| Add and edit relationships (object properties) | [Relationships](editing/relationships.md) |
| Add and edit data properties and annotation properties | [Data properties](editing/data-properties.md), [Annotation properties](editing/annotation-properties.md) |
| Undo and redo your edits | [Undo, redo and delete](editing/undo-and-delete.md) |
| Read OWL restrictions and class expressions on the graph | [Restrictions](owl/restrictions.md), [Class expressions](owl/class-expressions.md) |
| See terms imported from, or defined in, other ontologies | [Imported and external terms](owl/imports-and-external-terms.md) |
| Choose a layout, and style nodes and edges | [Layouts](display/layouts.md), [Display configuration](display/display-config.md) |
| Show descriptions and example images in tooltips | [Descriptions and images](display/descriptions-and-images.md) |
| Save as Turtle | [Saving](saving.md) |
| Copy a term's URI, and open other versions of an ontology | [Term URIs and versions](uris-and-versions.md) |
| Query the ontology with SPARQL | [SPARQL queries](data/sparql.md) |
| Browse individuals and add data files | [Individuals](data/individuals.md), [Data files and folders](data/data-files-and-folders.md) |
| Check data against SHACL shapes | [Checks (SHACL)](data/checks.md) |
| Put a read-only view of an ontology on another web page | [Embedding](embedding.md) |
| Open an ontology with a link | [URL parameters](reference/url-parameters.md) |

## Where to start

1. Read [Getting started](getting-started.md). It shows how to open an ontology, what each part of the screen does, and
   how to make and save a first edit.
2. Try one of the [example ontologies](examples.md). Each one shows a feature and opens in OntoCanvas with one click.
3. Keep [Keyboard, mouse and touch](reference/keyboard-and-touch.md) at hand for the shortcuts.

!!! tip "Help from inside the app"
    The **Help** link in the toolbar, under **Open ontology** and **Manage external references**, opens this
    documentation in a new tab.

If something does not work as you expect, see [Troubleshooting](troubleshooting.md).
